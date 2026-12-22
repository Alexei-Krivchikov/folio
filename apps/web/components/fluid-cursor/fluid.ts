import { Color, Mesh, Program, Renderer, RenderTarget, Triangle } from "ogl";

const vertex = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const silk = { radius: 0.067, force: 0.31, curl: 19, decay: 3.25, light: 0.87 };
const SIMULATION_SIZES = { full: 156, reduced: 104 } as const;
const SMOKE_SCALE = 5;
const PRESSURE_ITERATIONS = 14;
export const DISSIPATION_MS = (7 / silk.decay) * 1000;

export type Point = [number, number];
export type FluidQuality = keyof typeof SIMULATION_SIZES;

type FluidStep = {
  from: Point;
  to: Point;
  dt: number;
  phase: number;
  emissionScale: number;
  dyeScale: number;
  persistence: number;
};

const header = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 frag;
uniform sampler2D field, velocity, aux;
uniform vec2 px, startPoint, endPoint;
uniform float dt, radius, force, spin, decay, light, phase, emissionScale, dyeScale;
uniform vec3 gold, orange, red, background;
#define V(p) texture(field,p)
void main(){
 vec2 uv=vUv, x=vec2(px.x,0.), y=vec2(0.,px.y);
 vec4 l=V(uv-x), r=V(uv+x), t=V(uv+y), b=V(uv-y);
 vec2 delta=(endPoint-startPoint)/px;
 vec2 q=(uv-startPoint)/px;
 float h=clamp(dot(q,delta)/max(dot(delta,delta),0.0001),0.,1.);
 vec2 d=(q-h*delta)*px.y;
 float travel=length(delta)/emissionScale;
 float ink=exp(-dot(d,d)/(radius*radius))*min(1.,travel*0.4)*emissionScale;
 vec2 back=uv-dt*texture(velocity,uv).xy*px;
`;

export function mountFluid(canvas: HTMLCanvasElement, host: HTMLElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: false });
  if (!context?.getExtension("EXT_color_buffer_float")) {
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    throw new Error("Cannot initialize Fluid Cursor WebGL2");
  }
  try {
    return createFluid(canvas, host);
  } catch (error) {
    context.getExtension("WEBGL_lose_context")?.loseContext();
    throw error;
  }
}

function createFluid(canvas: HTMLCanvasElement, host: HTMLElement) {
  const renderer = new Renderer({ canvas, webgl: 2, alpha: true, autoClear: false, dpr: 1 });
  const gl = renderer.gl;
  if (!(gl instanceof WebGL2RenderingContext)) throw new Error("Cannot initialize Fluid Cursor WebGL2");

  const geometry = new Triangle(gl);
  const color = (key: string) => new Color(getComputedStyle(document.documentElement).getPropertyValue(key).trim());
  const target = () =>
    new RenderTarget(gl, {
      width: 2,
      height: 2,
      depth: false,
      type: gl.HALF_FLOAT,
      internalFormat: gl.RGBA16F,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });
  function createPair() {
    return {
      read: target(),
      write: target(),
      swap() {
        [this.read, this.write] = [this.write, this.read];
      },
    };
  }
  const flow = createPair(),
    smoke = createPair(),
    pressure = createPair(),
    aux = target();
  const u = {
    field: { value: flow.read.texture },
    velocity: { value: flow.read.texture },
    aux: { value: aux.texture },
    px: { value: [0, 0] },
    startPoint: { value: [0, 0] },
    endPoint: { value: [0, 0] },
    dt: { value: 0 },
    emissionScale: { value: 1 },
    dyeScale: { value: 1 },
    phase: { value: 0 },
    radius: { value: 0 },
    force: { value: 0 },
    spin: { value: 0 },
    decay: { value: 0 },
    light: { value: 0 },
    background: { value: color("--background") },
    gold: { value: color("--accent-from") },
    orange: { value: color("--accent") },
    red: { value: color("--accent-to") },
  };
  function createPass(body: string) {
    const program = new Program(gl, {
      vertex,
      fragment: `${header + body}}`,
      uniforms: u,
      depthTest: false,
      depthWrite: false,
    });
    if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
      throw new Error("Cannot link Fluid Cursor shader");
    }
    const scene = new Mesh(gl, { geometry, program });
    return (source: RenderTarget, destination?: RenderTarget) => {
      u.field.value = source.texture;
      u.velocity.value = flow.read.texture;
      renderer.render({ scene, target: destination });
    };
  }
  const advect = createPass(`
 vec2 v=V(back).xy*exp(-2.2*dt);
 v+=2.3*force*ink*delta/max(dt,0.012);
 frag=vec4(clamp(v,vec2(-420.),vec2(420.)),0.,1.);`);
  const curl = createPass("frag=vec4(0.5*(r.y-l.y-t.x+b.x),0.,0.,1.);");
  const swirl = createPass(`
 vec2 n=0.5*vec2(abs(t.x)-abs(b.x),abs(l.x)-abs(r.x));
 vec2 v=texture(velocity,uv).xy+dt*spin*n/(length(n)+0.001)*V(uv).x;
 frag=vec4(clamp(v,vec2(-450.),vec2(450.)),0.,1.);`);
  const divergence = createPass(`
 if(uv.x<px.x) l.x=-V(uv).x;
 if(uv.x>1.-px.x) r.x=-V(uv).x;
 if(uv.y<px.y) b.y=-V(uv).y;
 if(uv.y>1.-px.y) t.y=-V(uv).y;
 frag=vec4(0.5*(r.x-l.x+t.y-b.y),0.,0.,1.);`);
  const solve = createPass("frag=vec4((l.x+r.x+b.x+t.x-texture(aux,uv).x)*0.25,0.,0.,1.);");
  const project = createPass("frag=vec4(texture(velocity,uv).xy-vec2(r.x-l.x,t.x-b.x)*0.5,0.,1.);");
  const dye = createPass(`
 vec3 prev=V(back).rgb*exp(-decay*dt);
 float hue=0.5+0.5*sin(phase*6.+d.x*36.+d.y*20.);
 vec3 tint=mix(mix(red,orange,min(1.,hue*2.)),gold,max(0.,hue*2.-1.));
 vec3 dye=prev+ink*dyeScale*tint*min(0.68,0.19*travel+dt*4./emissionScale);
 frag=vec4(dye/max(1.,dye.r/1.85),1.);`);
  const display = createPass(`
 vec3 c=V(uv).rgb;
 vec2 slope=vec2(r.x-l.x,t.x-b.x);
 vec3 normal=normalize(vec3(slope,0.065));
 float sheen=pow(max(0.,dot(normal,normalize(vec3(0.48,-0.65,0.6)))),5.);
 vec3 rgb=(1.-exp(-c*0.92))*(0.62+0.38*normal.z)+gold*sheen*min(0.48,c.x*1.4);
 frag=vec4(background+rgb*light,1.);`);
  const simulationTargets = [flow.read, flow.write, pressure.read, pressure.write, aux];
  const smokeTargets = [smoke.read, smoke.write];
  const targets = [...simulationTargets, ...smokeTargets];

  function reset() {
    for (const buffer of targets) {
      renderer.bindFramebuffer(buffer);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    renderer.bindFramebuffer();
    gl.clear(gl.COLOR_BUFFER_BIT);
  }
  let quality: FluidQuality = "full";
  function hostSize(): [number, number] {
    return [Math.max(1, host.clientWidth), Math.max(1, host.clientHeight)];
  }
  function resize(w: number, h: number) {
    renderer.setSize(w, h);
    const simulationSize = SIMULATION_SIZES[quality];
    const ny = Math.max(1, Math.round((simulationSize * h) / Math.max(w, h)));
    const nx = Math.max(1, Math.round((simulationSize * w) / Math.max(w, h)));
    u.px.value = [1 / nx, 1 / ny];
    for (const buffer of simulationTargets) buffer.setSize(nx, ny);
    for (const buffer of smokeTargets) buffer.setSize(nx * SMOKE_SCALE, ny * SMOKE_SCALE);
    for (const buffer of targets) {
      renderer.bindFramebuffer(buffer);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error("Cannot allocate Fluid Cursor framebuffer");
      }
    }
    reset();
  }
  let [width, height] = hostSize();
  resize(width, height);
  return {
    reset,
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
    setQuality(next: FluidQuality) {
      if (next === quality) return;
      quality = next;
      [width, height] = hostSize();
      resize(width, height);
    },
    step({ from, to, dt, phase, emissionScale, dyeScale, persistence }: FluidStep) {
      const [w, h] = hostSize();
      const resized = w !== width || h !== height;
      if (resized) {
        resize(w, h);
        width = w;
        height = h;
      }
      const start = resized ? to : from;
      u.emissionScale.value = emissionScale;
      u.dyeScale.value = dyeScale;
      u.dt.value = dt;
      u.phase.value = phase;
      u.startPoint.value = start;
      u.endPoint.value = to;
      u.radius.value = silk.radius * Math.min(1, width / height);
      u.force.value = silk.force;
      u.spin.value = silk.curl;
      u.decay.value = silk.decay / persistence;
      u.light.value = silk.light;
      advect(flow.read, flow.write);
      flow.swap();
      curl(flow.read, aux);
      swirl(aux, flow.write);
      flow.swap();
      divergence(flow.read, aux);
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        solve(pressure.read, pressure.write);
        pressure.swap();
      }
      project(pressure.read, flow.write);
      flow.swap();
      dye(smoke.read, smoke.write);
      smoke.swap();
      display(smoke.read);
    },
  };
}
