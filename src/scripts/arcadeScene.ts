import { arcade, arcadeLength, pointStride, surveyArcade } from "../utils/arcadeGeometry";

export const scenes = ["build", "test", "scan"] as const;
export type Scene = (typeof scenes)[number];

const vertexSource = `
  attribute vec3 a_position;
  attribute vec2 a_look;
  uniform vec2 u_size;
  uniform vec2 u_center;
  uniform vec2 u_look;
  uniform vec2 u_fade;
  uniform float u_floor;
  uniform float u_focal;
  uniform float u_ratio;
  uniform float u_time;
  uniform float u_travel;
  uniform float u_scan;
  uniform vec3 u_scene;
  uniform vec4 u_hits[3];
  varying float v_alpha;
  varying float v_glow;
  const float LENGTH = ${arcadeLength.toFixed(2)};

  vec3 scatter(float seed) {
    return fract(sin(vec3(seed * 127.1, seed * 311.7, seed * 74.7)) * 43758.5453) - 0.5;
  }

  void main() {
    vec3 p = a_position;
    p.z = mod(p.z - u_travel, LENGTH);
    float light = a_look.x;
    float seed = a_look.y;
    float glow = 0.0;

    // Build: points drift in the distance and settle into stone as they come closer.
    float loose = smoothstep(7.0, 24.0, p.z) * u_scene.x;
    vec3 drift = scatter(seed);
    p += drift * vec3(7.0, 5.0, 6.0) * loose;
    p.xy += sin(u_time * 0.7 + seed * 40.0) * 0.12 * loose;
    glow += loose * (1.0 - loose) * 3.0 * step(0.7, fract(seed * 7.0));

    // Test: impacts send a wave through the masonry, and it holds.
    for (int i = 0; i < 3; i++) {
      vec3 away = p - u_hits[i].xyz;
      float age = u_hits[i].w;
      float far = length(away);
      float wave = exp(-pow((far - age * 4.0) * 1.15, 2.0)) * exp(-age * 0.5) * step(0.0, age) * u_scene.y;
      p += away / max(far, 0.2) * wave * 0.4;
      glow += wave * 2.4;
    }

    // Scan: a plane of light reads the arcade from front to back.
    float behind = u_scan - p.z;
    glow += exp(-abs(behind) * 1.8) * 1.6 * u_scene.z;
    light += step(0.0, behind) * exp(-behind * 0.2) * 0.5 * u_scene.z;

    p.xy -= vec2(${arcade.eye.x.toFixed(2)}, ${arcade.eye.y.toFixed(2)}) + u_look;
    p.x += u_look.x * p.z * 0.07;
    p.y += u_look.y * p.z * 0.07;

    float depth = max(p.z, 0.05);
    vec2 pixel = u_center + vec2(p.x, -p.y) * u_focal / depth;
    gl_Position = vec4(pixel / u_size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
    if (p.z < 0.6) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);

    float fog = smoothstep(LENGTH, LENGTH * 0.35, p.z) * smoothstep(0.6, 2.4, p.z);
    v_glow = clamp(glow, 0.0, 1.0);
    vec2 at = vec2(pixel.x, u_size.y - pixel.y) / u_size;
    float room = smoothstep(u_fade.x, u_fade.y, at.x) * smoothstep(u_floor, u_floor + 0.16, at.y);
    v_alpha = clamp(light * 0.95 + v_glow * 0.9, 0.0, 1.0) * fog * room;
    gl_PointSize = clamp(13.0 / depth, 1.5, 3.4) * (1.0 + v_glow * 0.7) * u_ratio;
  }
`;

const fragmentSource = `
  precision mediump float;
  varying float v_alpha;
  varying float v_glow;

  void main() {
    float disc = 1.0 - smoothstep(0.32, 0.5, length(gl_PointCoord - 0.5));
    vec3 stone = mix(vec3(0.714, 0.831, 0.737), vec3(0.953, 0.941, 0.910), v_alpha);
    vec3 brass = vec3(0.95, 0.74, 0.40);
    float alpha = disc * v_alpha;
    gl_FragColor = vec4(mix(stone, brass, v_glow) * alpha, alpha);
  }
`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export interface ArcadeScene {
  show(scene: Scene): void;
  /** Draws one frame. `delta` is in seconds; pass 0 for a still. */
  draw(delta: number): void;
  resize(): void;
  look(x: number, y: number): void;
  /** Hits the stone seen at a point of the canvas, given as shares of its width and height. */
  strikeAt(x: number, y: number): void;
}

