"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Rotate3d,
} from "lucide-react";
import type { MediaItem } from "@/types/wedding";

interface Carousel360Props {
  photos: MediaItem[];
  onOpenLightbox: (photo: MediaItem) => void;
}

/**
 * CHAPITRE II — CARROUSEL ORBITAL 360° EN 3D
 * Les photographies gravitent en cylindre 3D (rotateY + translateZ).
 * Glisser au doigt/souris, orbite douce continue, mise en avant frontale et clic plein écran.
 */
export function Carousel360({ photos, onOpenLightbox }: Carousel360Props) {
  // Ensure at least 6 panels for a lush circular 360° ring
  const ringPhotos: MediaItem[] = [];
  if (photos.length > 0) {
    while (ringPhotos.length < Math.max(6, photos.length)) {
      ringPhotos.push(photos[ringPhotos.length % photos.length]);
    }
  }

  const count = ringPhotos.length;
  const stepAngle = 360 / Math.max(1, count);

  const [angle, setAngle] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragStartAngle = useRef<number>(0);
  const draggedDistance = useRef<number>(0);

  // Smooth continuous 360° slow orbit when enabled
  useEffect(() => {
    if (!autoSpin || isDragging) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      setAngle((prev) => prev - dt * 0.014);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoSpin, isDragging]);

  const activeIndex =
    ((Math.round(-angle / stepAngle) % count) + count) % count;

  const snapStep = (delta: number) => {
    setAutoSpin(false);
    setAngle((prev) => {
      const snapped = Math.round(prev / stepAngle) * stepAngle;
      return snapped + delta * stepAngle;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setAutoSpin(false);
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle;
    draggedDistance.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    draggedDistance.current = Math.abs(dx);
    setAngle(dragStartAngle.current + dx * 0.32);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartX.current = null;
  };

  return (
    <div className="relative w-full select-none">
      {/* 360° Interactive Orbital Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative mx-auto flex h-[360px] w-full max-w-5xl cursor-grab items-center justify-center overflow-hidden [perspective:1500px] active:cursor-grabbing sm:h-[460px]"
      >
        {/* Warm Champagne Floor Reflection Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 h-24 w-[72%] rounded-full bg-[radial-gradient(closest-side,rgba(243,217,177,0.28),transparent)] blur-2xl"
        />

        {/* Rotating 3D Cylinder (Portrait-Proportioned Couture Panels) */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-370px) rotateY(${angle}deg)`,
            transition: isDragging
              ? "none"
              : autoSpin
                ? "none"
                : "transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="relative h-[290px] w-[225px] sm:h-[365px] sm:w-[275px]"
        >
          {ringPhotos.map((photo, idx) => {
            const panelAngle = idx * stepAngle;
            const isFront = idx === activeIndex;
            return (
              <div
                key={`${photo.id}-${idx}`}
                style={{
                  transform: `rotateY(${panelAngle}deg) translateZ(355px)`,
                  backfaceVisibility: "visible",
                }}
                className="absolute inset-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (draggedDistance.current > 10) return;
                    if (isFront) {
                      onOpenLightbox(photo);
                    } else {
                      setAutoSpin(false);
                      setAngle(-panelAngle);
                    }
                  }}
                  className={`group relative size-full overflow-hidden rounded-2xl border transition-all duration-500 ${
                    isFront
                      ? "border-champagne-clair/80 shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
                      : "border-blanc/20 opacity-75 shadow-[0_16px_40px_rgba(0,0,0,0.45)] hover:opacity-100"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(min-width: 640px) 275px, 225px"
                    draggable={false}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bordeaux-nuit/80 via-transparent to-transparent" />

                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bordeaux-nuit/75 text-champagne-clair opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                    <p className="font-display text-lg text-blanc sm:text-xl">
                      {photo.title}
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 360° Orbital Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => snapStep(1)}
          aria-label="Pivoter à gauche"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-blanc/25 text-blanc transition hover:border-champagne-clair hover:text-champagne-clair"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setAutoSpin((s) => !s)}
          className="inline-flex items-center gap-2 rounded-full border border-champagne-clair/45 bg-champagne-clair/10 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-champagne-clair transition hover:bg-champagne-clair/20"
        >
          {autoSpin ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Rotation 360° active</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Relancer 360°</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => snapStep(-1)}
          aria-label="Pivoter à droite"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-blanc/25 text-blanc transition hover:border-champagne-clair hover:text-champagne-clair"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-champagne-clair/70">
        <Rotate3d className="h-3.5 w-3.5" />
        <span>Glissez pour tourner à 360° · Touchez une image pour l&apos;ouvrir</span>
      </p>
    </div>
  );
}
