"use client";

import { useEffect, useRef } from "react";

type Variant = "orbit" | "gate" | "prism";
type Palette = "signal" | "cobalt" | "coral" | "ice" | "violet";

type PaletteValues = { a: [number, number, number]; b: [number, number, number]; deep: [number, number, number] };

const PALETTES: Record<Palette, PaletteValues> = {
  signal: { a: [0.835, 1.0, 0.22], b: [0.42, 0.55, 1.0], deep: [0.018, 0.024, 0.045] },
  cobalt: { a: [0.4, 0.55, 1.0], b: [0.4, 0.9, 1.0], deep: [0.012, 0.022, 0.06] },
  coral: { a: [1.0, 0.48, 0.4], b: [0.74, 0.42, 1.0], deep: [0.04, 0.014, 0.03] },
  ice: { a: [0.74, 0.93, 1.0], b: [0.52, 0.58, 1.0], deep: [0.012, 0.024, 0.05] },
  violet: { a: [0.72, 0.55, 1.0], b: [0.36, 0.8, 1.0], deep: [0.026, 0.016, 0.06] },
};

const VARIANTS: Record<Variant, number> = { orbit: 0, gate: 1, prism: 2 };

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uDeep;
uniform float uVariant;
uniform float uTargetX;
uniform float uZoom;
uniform float uEnergy;

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float sdSphere(vec3 p, float r) { return length(p) - r; }

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdOcta(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

float map(vec3 pos) {
  float t = uTime;
  float bob = sin(t * 0.55) * 0.07;
  vec3 p = pos - vec3(0.0, 0.1 + bob, 0.0);
  float res = 1e5;

  if (uVariant < 0.5) {
    // ORBIT — polished core with two gyroscopic rings and travelling satellites
    float orb = sdSphere(p, 0.62);
    vec3 q1 = p;
    q1.yz = rot(0.92 + sin(t * 0.24) * 0.16) * q1.yz;
    q1.xz = rot(t * 0.36) * q1.xz;
    float ring1 = sdTorus(q1, vec2(1.24, 0.026));

    vec3 q2 = p;
    q2.xy = rot(1.12 + cos(t * 0.2) * 0.1) * q2.xy;
    q2.yz = rot(-t * 0.29) * q2.yz;
    float ring2 = sdTorus(q2, vec2(1.62, 0.017));

    float sat = 1e5;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float ang = t * 0.34 + fi * 2.0944;
      vec3 sp = p - vec3(cos(ang) * 1.94, sin(t * 0.7 + fi * 1.7) * 0.26, sin(ang) * 1.94);
      sat = min(sat, sdSphere(sp, 0.075 + 0.012 * fi));
    }
    res = min(min(orb, ring1), min(ring2, sat));
  } else if (uVariant < 1.5) {
    // GATE — twin monoliths framing a luminous core
    float orb = sdSphere(p, 0.56);
    vec3 q = p;
    q.xz = rot(sin(t * 0.25) * 0.14) * q.xz;
    float left = sdRoundBox(q - vec3(-1.26, 0.02, 0.0), vec3(0.2, 1.28, 0.34), 0.17);
    float right = sdRoundBox(q - vec3(1.26, 0.02, 0.0), vec3(0.2, 1.28, 0.34), 0.17);
    float top = sdRoundBox(q - vec3(0.0, 1.26, 0.0), vec3(1.46, 0.19, 0.34), 0.17);
    vec3 qr = p;
    qr.xz = rot(t * 0.24) * qr.xz;
    qr.xy = rot(0.25) * qr.xy;
    float ring = sdTorus(qr, vec2(1.92, 0.02));
    res = min(min(orb, ring), min(min(left, right), top));
  } else {
    // PRISM — faceted crystal turning inside orbital rings
    vec3 q = p;
    q.xz = rot(t * 0.28) * q.xz;
    q.xy = rot(0.62 + sin(t * 0.2) * 0.12) * q.xy;
    float oct = sdOcta(q, 1.16) - 0.05;
    vec3 q1 = p;
    q1.yz = rot(0.55) * q1.yz;
    q1.xz = rot(-t * 0.3) * q1.xz;
    float ring1 = sdTorus(q1, vec2(1.5, 0.026));
    vec3 q2 = p;
    q2.xy = rot(1.2) * q2.xy;
    q2.yz = rot(t * 0.24) * q2.yz;
    float ring2 = sdTorus(q2, vec2(1.92, 0.016));
    float sat = sdSphere(p - vec3(cos(t * 0.5) * 2.2, 0.35 + sin(t * 0.8) * 0.2, sin(t * 0.5) * 2.2), 0.07);
    res = min(min(oct, ring1), min(ring2, sat));
  }
  return res;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0016, 0.0);
  return normalize(vec3(
    map(p + e.xyy) - map(p - e.xyy),
    map(p + e.yxy) - map(p - e.yxy),
    map(p + e.yyx) - map(p - e.yyx)
  ));
}

