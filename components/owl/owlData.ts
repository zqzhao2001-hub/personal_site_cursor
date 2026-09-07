import type { Palette } from "./PixelArt";

export type OwlDesign = {
  id: string;
  name: string;
  desc: string;
  palette: Palette;
  grid: string[];
};

// 配色: d=深棕描边 o=棕主体 c=米白肚 e=眼白 p=瞳孔 b=橙喙 k=腮红 w=雪白主体 g=高光

// #1 圆滚滚 (基底, 保持不变)
const classic: OwlDesign = {
  id: "classic",
  name: "圆滚滚",
  desc: "圆胖身体 + 超大眼睛, 最经典的萌 (基底)",
  palette: {
    d: "#3f1f0f",
    o: "#8a5a2b",
    c: "#f3ede2",
    e: "#ffffff",
    p: "#3f1f0f",
    b: "#f15a24",
    k: "#e8907a",
  },
  grid: [
    "................",
    "....d......d....",
    "...dod....dod...",
    "..dooodddooood..",
    ".dooooooooooood.",
    ".doeeeodoeeeod..",
    ".doepeodoepeeod.",
    ".doeeeodoeeeod..",
    ".dooooboooooood.",
    ".dookoccckoood..",
    ".dooccccccooood.",
    "..docccccccod...",
    "..doocccccood...",
    "...doooooood....",
    "....d.bb.d......",
    ".....bb.bb......",
  ],
};

// #5 水汪汪 (在基底上放大眼睛 + 眼睛高光)
const big: OwlDesign = {
  id: "big-eyes",
  name: "水汪汪",
  desc: "在圆滚滚基础上放大眼睛并加高光, 更萌更无辜",
  palette: {
    d: "#3f1f0f",
    o: "#8a5a2b",
    c: "#f3ede2",
    e: "#ffffff",
    p: "#3f1f0f",
    g: "#ffffff",
    b: "#f15a24",
    k: "#e8907a",
  },
  grid: [
    "................",
    "....d......d....",
    "...dod....dod...",
    "..dooodddooood..",
    ".dooooooooooood.",
    ".doeeedooeeeeod.",
    ".doepeedoepeeeod",
    ".doeppedoeppeeod",
    ".doeeeedoeeeeod.",
    ".dooooboooooood.",
    ".dookoccckoood..",
    ".dooccccccooood.",
    "..docccccccod...",
    "...doooooood....",
    "....d.bb.d......",
    ".....bb.bb......",
  ],
};

// #6 打瞌睡 (闭眼弧线 + 腮红, 慵懒治愈)
const sleepy: OwlDesign = {
  id: "sleepy",
  name: "打瞌睡",
  desc: "闭着眼打盹 + 腮红, 慵懒治愈",
  palette: {
    d: "#3f1f0f",
    o: "#8a5a2b",
    c: "#f3ede2",
    p: "#3f1f0f",
    b: "#f15a24",
    k: "#e8907a",
  },
  grid: [
    "................",
    "....d......d....",
    "...dod....dod...",
    "..dooodddooood..",
    ".dooooooooooood.",
    ".dooooooooooood.",
    ".dokkdooooodkkod",
    ".doddoooooddoood",
    ".dooooboooooood.",
    ".dooocccccooood.",
    ".dooccccccooood.",
    "..docccccccod...",
    "..doocccccood...",
    "...doooooood....",
    "....d.bb.d......",
    ".....bb.bb......",
  ],
};

// #7 小雪球 (雪白主体配色, 清冷可爱)
const snowy: OwlDesign = {
  id: "snowy",
  name: "小雪球",
  desc: "雪白主体配色, 清冷系, 深色模式下很亮眼",
  palette: {
    d: "#5a3d2b",
    o: "#f0ece3",
    c: "#ffffff",
    e: "#ffffff",
    p: "#3f2a1a",
    b: "#f4a03c",
    k: "#f0b5a8",
  },
  grid: [
    "................",
    "....d......d....",
    "...dod....dod...",
    "..dooodddooood..",
    ".dooooooooooood.",
    ".doeeeodoeeeod..",
    ".doepeodoepeeod.",
    ".doeeeodoeeeod..",
    ".dooooboooooood.",
    ".dookoccckoood..",
    ".dooccccccooood.",
    "..docccccccod...",
    "..doocccccood...",
    "...doooooood....",
    "....d.bb.d......",
    ".....bb.bb......",
  ],
};

// #8 呆毛君 (头顶一根呆毛, 呆萌)
const ahoge: OwlDesign = {
  id: "ahoge",
  name: "呆毛君",
  desc: "头顶翘一根呆毛, 呆萌欢脱",
  palette: {
    d: "#3f1f0f",
    o: "#a9683a",
    c: "#f3ede2",
    e: "#ffffff",
    p: "#2a1408",
    b: "#f15a24",
    k: "#e8907a",
  },
  grid: [
    ".........d......",
    "........d.......",
    ".......dd.......",
    "..dooodddooood..",
    ".dooooooooooood.",
    ".dooooooooooood.",
    ".doeeeodoeeeod..",
    ".doepeodoepeeod.",
    ".doeeeodoeeeod..",
    ".dooooboooooood.",
    ".dookoccckoood..",
    ".dooccccccooood.",
    "..docccccccod...",
    "...doooooood....",
    "....d.bb.d......",
    ".....bb.bb......",
  ],
};

export const OWLS: OwlDesign[] = [classic, big, sleepy, snowy, ahoge];
