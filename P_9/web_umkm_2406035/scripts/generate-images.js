import fs from "fs";
import path from "path";

const outDir = path.join(__dirname, "..", "public", "images");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Reusable palette
const PALETTE = {
  obsidian: "#080C16",
  midnight: "#10243D",
  steel: "#52758B",
  aurora: "#55C9D5",
  emerald: "#176F68",
  violet: "#29234F",
  titanium: "#B7C2CC",
  pearl: "#E9EDF2",
};

const header = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${PALETTE.obsidian}"/>
      <stop offset="100%" stop-color="${PALETTE.midnight}"/>
    </linearGradient>
    <linearGradient id="blade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${PALETTE.titanium}"/>
      <stop offset="50%" stop-color="${PALETTE.aurora}"/>
      <stop offset="100%" stop-color="${PALETTE.pearl}"/>
    </linearGradient>
    <linearGradient id="blade-dark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${PALETTE.steel}"/>
      <stop offset="100%" stop-color="${PALETTE.midnight}"/>
    </linearGradient>
    <linearGradient id="handle" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${PALETTE.violet}"/>
      <stop offset="100%" stop-color="${PALETTE.midnight}"/>
    </linearGradient>
    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${PALETTE.aurora}" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${PALETTE.emerald}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#bg)" />
  <g opacity="0.85">
    <path d="M200,300 C400,100 600,100 800,300 L800,600 L200,600 Z" fill="url(#blade)" />
    <path d="M200,300 C400,100 600,100 800,300 L800,600 L200,600 Z" fill="url(#blade-dark)" />
  </g>
  <text x="50%" y="50%" text-anchor="middle" fill="${PALETTE.aurora}" font-size="48" font-weight="bold" transform="translate(0, 50) rotate(5)">
    OBSIDIAN EDGE
  </text>
</svg>`;