import { useEffect, useRef } from "preact/hooks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import playaUrl from "../../assets/playa.jpg?url";
import portraitUrl from "../../assets/portrait.jpg?url";
import flowersUrl from "../../assets/flowers.JPG?url";
import mexicoUrl from "../../assets/Mexico.jpg?url";
import worthingUrl from "../../assets/Worthing.JPG?url";
import "./style.css";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

// Two staggered columns: odd items go left, even items go right.
// speed > 1 moves faster than the scroll, < 1 slower.
const photos = [
  { src: flowersUrl, alt: "Flowers", speed: 0.9 },
  { src: portraitUrl, alt: "Portrait", speed: 1.2 },
  { src: playaUrl, alt: "Playa", speed: 1.1 },
  { src: mexicoUrl, alt: "Mexico", speed: 0.8 },
  { src: worthingUrl, alt: "Worthing", speed: 1.3 },
];

export function Home() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wrapperRef.current && contentRef.current) {
      // Must run after render, once the <img> elements exist in the DOM
      const skewSetter = gsap.quickTo(".box", "skewY", {
          duration: 0.3,
          ease: "power3",
        }),
        clamp = gsap.utils.clamp(-20, 20); // don't let the skew go beyond 20 degrees
      gsap.set(".box", { transformOrigin: "center center", force3D: true });

      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: 1,
        smoothTouch: 0.1,
        effects: true,
        onUpdate: (self) => skewSetter(clamp(self.getVelocity() / -50)),
        onStop: () => skewSetter(0),
      });

      return () => {
        smoother.kill();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }
  }, []);

  return (
    <>
      {/* Outside the smooth wrapper so it stays fixed in the middle of the screen */}
      <h1 class="title">Maria Dragan</h1>

      <div ref={wrapperRef} id="smooth-wrapper">
        <div ref={contentRef} id="smooth-content">
          <div class="gallery">
            {photos.map((photo) => (
              <img
                key={photo.alt}
                src={photo.src}
                alt={photo.alt}
                class="box"
                data-speed={`clamp(${photo.speed})`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
