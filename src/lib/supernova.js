// Motor visual da Supernova: um shader WebGL de ecrã inteiro.
// O estado (`supernova`) é partilhado com as cenas de scroll (scenes.js), que o vão alterando;
// o canvas lê-o a cada frame. Sem WebGL, o CSS mostra um gradiente estático (classe .no-webgl).

export const supernova = {
  cx: 0.82, // centro x (0–1, esquerda → direita)
  cy: 0.86, // centro y (0–1, cima → baixo)
  r: 0.16, // raio relativo ao maior lado do ecrã
  flash: 0, // clarão branco (0–1)
  dim: 1, // brilho geral (0–1)
};

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAGMENT = `
precision highp float;
uniform vec2 R;uniform float T;uniform vec2 C;uniform float Rad;uniform float F;uniform float D;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 fc=gl_FragCoord.xy;vec2 p=fc-C;float d=length(p)/Rad;float a=atan(p.y,p.x);
  float sw=a+1.1/(d+.35)+T*.04;vec2 q=vec2(cos(sw),sin(sw))*(d*2.+.25);
  float f=fbm(q*1.7+vec2(T*.06,-T*.04));float f2=fbm(q*3.6+f*2.2+T*.08);
  float glow=exp(-d*2.1)*(.5+.95*f2);float core=pow(max(0.,1.-d*1.7),3.);
  float rays=pow(max(0.,1.-d*.55),2.)*smoothstep(.5,.92,fbm(vec2(a*4.,d*.6-T*.07)))*.4;
  float v=clamp(glow+core*1.3+rays,0.,2.2);
  vec3 col=vec3(.02,.005,.035);
  col=mix(col,vec3(.30,.03,.30),smoothstep(.03,.28,v));
  col=mix(col,vec3(.86,.16,.24),smoothstep(.22,.6,v));
  col=mix(col,vec3(1.,.54,.14),smoothstep(.55,1.,v));
  col=mix(col,vec3(1.,.94,.8),smoothstep(1.,1.6,v));
  float hz=fbm(fc/R.y*2.2+vec2(T*.015,0.));col+=vec3(.16,.02,.18)*hz*hz*.7;
  vec2 g=floor(fc/2.);float s=h(g);col+=vec3(step(.9986,s)*(.55+.45*sin(T*1.7+s*60.)))*(1.-smoothstep(0.,.5,v));
  col*=D;col=mix(col,vec3(1.,.97,.93),F);
  vec2 uv=fc/R;col*=.72+.28*smoothstep(1.25,.25,length(uv-.5)*1.45);
  gl_FragColor=vec4(col,1.);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) || 'shader');
  }
  return shader;
}

// Liga o shader a um <canvas>. Devolve uma função de limpeza.
export function startSupernova(canvas, { reducedMotion = false } = {}) {
  const gl = canvas.getContext('webgl', { antialias: false });
  if (!gl) {
    document.documentElement.classList.add('no-webgl');
    return () => {};
  }

  let uniforms;
  try {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['R', 'T', 'C', 'Rad', 'F', 'D'].map((name) => [name, gl.getUniformLocation(program, name)]));
  } catch {
    document.documentElement.classList.add('no-webgl');
    return () => {};
  }

  // Renderiza a ~55% da resolução: o shader é pesado e o resultado é desfocado de qualquer forma.
  const resize = () => {
    // No telemóvel ainda menos resolução: poupa bateria e mantém os 60 fps.
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * (window.innerWidth < 768 ? 0.38 : 0.55);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  const start = performance.now();
  let frame = 0;
  const draw = (now) => {
    const { width: w, height: h } = canvas;
    const s = supernova;
    gl.uniform2f(uniforms.R, w, h);
    gl.uniform1f(uniforms.T, reducedMotion ? 4 : (now - start) / 1000);
    gl.uniform2f(uniforms.C, s.cx * w, (1 - s.cy) * h);
    gl.uniform1f(uniforms.Rad, s.r * Math.max(w, h));
    gl.uniform1f(uniforms.F, s.flash);
    gl.uniform1f(uniforms.D, s.dim);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
  };
}