vec3 background(vec2 uv) {
  float horizon = smoothstep(-0.85, 0.9, uv.y);
  vec3 col = mix(uDeep * 0.8, uDeep * 2.2 + uB * 0.11, horizon);

  // halo behind the sculpture
  vec2 gc = vec2(-uTargetX * 0.25, 0.06);
  vec2 gv = uv - gc;
  float halo = exp(-dot(gv, gv) * 4.4);
  col += mix(uB, uA, 0.32) * halo * 0.2 * uEnergy;

  // soft floor haze
  col += uB * 0.075 * exp(-abs(uv.y + 0.26) * 7.0) * uEnergy;

  // sparse drifting dust
  vec2 sp = uv * vec2(1.0, 1.0) * uRes.y / 46.0;
  vec2 cell = floor(sp + vec2(uTime * 0.05, uTime * 0.025));
  float n = hash21(cell);
  vec2 local = fract(sp + vec2(uTime * 0.05, uTime * 0.025)) - 0.5;
  float dust = smoothstep(0.06, 0.0, length(local)) * step(0.93, n);
  col += mix(uB, vec3(1.0), 0.55) * dust * (0.35 + 0.35 * sin(uTime * 1.4 + n * 30.0));

  // subtle scan curvature / vignette
  col *= 1.0 - 0.24 * dot(uv, uv);
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime;

  float camR = 5.05 - clamp(uZoom, 0.0, 1.0) * 1.05;
  float az = sin(t * 0.13) * 0.075 + uMouse.x * 0.11;
  vec3 target = vec3(uTargetX, 0.0, 0.0);
  vec3 ro = vec3(camR * sin(az), 0.28 - uMouse.y * 0.16, camR * cos(az));
  vec3 fw = normalize(target - ro);
  vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(rt, fw);
  vec3 rd = normalize(uv.x * rt + uv.y * up + 1.3 * fw);

  vec3 bg = background(uv);

  // march sculpture
  float tt = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 96; i++) {
    vec3 p = ro + rd * tt;
    float d = map(p);
    if (d < 0.0014) { hit = 1.0; break; }
    tt += d * 0.88;
    if (tt > 18.0) break;
  }

  // floor plane
  float floorY = -1.16;
  float tF = rd.y < -0.0001 ? (floorY - ro.y) / rd.y : 1e5;

  if (hit > 0.5 && tt < tF) {
    vec3 p = ro + rd * tt;
    vec3 n = calcNormal(p);
    vec3 r = reflect(rd, n);
    float fres = pow(1.0 - max(dot(-rd, n), 0.0), 3.0);
    float diff = max(dot(n, normalize(vec3(-0.5, 0.82, 0.55))), 0.0);
    float spec = pow(max(dot(r, normalize(vec3(-0.42, 0.74, 0.52))), 0.0), 58.0);

    // iridescent chrome body
    float blend = 0.5 + 0.5 * n.y;
    vec3 body = mix(uB * 0.62, uA * 0.7, blend);
    body = mix(body, vec3(0.92, 0.95, 1.0), 0.2 + 0.2 * n.x);

    // reflected environment
    vec3 env = mix(uDeep * 2.4, uB * 0.6, smoothstep(-0.65, 0.8, r.y));
    env += uA * 0.95 * pow(max(dot(r, normalize(vec3(-0.35, 0.55, 0.62))), 0.0), 9.0);
    env += uB * 0.5 * pow(max(dot(r, normalize(vec3(0.7, 0.2, -0.4))), 0.0), 7.0);

    vec3 col = body * (0.1 + 0.44 * diff);
    col += env * (0.28 + 0.6 * fres);
    col += vec3(1.0, 1.0, 0.98) * spec * 1.15;
    col += uA * fres * 0.28 * uEnergy;
    col *= 0.86 + 0.3 * uEnergy;

    // depth haze into floor
    float haze = 1.0 - exp(-tt * 0.055);
    col = mix(col, uDeep * 1.6, haze * 0.5);
    fragColor = vec4(col, 1.0);
    return;
  }

  if (tF > 0.0 && tF < 60.0) {
    vec3 fp = ro + rd * tF;
    vec2 gp = fp.xz * 0.58;

    // anti-aliased perspective grid
    vec2 g1 = abs(fract(gp) - 0.5) / max(fwidth(gp), vec2(0.0001));
    float minor = 1.0 - min(min(g1.x, g1.y), 1.0);
    vec2 gp2 = gp * 0.25;
    vec2 g2 = abs(fract(gp2) - 0.5) / max(fwidth(gp2), vec2(0.0001));
    float major = 1.0 - min(min(g2.x, g2.y), 1.0);

    float dist = length(fp.xz);
    float fade = exp(-dist * 0.115);
    float farFade = exp(-tF * 0.052);

    vec3 col = uDeep * (0.52 + 0.4 * farFade);
    col += uB * minor * 0.26 * fade;
    col += mix(uB, uA, 0.6) * major * 0.36 * fade;

    // reflected glow from the sculpture
    float refl = exp(-dist * 0.62);
    col += mix(uB, uA, 0.55) * refl * 0.28 * uEnergy;

    // horizon line
    col += uB * 0.25 * exp(-abs(fp.z + 2.0) * 0.5) * exp(-abs(fp.x) * 0.12);

    col = mix(bg, col, clamp(farFade * 1.2, 0.0, 1.0));
    // slight ripple for a liquid-studio-floor feeling
    col += (hash21(gl_FragCoord.xy + fract(t) * 13.0) - 0.5) * 0.018;
    fragColor = vec4(col, 1.0);
    return;
  }

  bg += (hash21(gl_FragCoord.xy + fract(t) * 17.0) - 0.5) * 0.018;
  fragColor = vec4(bg, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function SignalScene({
  variant = "orbit",
  palette = "signal",
  className = "",
  targetX = -0.95,
  zoom = 0.38,
  energy = 1,
  interactive = true,
}: {
  variant?: Variant;
  palette?: Palette;
  className?: string;
  targetX?: number;
  zoom?: number;
  energy?: number;
  interactive?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.style.display = "none";
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(program);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const u = {
      res: gl.getUniformLocation(program, "uRes"),
      time: gl.getUniformLocation(program, "uTime"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      a: gl.getUniformLocation(program, "uA"),
      b: gl.getUniformLocation(program, "uB"),
      deep: gl.getUniformLocation(program, "uDeep"),
      variant: gl.getUniformLocation(program, "uVariant"),
      targetX: gl.getUniformLocation(program, "uTargetX"),
      zoom: gl.getUniformLocation(program, "uZoom"),
      energy: gl.getUniformLocation(program, "uEnergy"),
    };

    const pal = PALETTES[palette] ?? PALETTES.signal;
    gl.uniform3fv(u.a, pal.a);
    gl.uniform3fv(u.b, pal.b);
    gl.uniform3fv(u.deep, pal.deep);
    gl.uniform1f(u.variant, VARIANTS[variant] ?? 0);
    gl.uniform1f(u.zoom, zoom);
    gl.uniform1f(u.energy, energy);

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = reduceQuery.matches;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const w = Math.max(1, Math.min(1920, Math.round(rect.width * dpr)));
      const h = Math.max(1, Math.round((w * rect.height) / Math.max(rect.width, 1)));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(u.res, canvas.width, canvas.height);
      // Keep the sculpture in frame on portrait and narrow viewports.
      const aspect = rect.width / Math.max(rect.height, 1);
      const shift = aspect < 0.85 ? 0.32 : Math.min(1.12, 0.55 + (aspect - 0.85) * 0.98);
      gl.uniform1f(u.targetX, targetX * shift);
    };

    const draw = () => {
      const t = reduce ? 0.8 : elapsed;
      gl.uniform1f(u.time, t);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      draw();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce || !visible) {
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onPointer = (event: PointerEvent) => {
      if (!interactive || reduce) return;
      mouse.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onMotionChange = () => {
      reduce = reduceQuery.matches;
      start();
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || !visible) draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { rootMargin: "120px" },
    );
    io.observe(canvas);

    resize();
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduceQuery.addEventListener("change", onMotionChange);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      reduceQuery.removeEventListener("change", onMotionChange);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant, palette, targetX, zoom, energy, interactive]);

  return (
    <div aria-hidden="true" className={`scene-fallback pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