/** Returns null when WebGL is missing, so the page can keep its static drawing. */
export function createArcadeScene(canvas: HTMLCanvasElement, still: boolean): ArcadeScene | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  const program = gl && createProgram(gl);
  if (!gl || !program) return null;

  const total = window.innerWidth < 768 ? 40000 : 110000;
  let visible = total;
  let slowness = 0;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, surveyArcade(total), gl.STATIC_DRAW);
  const bytes = Float32Array.BYTES_PER_ELEMENT;
  for (const [name, size, offset] of [["a_position", 3, 0], ["a_look", 2, 3]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, pointStride * bytes, offset * bytes);
  }
  gl.enable(gl.BLEND);
  // Light adds up where points overlap.
  gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    size: uniform("u_size"), center: uniform("u_center"), look: uniform("u_look"),
    focal: uniform("u_focal"), ratio: uniform("u_ratio"), time: uniform("u_time"),
    travel: uniform("u_travel"), scan: uniform("u_scan"), scene: uniform("u_scene"),
    hits: uniform("u_hits"), fade: uniform("u_fade"), floor: uniform("u_floor"),
  };

  let time = 0;
  let travel = 0;
  let scan = 0;
  let nextHit = 0;
  let hitIndex = 0;
  let target: Scene = "build";
  const weights = still ? [0, 0, 0] : [1, 0, 0];
  const hits = new Float32Array(12).fill(-1);
  const look = { x: 0, y: 0, toX: 0, toY: 0 };
  const center = { x: 0, y: 0 };

  const hit = (x: number, y: number, z: number) => {
    hits.set([x, y, z, 0], hitIndex * 4);
    hitIndex = (hitIndex + 1) % 3;
  };

  const strike = () => {
    // On the shutters or up in the vault, a few bays ahead.
    const onWall = Math.random() < 0.5;
    const angle = 0.5 + Math.random() * 1.9;
    const reach = arcade.halfWidth + arcade.rib;
    hit(
      onWall ? reach : -reach * Math.cos(angle),
      onWall ? 0.8 + Math.random() * 2 : arcade.springing + reach * Math.sin(angle),
      5 + Math.random() * 6,
    );
  };

  /** Follows the line of sight through a pixel until it leaves the nave. */
  const strikeAt = (shareX: number, shareY: number) => {
    const focal = canvas.height * arcade.focal;
    const slopeX = (shareX * canvas.width - center.x) / focal;
    const slopeY = (center.y - shareY * canvas.height) / focal;
    const reach = arcade.halfWidth + arcade.rib;
    let [x, y, z] = [0, 0, 1.5];
    for (; z < 16; z += 0.1) {
      x = slopeX * z + arcade.eye.x + look.x * (1 - z * 0.07);
      y = slopeY * z + arcade.eye.y + look.y * (1 - z * 0.07);
      const outside = y > arcade.springing ? Math.hypot(x, y - arcade.springing) > reach : Math.abs(x) > reach || y < 0;
      if (outside) break;
    }
    hit(x, y, z);
    // Answer at once, and leave the wave room before the next automatic hit.
    weights[1] = 1;
    nextHit = time + 2.5;
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    // Beside the copy on wide screens, above it on narrow ones.
    const wide = canvas.clientWidth > 960;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at.size, width, height);
    center.x = width * (wide ? 0.72 : 0.5);
    center.y = height * (wide ? 0.47 : 0.6);
    gl.uniform2f(at.center, center.x, center.y);
    gl.uniform1f(at.focal, height * arcade.focal);
    gl.uniform1f(at.ratio, ratio);
    gl.uniform2f(at.fade, wide ? 0.36 : -1, wide ? 0.6 : -0.5);
    gl.uniform1f(at.floor, wide ? 0.2 : 0);
  };

  const draw = (delta: number) => {
    time += delta;
    travel = (travel + delta * 0.5) % arcadeLength;
    scan = (scan + delta * 8) % (arcadeLength * 1.05);
    if (target === "test" && time > nextHit) {
      strike();
      nextHit = time + 1.5;
    }
    for (let i = 0; i < 3; i += 1) {
      if (hits[i * 4 + 3] >= 0) {
        hits[i * 4 + 2] -= delta * 0.5;
        hits[i * 4 + 3] += delta;
      }
      const goal = !still && scenes[i] === target ? 1 : 0;
      weights[i] += (goal - weights[i]) * Math.min(1, delta * 2.2);
    }
    look.x += (look.toX - look.x) * Math.min(1, delta * 2.5);
    look.y += (look.toY - look.y) * Math.min(1, delta * 2.5);

    // Drop points on slow devices; the sample stays even.
    if (delta > 0) {
      slowness = slowness * 0.95 + delta * 0.05;
      if (time > 1.5 && slowness > 0.03 && visible > 12000) {
        visible = Math.round(visible * 0.8);
        slowness = 0.016;
      }
    }

    gl.uniform1f(at.time, time);
    gl.uniform1f(at.travel, travel);
    gl.uniform1f(at.scan, scan);
    gl.uniform2f(at.look, look.x, look.y);
    gl.uniform3f(at.scene, weights[0], weights[1], weights[2]);
    gl.uniform4fv(at.hits, hits);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, visible);
  };

  resize();
  return {
    show(scene) {
      if (scene === target) return;
      target = scene;
      if (scene === "scan") scan = 0;
      if (scene === "test") nextHit = time;
    },
    draw,
    resize,
    look(x, y) {
      look.toX = x;
      look.toY = y;
    },
    strikeAt,
  };
}
