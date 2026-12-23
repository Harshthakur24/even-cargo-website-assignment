"use client";

import { useEffect, useRef } from "react";
import { Scooter } from "./scooter";
import styles from "./road-with-rider.module.css";

const WIDTH = 1000;
const HEIGHT = 100;
const ROAD = "M0 0H870C1008 0 1008 100 870 100H0";

/** The road between the steps, with a rider who moves along it as you scroll. */
export function RoadWithRider() {
  const frame = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const rider = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const [box, path, scooter] = [frame.current!, road.current!, rider.current!];
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const length = path.getTotalLength();
    let queued = 0;

    function place() {
      queued = 0;
      const { top, width, height } = box.getBoundingClientRect();
      const travelled = (innerHeight * 0.72 - top) / (height + innerHeight * 0.3);
      const progress = calm.matches ? 0.04 : Math.min(0.97, Math.max(0.04, travelled));

      const { x, y } = path.getPointAtLength(progress * length);
      const homeward = progress > 0.5;
      scooter.style.transform = `translate(${(x / WIDTH) * width}px, ${(y / HEIGHT) * height}px) scaleX(${homeward ? -1 : 1})`;
    }

    function queue() {
      queued ||= requestAnimationFrame(place);
    }

    place();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div ref={frame} className={styles.frame} aria-hidden="true">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
        <path ref={road} className={styles.tarmac} d={ROAD} />
        <path className={styles.line} d={ROAD} />
      </svg>
      <div ref={rider} className={styles.rider}>
        <Scooter />
      </div>
    </div>
  );
}
