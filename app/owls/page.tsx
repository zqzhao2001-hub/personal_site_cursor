"use client";

import { PixelArt } from "@/components/owl/PixelArt";
import { OWLS } from "@/components/owl/owlData";
import { useState } from "react";

export default function OwlsPreview() {
  const [scale, setScale] = useState(14);
  const [bg, setBg] = useState<"orange" | "cream" | "dark">("orange");

  const bgClass =
    bg === "orange"
      ? "bg-[#f15a24]"
      : bg === "cream"
        ? "bg-[#f3ede2]"
        : "bg-[#2a1408]";

  return (
    <div className="min-h-screen overflow-auto bg-[#f3ede2] p-8 text-[#3f1f0f]">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-serif text-3xl">像素猫头鹰 · 候选造型</h1>
        <p className="mt-1 text-sm text-[#5a2d16]/70">
          以 #1 圆滚滚为基底衍生的几个变体。挑一个喜欢的告诉我编号, 我把它做成网站头像/图标。
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2">
            大小
            <input
              type="range"
              min={8}
              max={22}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
            />
          </label>
          <div className="flex items-center gap-2">
            背景
            {(["orange", "cream", "dark"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBg(b)}
                className={`rounded border px-2 py-0.5 ${
                  bg === b ? "border-[#f15a24] font-semibold" : "border-[#5a2d16]/30"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {OWLS.map((owl, i) => (
            <div
              key={owl.id}
              className="rounded-xl border border-[#5a2d16]/20 bg-white/60 p-5"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-semibold">
                  #{i + 1} {owl.name}
                </h2>
                <span className="text-xs text-[#5a2d16]/50">{owl.id}</span>
              </div>
              <p className="mb-3 text-xs text-[#5a2d16]/70">{owl.desc}</p>
              <div
                className={`flex h-56 items-center justify-center rounded-lg ${bgClass}`}
              >
                <PixelArt grid={owl.grid} palette={owl.palette} scale={scale} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
