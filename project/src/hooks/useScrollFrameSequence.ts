"use client";

import { useEffect, useState, type RefObject } from "react";
import type { FrameSequenceConfig } from "@/src/data/hero-sequence";

export type ScrollStage = 0 | 1 | 2 | 3;

type RGB = readonly [number, number, number];

const DEFAULT_TOP: RGB = [226, 225, 220];
const DEFAULT_BOTTOM: RGB = [217, 216, 211];

function computeStage(progress: number): ScrollStage {
  if (progress >= 0.68) return 3;
  if (progress >= 0.4) return 2;
  if (progress >= 0.14) return 1;
  return 0;
}

function rgba([r, g, b]: RGB, a: number) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Scroll-driven image-sequence renderer (Apple-style product scrubbing).
 *
 * Why canvas + frames instead of <video>.currentTime: mobile browsers (especially iOS Safari)
 * refuse to buffer or repaint seeked video frames reliably, so scrubbing appears frozen.
 * Pre-decoded image frames drawn to a canvas behave identically on every device.
 *
 * Framing:
 * - Landscape screens: cover the viewport (capped so the laptop never slides under the navbar).
 * - Portrait screens: scale so the laptop fills ~94% of the screen width, centered vertically,
 *   with frame edges feathered into a background sampled from the video itself.
 */
