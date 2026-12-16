// The Mandelbrot set two ways, doing the same work: as a fragment shader, and on the CPU for Canvas 2D.
// Same view, same iteration count and same colors, so the race in the post is fair.

export type View = {
  // The complex number at the middle of the picture
  center: [number, number];
  // How much of the complex plane the picture's height covers
  height: number;
  maxIter: number;
};

// The whole set
export const fullView: View = { center: [-0.65, 0], height: 2.6, maxIter: 200 };

// Seahorse Valley, deep enough that most pixels take hundreds of steps
export const raceView: View = { center: [-0.7435, 0.1314], height: 0.012, maxIter: 1000 };

const num = (n: number) => (Number.isInteger(n) ? n.toFixed(1) : String(n));

export const mandelbrotShader = ({ center, height, maxIter }: View) => `
uniform vec2 uResolution;

const int MAX_ITER = ${maxIter};

void main() {
  // This pixel's point c in the complex plane:
  // x is the real part, y the imaginary part
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec2 c = vec2(${num(center[0])}, ${num(center[1])}) + uv * ${num(height)};

  // Start z at 0 and apply z = z² + c over and over,
  // counting the steps until it escapes
  vec2 z = vec2(0.0);
  float n = 0.0;
  for (int i = 0; i < MAX_ITER; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    if (dot(z, z) > 4.0) break;
    n += 1.0;
  }

  // Color by how long it took to escape, fading to navy for
  // the points that escaped at once. Never escaped: black.
  float t = sqrt(n / float(MAX_ITER));
  vec3 phase = vec3(0.0, 0.15, 0.3);
  vec3 color = 0.5 + 0.5 * cos(6.2831853 * (t * 3.0 + phase));
  color = mix(vec3(0.03, 0.04, 0.1), color, min(t * 4.0, 1.0));
  if (n == float(MAX_ITER)) color = vec3(0.0);
  gl_FragColor = vec4(color, 1.0);
}`;

// The same thing on the CPU, one pixel after another. Returns how long it took, in milliseconds.
export function drawMandelbrotCPU(canvas: HTMLCanvasElement, { center, height, maxIter }: View) {
  const start = performance.now();
  const { width: w, height: h } = canvas;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(w, h);
  const TAU = 6.2831853;

  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      // Canvas rows count down from the top; the shader's y counts up from the bottom
      const cx = center[0] + ((col + 0.5 - 0.5 * w) / h) * height;
      const cy = center[1] + ((h - row - 0.5 - 0.5 * h) / h) * height;

      let x = 0, y = 0, n = 0;
      for (let i = 0; i < maxIter; i++) {
        const nx = x * x - y * y + cx;
        y = 2 * x * y + cy;
        x = nx;
        if (x * x + y * y > 4) break;
        n++;
      }

      const t = Math.sqrt(n / maxIter);
      const k = (row * w + col) * 4;
      // Mix from navy, as the shader does, then black for the set itself
      const f = Math.min(t * 4, 1);
      const inSet = n === maxIter ? 0 : 1;
      const channel = (navy: number, phase: number) =>
        255 * inSet * (navy + (0.5 + 0.5 * Math.cos(TAU * (t * 3 + phase)) - navy) * f);
      image.data[k] = channel(0.03, 0);
      image.data[k + 1] = channel(0.04, 0.15);
      image.data[k + 2] = channel(0.1, 0.3);
      image.data[k + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return performance.now() - start;
}

// What the post shows for the CPU version: the heart of drawMandelbrotCPU
export const cpuCode = `
const image = ctx.createImageData(width, height);

// One pixel after another, every row and every column
for (let row = 0; row < height; row++) {
  for (let col = 0; col < width; col++) {
    const [cx, cy] = pointFor(col, row);

    let x = 0, y = 0, n = 0;
    for (let i = 0; i < MAX_ITER; i++) {
      const nx = x * x - y * y + cx;
      y = 2 * x * y + cy;
      x = nx;
      if (x * x + y * y > 4) break;
      n++;
    }
    setPixel(image, col, row, colorFor(n));
  }
}
ctx.putImageData(image, 0, 0);`;
