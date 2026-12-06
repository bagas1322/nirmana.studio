"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CurvedCarouselSlide {
  id: string;
  src: string;
  title: string;
  kicker: string;
  caption: string;
  dominantTone?: string;
}

interface CurvedLensCarouselProps {
  slides: CurvedCarouselSlide[];
  bend?: number;
  background?: string;
  ink?: string;
}

const VERT = `
  attribute vec2 aPos;
  attribute vec2 aUv;

  uniform vec2 uResolution;
  uniform vec2 uCardSize;
  uniform float uOffsetX;
  uniform float uBend;
  uniform float uPerspective;
  uniform float uYBias;

  varying vec2 vUv;
  varying float vDist;

  void main() {
    vec2 local = aPos * uCardSize;
    float worldX = local.x + uOffsetX;
    float worldY = local.y + uYBias;

    float normX = worldX / max(uResolution.x * 0.5, 1.0);
    float absX = abs(normX);

    // Cylindrical curved lens bend: center card stays flat, side cards curve smoothly into 3D space
    float curveZ = -(normX * normX) * (uPerspective * uBend * 0.68);
    float arcY = 1.0 - (absX * absX) * (uBend * 0.16);
    float z = uPerspective - curveZ;
    float scale = uPerspective / max(z, 140.0);

    float projX = (worldX * scale) / (uResolution.x * 0.5);
    float projY = ((worldY * arcY) * scale) / (uResolution.y * 0.5);

    vUv = aUv;
    vDist = clamp(absX, 0.0, 1.4);
    gl_Position = vec4(projX, projY, 0.0, 1.0);
  }
`;

const FRAG = `
  precision mediump float;

  uniform sampler2D uTex;
  uniform vec2 uCardSize;
  uniform float uRadius;
  uniform float uHasTex;
  uniform float uVelocity;
  uniform vec3 uFallbackColor;

  varying vec2 vUv;
  varying float vDist;

  float roundedBoxSDF(vec2 centerPos, vec2 halfSize, float radius) {
    vec2 q = abs(centerPos) - halfSize + vec2(radius);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  }

  void main() {
    vec2 px = (vUv - 0.5) * uCardSize;
    float dist = roundedBoxSDF(px, uCardSize * 0.5, uRadius);
    float alpha = 1.0 - smoothstep(-1.0, 1.0, dist);
    if (alpha < 0.01) discard;

    vec3 color;
    if (uHasTex > 0.5) {
      // Subtle lens chromatic aberration on curved peripheral edges and during drag velocity
      float ca = (vDist * 0.0042) + min(abs(uVelocity) * 0.012, 0.008);
      vec2 rUv = clamp(vUv + vec2(ca, 0.0), 0.002, 0.998);
      vec2 bUv = clamp(vUv - vec2(ca, 0.0), 0.002, 0.998);

      float r = texture2D(uTex, rUv).r;
      float g = texture2D(uTex, vUv).g;
      float b = texture2D(uTex, bUv).b;
      color = vec3(r, g, b);
    } else {
      color = uFallbackColor;
    }

    float focusShade = mix(1.0, 0.54, clamp(vDist * 0.82, 0.0, 1.0));
    gl_FragColor = vec4(color * focusShade, alpha);
  }
`;

function hexToRgbNorm(hex?: string): [number, number, number] {
  if (!hex) return [0.14, 0.14, 0.16];
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) || 34;
  const g = parseInt(clean.slice(2, 4), 16) || 34;
  const b = parseInt(clean.slice(4, 6), 16) || 38;
  return [r / 255, g / 255, b / 255];
}

