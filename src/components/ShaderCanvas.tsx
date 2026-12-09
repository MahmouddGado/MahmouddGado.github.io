"use client";

import { useEffect, useRef } from "react";

// The dot field from design.pen (shaders/neural-field.glsl): a grid of dots with waves of light
// travelling through it. `side` chooses which side the field is strongest on.
const FRAGMENT = `
precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_accent;
uniform float u_cell;
uniform float u_intensity;
uniform float u_side;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec2 p=gl_FragCoord.xy;
  vec2 uv=p/u_resolution;
  vec2 id=floor(p/u_cell);
  vec2 f=fract(p/u_cell)-0.5;
  float t=u_time;
  float w=sin(id.x*0.35-t*1.1+sin(id.y*0.4+t*0.3)*1.5)*0.5+0.5;
  w*=sin(id.y*0.27+t*0.6+id.x*0.11)*0.5+0.5;
  float tw=step(0.94,hash(id))*(sin(t*2.0+hash(id+3.1)*6.283)*0.5+0.5);
  float a=clamp(w*w+tw,0.0,1.0);
  float r=mix(0.04,0.15,a);
  float d=1.0-smoothstep(r-0.04,r+0.04,length(f));
  float x=mix(uv.x,1.0-uv.x,u_side);
  float mask=smoothstep(0.3,1.0,x)*smoothstep(0.0,0.12,uv.y)*smoothstep(1.0,0.88,uv.y);
  float k=d*(0.12+0.88*a)*mask*u_intensity;
  gl_FragColor=vec4(u_accent*k,k);
}`;

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}`;

export function ShaderCanvas({
  intensity = 0.7,
  side = "right",
  className = "",
}: {
  intensity?: number;
  side?: "right" | "left";
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(program, n);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    gl.uniform3f(u("u_accent"), 200 / 255, 245 / 255, 96 / 255);
    gl.uniform1f(u("u_cell"), 28 * dpr);
    gl.uniform1f(u("u_intensity"), intensity);
    gl.uniform1f(u("u_side"), side === "left" ? 1 : 0);

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(u("u_resolution"), canvas.width, canvas.height);
    };

    const draw = (seconds: number) => {
      resize();
      gl.uniform1f(u("u_time"), seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      draw(4);
      return;
    }

    let frame = 0;
    let visible = false;
    const start = performance.now();
    const loop = (now: number) => {
      draw((now - start) / 1000);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [intensity, side]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
