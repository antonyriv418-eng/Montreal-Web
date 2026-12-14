import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Mirror object-fit: cover while gently refracting the metal as the cover scrolls away.
export function stage(img: HTMLImageElement) {
  const host = img.parentElement!;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2");
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  const texture = new THREE.Texture(img);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  const uniforms = {
    photo: { value: texture },
    fit: { value: new THREE.Vector2() },
    uProgress: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
 varying vec2 coords;
 void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,
    fragmentShader: `
 uniform sampler2D photo;
 uniform vec2 fit;
 uniform float uProgress;
 varying vec2 coords;
 void main(){
 float p=smoothstep(0.,1.,uProgress);
 vec2 uv=(coords-.5)*fit*(1.-.08*p)+.5;
 uv.x+=.023*p*sin(uv.y*8.+p*3.);
 gl_FragColor=texture2D(photo,uv);
 #include <colorspace_fragment>
 }`,
  });
  const geometry = new THREE.PlaneGeometry(2, 2);
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(geometry, material));
  const camera = new THREE.Camera();
  const draw = () => {
    if (!document.hidden) renderer.render(scene, camera);
  };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = img;
    const ratio = w / h / (img.naturalWidth / img.naturalHeight);
    uniforms.fit.value.set(Math.min(1, ratio), Math.min(1, 1 / ratio));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(w, h, false);
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(img);
  const trigger = ScrollTrigger.create({
    trigger: host,
    start: "top top",
    end: "bottom top",
    onUpdate: (self) => {
      uniforms.uProgress.value = self.progress;
      draw();
    },
  });
  resize();
  canvas.setAttribute("aria-hidden", "true");
  canvas.addEventListener("webglcontextlost", () => canvas.remove());
  host.append(canvas);
  return () => {
    trigger.kill();
    observer.disconnect();
    geometry.dispose();
    material.dispose();
    texture.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
