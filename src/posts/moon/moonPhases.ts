// TODO: Use actual svg/html to render the final output, not an image!
// TODO: do we need 2nd circle for mask? can we use original as mask?

const SVG_NS = "http://www.w3.org/2000/svg";

// A 4×7 grid of moons, one for each day of a 28-day cycle
export const makeMoonPhases = (cellSize: number, moonRadius: number) => {
  const svg = document.createElementNS(SVG_NS, "svg");

  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 4; i++) {
      const moon = document.createElementNS(SVG_NS, "circle");
      moon.setAttribute("cx", (cellSize + i * (cellSize * 2)).toString());
      moon.setAttribute("cy", (cellSize + j * (cellSize * 2)).toString());
      moon.setAttribute("r", moonRadius.toString());
      moon.setAttribute("fill", "white");

      const moonMask = document.createElementNS(SVG_NS, "mask");
      moonMask.setAttribute("id", `moon-mask-${i}-${j}`);
      moonMask.appendChild(moon);

      svg.appendChild(moonMask);

      const realMoon = document.createElementNS(SVG_NS, "circle");

      const dayCounter = j * 4 + i;

      let invert = false;
      if (dayCounter >= 7 && dayCounter <= 20) {
        invert = true;
      }

      realMoon.setAttribute("cx", (cellSize + i * (cellSize * 2)).toString());
      realMoon.setAttribute("cy", (cellSize + j * (cellSize * 2)).toString());
      realMoon.setAttribute("r", moonRadius.toString());
      realMoon.setAttribute("fill", invert ? "white" : "black");
      realMoon.setAttribute("stroke", "white");
      realMoon.setAttribute("stroke-width", (2).toString());

      svg.appendChild(realMoon);

      const dayPercent = dayCounter / 28;
      const xOffsetScale = Math.tan(dayPercent * 2 * Math.PI);
      let xOffset = cellSize * xOffsetScale;
      let moonShadowRadius = Math.sqrt(xOffset * xOffset + cellSize * cellSize);

      if (xOffset > 99_999) {
        xOffset = -99_999;
        moonShadowRadius = 99_999;
      }

      const moonShadow = document.createElementNS(SVG_NS, "circle");
      moonShadow.setAttribute("cx", (cellSize + i * (cellSize * 2) + xOffset).toString());
      moonShadow.setAttribute("cy", (cellSize + j * (cellSize * 2)).toString());
      moonShadow.setAttribute("r", moonShadowRadius.toString());
      moonShadow.setAttribute("fill", invert ? "black" : "white");

      // what if we just use original moon circle as mask?? (update id) -- does not work!
      moonShadow.setAttribute("mask", `url(#moon-mask-${i}-${j})`);
      svg.appendChild(moonShadow);
    }
  }
  return svg;
};

export const drawTangentGraph = (canvasEl: HTMLCanvasElement) => {
  const ctx = canvasEl.getContext("2d") as CanvasRenderingContext2D;

  const width = canvasEl.width;
  const height = canvasEl.height;

  // Graph configuration
  const xMin = -2 * Math.PI;
  const xMax = 2 * Math.PI;
  const yMin = -5;
  const yMax = 5;

  // Convert mathematical coordinates to canvas coordinates
  function toCanvasX(x: number) {
    return ((x - xMin) / (xMax - xMin)) * width;
  }

  function toCanvasY(y: number) {
    return height - ((y - yMin) / (yMax - yMin)) * height;
  }

  // Background
  ctx.fillStyle = "#fafafa";
  ctx.fillRect(0, 0, width, height);

  // Gridlines
  ctx.strokeStyle = "#ddd";
  ctx.lineWidth = 1;

  for (let x = Math.ceil(xMin); x <= xMax; x++) {
    const px = toCanvasX(x);
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, height);
    ctx.stroke();
  }

  for (let y = Math.ceil(yMin); y <= yMax; y++) {
    const py = toCanvasY(y);
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, toCanvasY(0));
  ctx.lineTo(width, toCanvasY(0));
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(toCanvasX(0), 0);
  ctx.lineTo(toCanvasX(0), height);
  ctx.stroke();

  // Tangent curve
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 2.5;

  ctx.beginPath();

  let drawing = false;

  const step = 0.005;

  for (let x = xMin; x <= xMax; x += step) {
    const y = Math.tan(x);

    // Break the path at asymptotes or outside the visible range
    if (!Number.isFinite(y) || Math.abs(y) > yMax) {
      drawing = false;
      continue;
    }

    const px = toCanvasX(x);
    const py = toCanvasY(y);

    if (!drawing) {
      ctx.moveTo(px, py);
      drawing = true;
    } else {
      ctx.lineTo(px, py);
    }
  }

  ctx.stroke();
};

// The shadow for one moment of the cycle, for a moon of radius r centered at the origin.
// t runs from 0 to 1 over one cycle: 0 is a full moon and 0.5 is new, as in the post's grid.
// The shadow circle always passes through the moon's top and bottom, and its center slides
// out along the tangent, off to infinity at the half moons and back in from the other side.
export const moonShadow = (t: number, r: number) => {
  const phase = ((t % 1) + 1) % 1;
  // Between the half moons, start from a lit moon and cut the shadow out of it
  const invert = phase >= 0.25 && phase < 0.75;
  // Cap the offset near the half moons, where the tangent blows up. At 500 radii the shadow's
  // edge is straight to within a fraction of a pixel.
  const cap = r * 500;
  const offset = Math.max(-cap, Math.min(cap, r * Math.tan(2 * Math.PI * phase)));
  return { invert, offset, radius: Math.hypot(offset, r) };
};
