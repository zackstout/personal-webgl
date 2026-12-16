varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts: the background and the (faint) glyph color
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent colors: the densest glyphs lean toward them
uniform vec3 uAccent;
uniform vec3 uAccentEdge;

#include ../common/noise.glsl

// Text rows per screen height. Each cell is 6 x 9 dots: a 5 x 7 glyph with a dot of space around it.
// Phones get fewer, larger rows, so a dot stays at least about one CSS pixel wide.
const float ROWS_DESKTOP = 60.0;
const float ROWS_MOBILE = 48.0;
const vec2 CELL_DOTS = vec2(6.0, 9.0);

// How many glyph levels the ramp has (" .-:+=*%#@", sparsest to densest)
const float LEVELS = 10.0;

// Rows of the background that scroll by per screen of page scroll (the terminal scrolls in whole rows)
const float ROWS_PER_SCREEN = 15.0;

// Each glyph is 7 rows of 5 bits (left dot = high bit), packed as two floats:
// x holds rows 0-3 (top to bottom), y holds rows 4-6. Both stay under 2^24, so highp floats hold them exactly.
vec2 glyph(float level)
{
    if (level < 0.5) return vec2(0.0, 0.0);              // ' '
    if (level < 1.5) return vec2(0.0, 396.0);            // '.'
    if (level < 2.5) return vec2(31.0, 0.0);             // '-'
    if (level < 3.5) return vec2(12672.0, 12672.0);      // ':'
    if (level < 4.5) return vec2(4255.0, 4224.0);        // '+'
    if (level < 5.5) return vec2(992.0, 31744.0);        // '='
    if (level < 6.5) return vec2(4782.0, 21632.0);       // '*'
    if (level < 7.5) return vec2(812100.0, 8803.0);      // '%'
    if (level < 8.5) return vec2(338922.0, 32074.0);     // '#'
    return vec2(476917.0, 24078.0);                      // '@'
}

// Whether dot (col, row) of a glyph is lit; col 0-4 from the left, row 0-6 from the top
float glyphBit(vec2 bits, float col, float row)
{
    float pack = row < 3.5 ? bits.x : bits.y;
    float rowInPack = row < 3.5 ? row : row - 4.0;
    float rowsBelow = (row < 3.5 ? 3.0 : 2.0) - rowInPack;
    float rowBits = mod(floor(pack / exp2(5.0 * rowsBelow)), 32.0);
    return mod(floor(rowBits / exp2(4.0 - col)), 2.0);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // One pixel, in screen heights (taken before any branching, where fwidth is reliable)
    float px = fwidth(uv.y);

    float rows = mix(ROWS_DESKTOP, ROWS_MOBILE, uIsMobile);
    vec2 cellSize = vec2(CELL_DOTS.x / CELL_DOTS.y, 1.0) / rows;

    // Which character cell this pixel is in, counting rows down from the top like a terminal
    vec2 screenCell = floor(vec2(uv.x, 1.0 - uv.y) / cellSize);
    vec2 local = fract(vec2(uv.x, 1.0 - uv.y) / cellSize);

    // The text scrolls up in whole rows as you scroll: cell's row in the field below
    vec2 cell = screenCell + vec2(0.0, floor(uProgress * ROWS_PER_SCREEN));

    // Each row is redrawn at its own moments as you scroll, about 3 times a screen,
    // and every redraw moves it a step through a slowly changing field
    float redraw = floor(uProgress * 3.0 + hash12(vec2(cell.y, 7.3)));

    // A large, soft field picks how dense each cell's glyph is: ASCII art of shapes far bigger than the text.
    // It's sampled once per cell, so each glyph is whole.
    vec2 p = (cell + 0.5) * cellSize * vec2(1.0, -1.0) * 2.2;
    float field = fbm(p + vec2(redraw * 0.035, redraw * 0.02), 3);
    // Stretch it so most of the screen is blank, with denser glyphs toward the middle of each shape
    float light = smoothstep(0.34, 0.74, field);

    // A little jitter per cell (and per redraw) so the levels don't form clean contour bands
    float jitter = hash12(cell + redraw * 13.1) - 0.5;
    float level = clamp(floor(light * LEVELS + jitter * 1.2), 0.0, LEVELS - 1.0);

    // Dot within the cell: col 0-5, row 0-8; the glyph sits in cols 0-4, rows 1-7
    vec2 dotPos = local * CELL_DOTS;
    vec2 dotId = floor(dotPos);
    float col = dotId.x;
    float row = dotId.y - 1.0;
    float inGlyph = step(0.0, row) * step(row, 6.0) * step(col, 4.0);
    float lit = inGlyph * glyphBit(glyph(level), col, clamp(row, 0.0, 6.0));

    // Draw each lit dot as a soft rounded square, a little smaller than its slot, like a dot-matrix screen
    float dotSize = cellSize.y / CELL_DOTS.y;
    vec2 d = abs(fract(dotPos) - 0.5) * dotSize;
    float sd = length(max(d - dotSize * 0.22, 0.0)) - dotSize * 0.18;
    float dotMask = 1.0 - smoothstep(-px * 0.5, px * 0.5, sd);

    // Sparse glyphs are dimmer, dense ones brighter, and the densest lean toward the page accent
    float strength = mix(0.55, 1.0, level / (LEVELS - 1.0));
    vec3 accent = mix(uAccentEdge, uAccent, light);
    // (the accent scaled to the fg's distance from bg, so the brightness range stays narrow:
    // added on dark themes, and on light themes its complement taken away)
    float delta = uFg.g - uBg.g;
    vec3 tint = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta);
    vec3 fg = mix(uFg, tint, 0.35 * light);

    vec3 color = mix(uBg, fg, lit * dotMask * strength);
    gl_FragColor = vec4(color, 1.0);
}
