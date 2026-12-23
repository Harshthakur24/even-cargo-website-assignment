"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./looping-video.module.css";

type Props = { name: string; label: string };

/** Silent background clip. Starts paused for people who prefer less motion. */
export function LoopingVideo({ name, label }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.current?.play().catch(() => {
      // Autoplay was refused, for example in low power mode. The poster stays.
    });
  }, []);

  function toggle() {
    if (video.current?.paused) void video.current.play();
    else video.current?.pause();
  }

  return (
    <div className={styles.frame}>
      <video
        ref={video}
        className={styles.video}
        poster={`/video/${name}-poster.jpg`}
        width={720}
        height={404}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`/video/${name}.webm`} type="video/webm" />
        <source src={`/video/${name}.mp4`} type="video/mp4" />
      </video>
      <button type="button" className={styles.toggle} onClick={toggle}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M3 1.5 14 8 3 14.5z"} />
        </svg>
        <span className="visually-hidden">
          {playing ? "Pause video" : "Play video"}
        </span>
      </button>
    </div>
  );
}
