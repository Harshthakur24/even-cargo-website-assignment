"use client";

import { useState } from "react";
import styles from "./city-map.module.css";

type Pin = { slug: string; name: string; state: string; x: number; y: number };

type Props = {
  viewBox: string;
  outline: React.ReactNode;
  pins: Pin[];
  children: React.ReactNode;
};

export function CityMap({ viewBox, outline, pins, children }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const selected = pins.find((pin) => pin.slug === active);
  // Drawn last so the selected pin is never underneath its neighbours.
  const ordered = selected
    ? [...pins.filter((pin) => pin !== selected), selected]
    : pins;

  return (
    <div className={styles.layout}>
      <div>
        {children}
        <ul className={styles.list} onMouseLeave={() => setActive(null)}>
          {pins.map(({ slug, name, state }) => (
            <li key={slug}>
              <button
                type="button"
                aria-pressed={active === slug}
                onMouseEnter={() => setActive(slug)}
                onFocus={() => setActive(slug)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(slug)}
              >
                {name}
                {name !== state && <span> {state}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <svg
        className={styles.map}
        viewBox={viewBox}
        role="img"
        aria-label={`Map of India marking ${pins.map((pin) => pin.name).join(", ")}`}
      >
        <g className={styles.outline}>{outline}</g>
        {ordered.map((pin) => (
          <g
            key={pin.slug}
            className={styles.pin}
            data-active={pin.slug === active}
            transform={`translate(${pin.x.toFixed(1)} ${pin.y.toFixed(1)})`}
            onMouseEnter={() => setActive(pin.slug)}
            onMouseLeave={() => setActive(null)}
          >
            <circle className={styles.target} r="11" />
            {/* The pin from the Even Cargo logo, with its tip on the city. */}
            <path d="M0 0C-1.6-5.2-6-8-6-13a6 6 0 0 1 12 0C6-8 1.6-5.2 0 0Z" />
            <circle cy="-13" r="2.5" />
          </g>
        ))}
        {selected && (
          <text className={styles.name} x={selected.x + 15} y={selected.y - 12}>
            {selected.name}
          </text>
        )}
      </svg>
    </div>
  );
}
