varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

// Set per theme in themes.ts
uniform vec3 uBg;
uniform vec3 uFg;
// The current page's accent color: the second set of rings leans toward it
uniform vec3 uAccentEdge;

// Ring spacing as a share of the screen height. Well above a pixel on every screen,
// so the rings themselves stay crisp and only the large interference bands stand out.
const float RING = 0.009;

const float TAU = 6.2831853;

// Fine rings at radius r (in ring periods): 1.0 on a ring, 0.0 between
float rings(float r)
{
    // Distance to the nearest ring, in ring periods (0 to 0.5)
    float d = abs(fract(r) - 0.5);
    float aa = fwidth(r);
    // Each ring fills about 40% of its period
    return smoothstep(0.3 - aa, 0.3 + aa, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    // Two sets of rings around nearby centers, the second spaced a few percent wider.
    // The spacing difference makes large concentric bands (about RING / stretch apart),
    // and the small offset between centers pulls them off-center so they bulge to one side.
    // Scrolling changes the stretch, so the bands swell and contract, and turns the offset.
    float stretch = 0.02 + 0.008 * sin(uProgress * 0.6);
    float angle = 0.6 + uProgress * 0.35;
    vec2 offset = 0.006 * vec2(cos(angle), sin(angle));
    // Off the left edge, so the bands cross the screen as broad arcs rather than a bullseye
    vec2 origin = vec2(-0.35, 0.55);

    // Radius from each center, in ring periods
    float rA = length(uv - origin + offset) / RING;
    float rB = length(uv - origin - offset) / (RING * (1.0 + stretch));

    // The interference itself: where the two sets of rings are in step, the band is open (dark);
    // where they're out of step, it's dense (light). It varies slowly, so the bands are large and soft.
    float band = 0.5 - 0.5 * cos(TAU * (rA - rB));

    // The fine rings, kept faint, so they read as texture inside the bands
    float fine = max(rings(rA), rings(rB));

    // The dense bands lean toward the page accent
    vec3 bandColor = mix(uFg, uBg + uAccentEdge * (uFg.g - uBg.g) * 1.3, 0.4);
    vec3 color = mix(uBg, bandColor, band * 0.6);
    color = mix(color, uFg, fine * mix(0.15, 0.4, band));

    gl_FragColor = vec4(color, 1.0);
}
