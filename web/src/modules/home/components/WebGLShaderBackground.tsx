'use client';

import React, { useEffect, useRef } from 'react';

// Bảng màu 7 tầng Uniforms HSL dành riêng cho Wood Sanctuary
const WOOD_PALETTE = {
  color1: { h: 18, s: 55, l: 8, a: 100 },   // Nâu gỗ trắc sẫm
  color2: { h: 36, s: 80, l: 42, a: 90 },   // Vàng hổ phách rực
  color3: { h: 25, s: 65, l: 12, a: 100 },  // Nâu trầm hương
  color4: { h: 0, s: 0, l: 4, a: 100 },     // Đen mun sâu thẳm
  color5: { h: 28, s: 45, l: 22, a: 75 },   // Khói trầm ấm áp
  color6: { h: 42, s: 85, l: 52, a: 70 },   // Ánh kim vàng đồng
  color7: { h: 16, s: 50, l: 14, a: 100 },  // Nâu gụ cổ điển
};

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h = h / 360;
  s = s / 100;
  l = l / 100;
  if (s === 0) return [l, l, l];
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3), hue2rgb(p, q, h), hue2rgb(p, q, h - 1 / 3)];
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  void main() {
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec3 iResolution;
  uniform float iTime;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform vec3 color3;
  uniform vec3 color4;
  uniform vec3 color5;
  uniform vec3 color6;
  uniform vec3 color7;
  uniform float alpha1;
  uniform float alpha2;
  uniform float alpha3;
  uniform float alpha4;
  uniform float alpha5;
  uniform float alpha6;
  uniform float alpha7;

  vec2 hash(vec2 p) {
    p = vec2(dot(p, vec2(2127.1, 81.17)), dot(p, vec2(1269.5, 283.37)));
    return fract(sin(p) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float n = mix(
      mix(dot(hash(i + vec2(0.0, 0.0)) * 2.0 - 1.0, f - vec2(0.0, 0.0)),
          dot(hash(i + vec2(1.0, 0.0)) * 2.0 - 1.0, f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash(i + vec2(0.0, 1.0)) * 2.0 - 1.0, f - vec2(0.0, 1.0)),
          dot(hash(i + vec2(1.0, 1.0)) * 2.0 - 1.0, f - vec2(1.0, 1.0)), u.x),
      u.y
    );
    return 0.5 + 0.5 * n;
  }

  float filmGrainNoise(vec2 uv) {
    return length(hash(uv));
  }

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / iResolution.xy;
    float aspectRatio = iResolution.x / iResolution.y;
    vec2 tuv = uv - 0.5;

    float degree = noise(vec2(iTime * 0.04, tuv.x * tuv.y));
    tuv.y *= 1.0 / aspectRatio;

    float angle = radians((degree - 0.5) * 720.0 + 180.0);
    tuv *= rot(angle);
    tuv.y *= aspectRatio;

    float frequency = 4.5;
    float amplitude = 32.0;
    float speed = iTime * 1.6;

    tuv.x += sin(tuv.y * frequency + speed) / amplitude;
    tuv.y += sin(tuv.x * frequency * 1.5 + speed) / (amplitude * 0.5);

    vec3 c1 = color1 * alpha1;
    vec3 c2 = color2 * alpha2;
    vec3 c3 = color3 * alpha3;
    vec3 c4 = color4 * alpha4;
    vec3 c5 = color5 * alpha5;
    vec3 c6 = color6 * alpha6;
    vec3 c7 = color7 * alpha7;

    float cycle = sin(iTime * 0.4);
    float t = (sign(cycle) * pow(abs(cycle), 0.6) + 1.0) / 2.0;

    float mixAlpha1 = mix(alpha1, alpha4, t);
    float mixAlpha2 = mix(alpha5, alpha4, t);
    float mixAlpha3 = mix(alpha2, alpha7, t);
    float mixAlpha4 = mix(alpha3, alpha6, t);

    vec3 mixColor1 = mix(c1, c4, t);
    vec3 mixColor2 = mix(c5, c4, t);
    vec3 mixColor3 = mix(c2, c7, t);
    vec3 mixColor4 = mix(c3, c6, t);

    float layer1Blend = smoothstep(-0.3, 0.2, (tuv * rot(-0.087266)).x);
    float layer1Alpha = mix(mixAlpha3, mixAlpha2, layer1Blend);
    vec3 layer1 = mix(mixColor3, mixColor2, layer1Blend);

    float layer2Blend = smoothstep(-0.3, 0.2, (tuv * rot(-0.087266)).x);
    float layer2Alpha = mix(mixAlpha4, mixAlpha1, layer2Blend);
    vec3 layer2 = mix(mixColor4, mixColor1, layer2Blend);

    float finalBlend = smoothstep(0.5, -0.3, tuv.y);
    float finalAlpha = mix(layer1Alpha, layer2Alpha, finalBlend);
    vec3 color = mix(layer1, layer2, finalBlend);

    color *= finalAlpha;
    color -= filmGrainNoise(uv) * 0.08 * finalAlpha;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function WebGLShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return;

    function createShader(type: number, source: string) {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    const aPos = gl.getAttribLocation(program, 'aPosition');
    const uRes = gl.getUniformLocation(program, 'iResolution');
    const uTime = gl.getUniformLocation(program, 'iTime');

    const uC1 = gl.getUniformLocation(program, 'color1');
    const uC2 = gl.getUniformLocation(program, 'color2');
    const uC3 = gl.getUniformLocation(program, 'color3');
    const uC4 = gl.getUniformLocation(program, 'color4');
    const uC5 = gl.getUniformLocation(program, 'color5');
    const uC6 = gl.getUniformLocation(program, 'color6');
    const uC7 = gl.getUniformLocation(program, 'color7');

    const uA1 = gl.getUniformLocation(program, 'alpha1');
    const uA2 = gl.getUniformLocation(program, 'alpha2');
    const uA3 = gl.getUniformLocation(program, 'alpha3');
    const uA4 = gl.getUniformLocation(program, 'alpha4');
    const uA5 = gl.getUniformLocation(program, 'alpha5');
    const uA6 = gl.getUniformLocation(program, 'alpha6');
    const uA7 = gl.getUniformLocation(program, 'alpha7');

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      gl!.viewport(0, 0, canvas.width, canvas.height);
    }

    window.addEventListener('resize', resize);
    resize();

    const startTime = Date.now();
    let animationId: number;

    const rgb1 = hslToRgb(WOOD_PALETTE.color1.h, WOOD_PALETTE.color1.s, WOOD_PALETTE.color1.l);
    const rgb2 = hslToRgb(WOOD_PALETTE.color2.h, WOOD_PALETTE.color2.s, WOOD_PALETTE.color2.l);
    const rgb3 = hslToRgb(WOOD_PALETTE.color3.h, WOOD_PALETTE.color3.s, WOOD_PALETTE.color3.l);
    const rgb4 = hslToRgb(WOOD_PALETTE.color4.h, WOOD_PALETTE.color4.s, WOOD_PALETTE.color4.l);
    const rgb5 = hslToRgb(WOOD_PALETTE.color5.h, WOOD_PALETTE.color5.s, WOOD_PALETTE.color5.l);
    const rgb6 = hslToRgb(WOOD_PALETTE.color6.h, WOOD_PALETTE.color6.s, WOOD_PALETTE.color6.l);
    const rgb7 = hslToRgb(WOOD_PALETTE.color7.h, WOOD_PALETTE.color7.s, WOOD_PALETTE.color7.l);

    function render() {
      if (!canvas || !gl) return;
      gl.useProgram(program);
      gl.enableVertexAttribArray(aPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.uniform3f(uRes, canvas.width, canvas.height, 1.0);
      const elapsed = (Date.now() - startTime) / 1000.0;
      gl.uniform1f(uTime, elapsed);

      gl.uniform3f(uC1, rgb1[0], rgb1[1], rgb1[2]);
      gl.uniform3f(uC2, rgb2[0], rgb2[1], rgb2[2]);
      gl.uniform3f(uC3, rgb3[0], rgb3[1], rgb3[2]);
      gl.uniform3f(uC4, rgb4[0], rgb4[1], rgb4[2]);
      gl.uniform3f(uC5, rgb5[0], rgb5[1], rgb5[2]);
      gl.uniform3f(uC6, rgb6[0], rgb6[1], rgb6[2]);
      gl.uniform3f(uC7, rgb7[0], rgb7[1], rgb7[2]);

      gl.uniform1f(uA1, WOOD_PALETTE.color1.a / 100);
      gl.uniform1f(uA2, WOOD_PALETTE.color2.a / 100);
      gl.uniform1f(uA3, WOOD_PALETTE.color3.a / 100);
      gl.uniform1f(uA4, WOOD_PALETTE.color4.a / 100);
      gl.uniform1f(uA5, WOOD_PALETTE.color5.a / 100);
      gl.uniform1f(uA6, WOOD_PALETTE.color6.a / 100);
      gl.uniform1f(uA7, WOOD_PALETTE.color7.a / 100);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (gl && buffer && program) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
    };
  }, []);

  return (
    <div id="artisan-webgl-bg" className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ transition: 'opacity 0.4s ease' }}>
      <canvas
        ref={canvasRef}
        id="glCanvas"
        className="w-full h-full block opacity-95 transition-opacity duration-1000"
      />
    </div>
  );
}
