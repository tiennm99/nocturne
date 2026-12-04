// Windows ships no flag emoji, so flags render as two letters ("VN"). When this
// browser draws color emoji but not flags, load a flag-only web font that
// `.lang-flag` lists first. Detection follows country-flag-emoji-polyfill
// (MIT, TalkJS): draw the emoji to a 1px canvas in white and in black; a color
// emoji ignores the fill color and is not black.
const FONT = '"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji",sans-serif';

function rendersInColor(text) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return true;
  ctx.textBaseline = "top";
  ctx.font = `100px ${FONT}`;
  ctx.scale(0.01, 0.01);
  const pixel = (color) => {
    ctx.clearRect(0, 0, 100, 100);
    ctx.fillStyle = color;
    ctx.fillText(text, 0, 0);
    return ctx.getImageData(0, 0, 1, 1).data.join(",");
  };
  const white = pixel("#fff");
  const black = pixel("#000");
  return white === black && !black.startsWith("0,0,0,");
}

const url = document.querySelector("[data-flag-font]")?.dataset.flagFont;
if (url && document.querySelector(".lang-flag") && rendersInColor("😊") && !rendersInColor("🇨🇭")) {
  const style = document.createElement("style");
  // unicode-range keeps the font to flag code points; swap avoids hiding text while it loads
  style.textContent = `@font-face {
  font-family: "Twemoji Country Flags";
  unicode-range: U+1F1E6-1F1FF, U+1F3F4, U+E0062-E0063, U+E0065, U+E0067, U+E006C, U+E006E, U+E0073-E0074, U+E0077, U+E007F;
  src: url("${url}") format("woff2");
  font-display: swap;
}`;
  document.head.append(style);
}
