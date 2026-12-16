varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;

void main()
{
    vec2 uv = vUv * gl_FragCoord.y / gl_FragCoord.x;
     uv = vUv;
     uv.x *= uAspect;
    
    vec3 bgColor = vec3(0.02);
    float spacing = 0.04;
    // Position within each grid cell (-0.5 to 0.5)
    vec2 cell = fract(uv / spacing) - 0.5;

    // Plus sign dimensions
    float thickness = 0.035;
    float armLength = 0.22;

    // Horizontal and vertical bars
    float horizontal = step(abs(cell.y), thickness * 0.5)
                     * step(abs(cell.x), armLength * 0.5);

    float vertical = step(abs(cell.x), thickness * 0.5)
                   * step(abs(cell.y), armLength * 0.5);

    float plus = max(horizontal, vertical);



    vec3 pink = vec3(1., 0.55, 0.64);
    vec3 orange = vec3(1., 0.55, 0.);
    vec3 maize = vec3(1., .95, .4);
    vec3 babyblue = vec3(.5, .8, .96);
    vec3 purpleblue = vec3(.4, .4, .8);

    vec3 skycolor1 = mix(pink, maize, vUv.y - .5);
    vec3 skycolor2 = mix(orange, babyblue, vUv.y + 0.2);
    vec3 skycolor3 = mix(babyblue, purpleblue, vUv.y - .1);
    vec3 skycolor4 = mix(purpleblue, pink, -1.*(vUv.y - .5));

    vec3 skycolors[4] = vec3[4](skycolor1, skycolor2, skycolor3, skycolor4);
    float t = fract(uProgress * .2 + .7) * 4.0;
    int index = int(floor(t));
    int nextIndex = (index + 1) % 4;
    float blend = fract(t);
    vec3 finalskycolor = mix(skycolors[index], skycolors[nextIndex], blend);


    // Blend plus signs into background
    vec3 plusColor = vec3(0.3);

    vec3 skycolor = mix(skycolor1, skycolor2, uProgress);
    skycolor = finalskycolor;

    // COMMENT THIS OUT TO REMOVE COLOR FROM PLUSES:
    plusColor = mix(plusColor, skycolor, .5);


    vec3 color = mix(bgColor, plusColor, plus);

    gl_FragColor = vec4(skycolor, 1.0);

    // UNCOMMENT THIS TO JUST SHOW PLUS SIGNS COLORED
    // gl_FragColor = vec4(color, 1.0);

    // gl_FragColor = vec4(0.9, 0.9, 0.9, 0.5);
}