export function useScrollFrameSequence(
  runwayRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  config: FrameSequenceConfig
): ScrollStage {
  const [stage, setStage] = useState<ScrollStage>(0);

  useEffect(() => {
    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!runway || !canvas || !ctx) return;

    const { frameCount, getFrameSrc, subjectWidthRatio, subjectCenterY } = config;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const images: HTMLImageElement[] = [];
    const loaded: boolean[] = new Array(frameCount).fill(false);
    const composite = document.createElement("canvas");
    const compositeCtx = composite.getContext("2d");
    const mask = document.createElement("canvas");
    const maskCtx = mask.getContext("2d");

    let topColor: RGB = DEFAULT_TOP;
    let bottomColor: RGB = DEFAULT_BOTTOM;
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let target = reducedMotion ? 1 : 0;
    let current = target;
    let rafId = 0;
    let lastDrawn = -1;
    let lastStage: ScrollStage | -1 = -1;
    let layoutKey = "";
    let disposed = false;

    const layoutFor = (iw: number, ih: number) => {
      const isLandscape = cssW / cssH >= 1.1;
      const cover = Math.max(cssW / iw, cssH / ih);
      const scale = isLandscape
        ? Math.min(cover, cssH / (ih * 0.9))
        : Math.min(cover, (cssW * 0.94) / (iw * subjectWidthRatio));
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cssW - dw) / 2;
      const dy = isLandscape ? (cssH - dh) / 2 : cssH * 0.47 - dh * subjectCenterY;
      return { dx, dy, dw, dh };
    };

    /** Alpha mask that feathers any frame edge visible inside the viewport. */
    const buildMask = (dx: number, dy: number, dw: number, dh: number) => {
      if (!maskCtx) return;
      mask.width = canvas.width;
      mask.height = canvas.height;
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "#000";
      maskCtx.fillRect(dx, dy, dw, dh);
      maskCtx.globalCompositeOperation = "destination-out";

      const fadeY = dh * 0.1;
      const fadeX = dw * 0.1;
      const edges: Array<[number, number, number, number, number, number, number, number]> = [];
      if (dy > 0) edges.push([0, dy, 0, dy + fadeY, dx, dy, dw, fadeY]);
      if (dy + dh < cssH) edges.push([0, dy + dh, 0, dy + dh - fadeY, dx, dy + dh - fadeY, dw, fadeY]);
      if (dx > 0) edges.push([dx, 0, dx + fadeX, 0, dx, dy, fadeX, dh]);
      if (dx + dw < cssW) edges.push([dx + dw, 0, dx + dw - fadeX, 0, dx + dw - fadeX, dy, fadeX, dh]);

      for (const [x0, y0, x1, y1, rx, ry, rw, rh] of edges) {
        const g = maskCtx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        maskCtx.fillStyle = g;
        maskCtx.fillRect(rx, ry, rw, rh);
      }
    };

    const draw = (index: number) => {
      const img = images[index];
      const { dx, dy, dw, dh } = layoutFor(img.naturalWidth, img.naturalHeight);

      const key = `${canvas.width}x${canvas.height}:${dx}:${dy}:${dw}:${dh}`;
      if (key !== layoutKey) {
        buildMask(dx, dy, dw, dh);
        composite.width = canvas.width;
        composite.height = canvas.height;
        layoutKey = key;
      }

      const bg = ctx.createLinearGradient(0, 0, 0, cssH);
      bg.addColorStop(0, rgba(topColor, 1));
      bg.addColorStop(1, rgba(bottomColor, 1));
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      if (compositeCtx && maskCtx) {
        compositeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        compositeCtx.globalCompositeOperation = "source-over";
        compositeCtx.clearRect(0, 0, cssW, cssH);
        compositeCtx.drawImage(img, dx, dy, dw, dh);
        compositeCtx.setTransform(1, 0, 0, 1, 0, 0);
        compositeCtx.globalCompositeOperation = "destination-in";
        compositeCtx.drawImage(mask, 0, 0);
        ctx.drawImage(composite, 0, 0, cssW, cssH);
      } else {
        ctx.drawImage(img, dx, dy, dw, dh);
      }
    };

    const nearestLoaded = (index: number) => {
      for (let d = 0; d < frameCount; d++) {
        if (index - d >= 0 && loaded[index - d]) return index - d;
        if (index + d < frameCount && loaded[index + d]) return index + d;
      }
      return -1;
    };

    const render = () => {
      rafId = 0;
      if (disposed || cssW === 0 || cssH === 0) return;

      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.001) current = target;

      const wanted = Math.round(current * (frameCount - 1));
      const drawIndex = nearestLoaded(wanted);
      if (drawIndex >= 0 && drawIndex !== lastDrawn) {
        draw(drawIndex);
        lastDrawn = drawIndex;
      }

      const nextStage = computeStage(current);
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setStage(nextStage);
      }

      if (current !== target || drawIndex !== wanted) {
        rafId = requestAnimationFrame(render);
      }
    };

    const requestRender = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const syncTarget = () => {
      if (reducedMotion) return;
      const rect = runway.getBoundingClientRect();
      const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, -rect.top / maxScroll));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = canvas.clientWidth;
      cssH = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawn = -1;
      requestRender();
    };

    const sampleBackground = (img: HTMLImageElement) => {
      try {
        const probe = document.createElement("canvas");
        probe.width = 64;
        probe.height = 36;
        const p = probe.getContext("2d", { willReadFrequently: true });
        if (!p) return;
        p.drawImage(img, 0, 0, 64, 36);
        const avgRow = (y: number): RGB => {
          const data = p.getImageData(20, y, 24, 1).data;
          let r = 0;
          let g = 0;
          let b = 0;
          for (let i = 0; i < data.length; i += 4) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
          }
          const n = data.length / 4;
          return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
        };
        topColor = avgRow(1);
        bottomColor = avgRow(34);
      } catch {
        // Keep default studio tones if pixel sampling is unavailable
      }
    };

    // Load the first (or last, for reduced motion) frame immediately, then the rest.
    const priority = reducedMotion ? frameCount - 1 : 0;
    const order = [priority, ...Array.from({ length: frameCount }, (_, i) => i).filter((i) => i !== priority)];
    for (const i of order) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        loaded[i] = true;
        if (i === 0) sampleBackground(img);
        if (i === 0 || i === priority) lastDrawn = -1;
        requestRender();
      };
      img.src = getFrameSrc(i);
      images[i] = img;
    }

    const onScroll = () => {
      syncTarget();
      requestRender();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("scroll", onScroll, { passive: true });

    resize();
    syncTarget();
    current = target;

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      for (const img of images) {
        img.onload = null;
      }
    };
  }, [runwayRef, canvasRef, config]);

  return stage;
}
