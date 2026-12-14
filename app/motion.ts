import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export function useMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, anchors: true });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      let active = true;
      let split: SplitText | undefined;
      document.fonts.ready.then(() => {
        if (!active) return;
        split = SplitText.create("h1", {
          type: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              y: 14,
              duration: 0.65,
              ease: "power3.out",
            }),
        });
        ScrollTrigger.refresh();
      });
      const img = document.querySelector<HTMLImageElement>(".hero img")!;
      let release: (() => void) | undefined;
      let idle: number | undefined;
      img
        .decode()
        .then(() => {
          if (!active || !window.requestIdleCallback) return;
          idle = requestIdleCallback(async () => {
            const { stage } = await import("./stage");
            if (active) release = stage(img);
          });
        })
        .catch(() => {}); // The static image remains available.
      return () => {
        active = false;
        if (idle !== undefined) cancelIdleCallback(idle);
        release?.();
        split?.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
}
