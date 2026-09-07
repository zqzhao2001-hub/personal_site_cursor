"use client";

import { motion, useDragControls } from "framer-motion";
import { ReactNode } from "react";

export type WindowProps = {
  id: string;
  title: string;
  z: number;
  initial: { x: number; y: number; w: number; h: number };
  maximized: boolean;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  children: ReactNode;
};

export default function Window({
  title,
  z,
  initial,
  maximized,
  onClose,
  onFocus,
  onMinimize,
  onToggleMax,
  children,
}: WindowProps) {
  const controls = useDragControls();

  return (
    <motion.div
      drag={!maximized}
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      onMouseDown={onFocus}
      initial={{ opacity: 0, scale: 0.96, x: initial.x, y: initial.y }}
      animate={
        maximized
          ? { opacity: 1, scale: 1, x: 8, y: 40 }
          : { opacity: 1, scale: 1 }
      }
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      style={
        maximized
          ? { zIndex: z, width: "calc(100vw - 16px)", height: "calc(100vh - 96px)" }
          : { zIndex: z, width: initial.w, height: initial.h }
      }
      className={`absolute left-0 top-0 flex flex-col overflow-hidden border border-brown/30 bg-cream shadow-2xl dark:border-black/50 dark:bg-brown-2 ${
        maximized ? "rounded-lg" : "max-h-[85vh] max-w-[92vw] rounded-lg"
      }`}
    >
      <div
        onPointerDown={(e) => {
          if (!maximized) controls.start(e);
        }}
        onDoubleClick={onToggleMax}
        className={`flex h-9 items-center justify-between bg-brown px-3 no-select dark:bg-black/60 ${
          maximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <span className="text-[13px] font-medium text-cream">{title}</span>
        <div className="flex items-center gap-1.5">
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onMinimize}
            className="flex h-5 w-5 items-center justify-center rounded-sm text-cream/80 transition hover:bg-white/15"
            aria-label="最小化"
          >
            <span className="mb-1 text-xs leading-none">_</span>
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onToggleMax}
            className="flex h-5 w-5 items-center justify-center rounded-sm text-cream/80 transition hover:bg-white/15"
            aria-label={maximized ? "还原" : "最大化"}
          >
            <span className="text-[10px] leading-none">{maximized ? "❐" : "□"}</span>
          </button>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            className="flex h-5 w-5 items-center justify-center rounded-sm text-cream/80 transition hover:bg-red-500 hover:text-white"
            aria-label="关闭"
          >
            <span className="text-xs leading-none">✕</span>
          </button>
        </div>
      </div>
      <div className="thin-scroll flex-1 overflow-y-auto bg-cream p-6 text-brown dark:bg-brown-2 dark:text-cream">
        {children}
      </div>
    </motion.div>
  );
}
