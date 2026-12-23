"use client";

import { useRef } from "react";
import styles from "./roadside.module.css";

type Props = { label: string; children: React.ReactNode };

/** A row of stones along a road, scrolled sideways by touch, keys or buttons. */
export function Roadside({ label, children }: Props) {
  const road = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const list = road.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({
      left: direction * list.clientWidth * 0.7,
      behavior: calm ? "auto" : "smooth",
    });
  }

  return (
    <div role="group" aria-label={label}>
      <div className={`wrap ${styles.controls}`}>
        <button type="button" onClick={() => move(-1)}>
          <Arrow />
          <span className="visually-hidden">Scroll back</span>
        </button>
        <button type="button" onClick={() => move(1)}>
          <Arrow />
          <span className="visually-hidden">Scroll forward</span>
        </button>
      </div>
      <ul ref={road} className={styles.road} tabIndex={0} aria-label={label}>
        {children}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