function createSubdividedPlane(cols: number, rows: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const y = v - 0.5;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const x = u - 0.5;
      positions.push(x, y);
      uvs.push(u, v);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i0 = r * stride + c;
      const i1 = i0 + 1;
      const i2 = i0 + stride;
      const i3 = i2 + 1;
      indices.push(i0, i1, i2, i1, i3, i2);
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function cardSize(w: number, h: number) {
  const aspect = 4 / 5;
  if (w < 640) {
    const maxH = h * 0.84;
    const maxW = w * 0.62;
    const cardH = Math.min(maxH, maxW / aspect);
    const cardW = cardH * aspect;
    return { cardW, cardH, gap: cardW * 1.08, yBias: 4 };
  }
  // Keep side curved cards prominently visible on both sides of the center poster
  const maxH = Math.min(h * 0.86, 430);
  const maxW = w * 0.28;
  const cardH = Math.min(maxH, maxW / aspect);
  const cardW = cardH * aspect;
  return { cardW, cardH, gap: cardW * 1.09, yBias: 0 };
}

export function CurvedLensCarousel({
  slides,
  bend = 0.55,
  background = "#121213",
  ink = "#F3EDE4",
}: CurvedLensCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [loadedTextures, setLoadedTextures] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const targetOffsetRef = useRef<number>(0);
  const currentOffsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartOffsetRef = useRef<number>(0);
  const lastGapRef = useRef<number>(280);

  const syncIndex = useCallback(
    (rawOffset: number) => {
      const total = slides.length;
      if (total === 0) return;
      const wrapped = ((Math.round(rawOffset) % total) + total) % total;
      setActiveIndex(wrapped);
    },
    [slides.length]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const next = Math.round(targetOffsetRef.current) + delta;
      targetOffsetRef.current = next;
      syncIndex(next);
    },
    [syncIndex]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || slides.length === 0) return;

    const gl = canvas.getContext("webgl", {
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);

    const mesh = createSubdividedPlane(28, 28);
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);

    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.uvs, gl.STATIC_DRAW);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "aPos");
    const aUv = gl.getAttribLocation(program, "aUv");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uCardSize = gl.getUniformLocation(program, "uCardSize");
    const uOffsetX = gl.getUniformLocation(program, "uOffsetX");
    const uBend = gl.getUniformLocation(program, "uBend");
    const uPerspective = gl.getUniformLocation(program, "uPerspective");
    const uYBias = gl.getUniformLocation(program, "uYBias");
    const uTex = gl.getUniformLocation(program, "uTex");
    const uRadius = gl.getUniformLocation(program, "uRadius");
    const uHasTex = gl.getUniformLocation(program, "uHasTex");
    const uVelocity = gl.getUniformLocation(program, "uVelocity");
    const uFallbackColor = gl.getUniformLocation(program, "uFallbackColor");

    // Deduplicate WebGL texture loading by image src
    const textures = new Map<string, { tex: WebGLTexture; ready: boolean }>();
    let cancelled = false;

    const uniqueSrcs = Array.from(new Set(slides.map((s) => s.src)));
    uniqueSrcs.forEach((src) => {
      const tex = gl.createTexture();
      if (!tex) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([28, 28, 30, 255])
      );

      const entry = { tex, ready: false };
      textures.set(src, entry);

      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (cancelled) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        entry.ready = true;
        setLoadedTextures((c) => c + 1);
      };
      img.src = src;
    });

    let width = stage.clientWidth || 360;
    let height = stage.clientHeight || 420;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const render = () => {
      if (cancelled) return;

      const prevOffset = currentOffsetRef.current;
      const lerp = reducedMotion ? 1 : draggingRef.current ? 0.26 : 0.11;
      currentOffsetRef.current +=
        (targetOffsetRef.current - currentOffsetRef.current) * lerp;
      velocityRef.current = currentOffsetRef.current - prevOffset;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);

      const { cardW, cardH, gap, yBias } = cardSize(width, height);
      lastGapRef.current = gap;

      gl.uniform2f(uResolution, width, height);
      gl.uniform2f(uCardSize, cardW, cardH);
      gl.uniform1f(uBend, width < 640 ? bend * 0.72 : bend);
      gl.uniform1f(uPerspective, width < 640 ? 680 : 860);
      gl.uniform1f(uYBias, yBias);
      gl.uniform1f(uRadius, width < 640 ? 14 : 18);
      gl.uniform1f(uVelocity, velocityRef.current);
      gl.uniform1i(uTex, 0);

      const total = slides.length;
      const half = total / 2;

      const drawOrder = slides
        .map((slide, index) => {
          let rel = (index - currentOffsetRef.current) % total;
          if (rel > half) rel -= total;
          if (rel < -half) rel += total;
          return { slide, rel };
        })
        .sort((a, b) => Math.abs(b.rel) - Math.abs(a.rel));

      for (const item of drawOrder) {
        if (Math.abs(item.rel) > 2.6) continue;
        const texEntry = textures.get(item.slide.src);
        const rgb = hexToRgbNorm(item.slide.dominantTone);

        gl.activeTexture(gl.TEXTURE0);
        if (texEntry) {
          gl.bindTexture(gl.TEXTURE_2D, texEntry.tex);
        }
        gl.uniform1f(uHasTex, texEntry?.ready ? 1.0 : 0.0);
        gl.uniform3f(uFallbackColor, rgb[0], rgb[1], rgb[2]);
        gl.uniform1f(uOffsetX, item.rel * gap);

        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      textures.forEach((entry) => gl.deleteTexture(entry.tex));
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(uvBuf);
      gl.deleteBuffer(idxBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [slides, bend]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragStartXRef.current = event.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - dragStartXRef.current;
    const sensitivity = Math.max(lastGapRef.current * 0.8, 150);
    targetOffsetRef.current = dragStartOffsetRef.current - dx / sensitivity;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const snapped = Math.round(targetOffsetRef.current);
    targetOffsetRef.current = snapped;
    syncIndex(snapped);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    }
  };

  const activeSlide = slides[activeIndex] ?? slides[0];
  if (!activeSlide) return null;

  const progressPct = ((activeIndex + 1) / slides.length) * 100;

  return (
    <div
      style={{ backgroundColor: background, color: ink }}
      className="stage-dark flex w-full flex-col gap-6 sm:gap-8"
      onKeyDown={handleKeyDown}
    >
      {/* WebGL Curved Lens Stage (strictly above bottom HUD so mobile cards never collide with text) */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri 3D Curved Lens Zaestra"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "pan-y", backgroundColor: background }}
        className="relative h-[375px] w-full cursor-grab overflow-hidden rounded-[20px] active:cursor-grabbing sm:h-[465px] lg:h-[520px]"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            aria-label={`Slide aktif: ${activeSlide.title}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <div className="relative aspect-[4/5] h-full max-h-[340px] overflow-hidden rounded-2xl border border-[#2B2A28] sm:max-h-[420px]">
              <Image
                src={activeSlide.src}
                alt={activeSlide.title}
                fill
                sizes="(max-width: 640px) 272px, 340px"
                className="object-cover object-center"
              />
            </div>
          </div>
        )}

        {webglReady && loadedTextures === 0 && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-[#A8A29E]"
          >
            Memuat tekstur 3D...
          </div>
        )}
      </div>

      {/* Bottom Editorial HUD: Large Serif Title (left), 01/06 Counter + Progress Bar + Round Glass Controls (right) */}
      <div className="flex flex-col gap-5 border-t border-[#2B2A28] pt-5 sm:flex-row sm:items-end sm:justify-between sm:pt-6">
        <div className="max-w-xl space-y-1.5">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#A8A29E]">
            {activeSlide.kicker}
          </p>
          <h3
            style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
            className="text-4xl font-normal leading-none tracking-[-0.01em] text-[#F3EDE4] sm:text-5xl"
          >
            {activeSlide.title}
          </h3>
          <p className="pt-1 text-sm leading-relaxed text-[#A8A29E] sm:text-[15px]">
            {activeSlide.caption}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex items-center gap-4">
            <span className="font-heading text-sm font-semibold tabular-nums text-[#F3EDE4]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>

            {/* Matte progress track */}
            <div
              aria-hidden="true"
              className="h-[2px] w-28 overflow-hidden rounded-full bg-[#2B2A28] sm:w-36"
            >
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#F3EDE4] transition-all duration-300 ease-out"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Karya sebelumnya"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#F3EDE4]/20 bg-[#F3EDE4]/10 text-[#F3EDE4] backdrop-blur-md transition-colors hover:border-[#F3EDE4]/60 hover:bg-[#F3EDE4]/20"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Karya berikutnya"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#F3EDE4]/20 bg-[#F3EDE4]/10 text-[#F3EDE4] backdrop-blur-md transition-colors hover:border-[#F3EDE4]/60 hover:bg-[#F3EDE4]/20"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
