"use client";

import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import styles from "./RobotExplorer.module.css";

// The anchors and connector paths share the rover's 600 × 600 coordinate system.
const parts = [
  {
    name: "Distance sensor",
    detail: "The two round eyes send out sound waves and listen for an echo. A faster echo means an obstacle is closer.",
    x: 36, y: 229, line: "M36 229H82Q98 229 104 248L128 340", end: [128, 340]
  },
  {
    name: "Controller",
    detail: "The controller runs your code. It reads the distance sensor and tells the motors to stop when the rover gets too close to a wall.",
    x: 558, y: 66, line: "M558 66H493Q478 66 468 78L375 158", end: [375, 158]
  },
  {
    name: "Wheels",
    detail: "Motors turn the wheels. When the left wheel spins faster than the right, the rover turns right. Swap their speeds and it turns left.",
    x: 630, y: 514, line: "M630 514H605Q590 514 583 502L549 435", end: [549, 435]
  }
];

export function RobotExplorer() {
  const [selected, setSelected] = useState<number | null>(0);
  const id = useId();
  return (
    <section className="bg-white" aria-labelledby={id}>
      <div className={`site-width ${styles.layout}`}>
        <div className={styles.diagram}>
          <Image src="/lego-robotics.webp" width={600} height={600} alt="A yellow two-wheeled rover with a front sensor and a controller on top" />
          <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute inset-0 w-full overflow-visible" fill="none">
            {parts.map(({ name, line, end }) => (
              <g key={name}>
                <path d={line} stroke="white" strokeWidth="6" />
                <path d={line} stroke="#201e1b" strokeWidth="3.5" />
                <circle cx={end[0]} cy={end[1]} r="8" fill="#201e1b" stroke="white" strokeWidth="2" />
              </g>
            ))}
          </svg>
          {parts.map(({ name, x, y }, index) => (
            <button
              type="button" key={name} aria-label={`Show ${name.toLowerCase()}`}
              aria-pressed={selected === index} aria-controls={`${id}-part-${index}`}
              style={{ left: `${x / 6}%`, top: `${y / 6}%` }}
              className={styles.marker} onClick={() => setSelected(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <div className={styles.explanation}>
          <h2 className="section-title relative inline-block" id={id}>
            Inside a robot
            <svg className={styles.rays} viewBox="0 0 77 94" fill="none" aria-hidden="true">
              <path d="m6 38 16-32m6 49 32-19m-27 43 37 8" stroke="#e52027" strokeLinecap="round" strokeWidth="11" />
            </svg>
          </h2>
          <p className="mb-7 mt-3 text-base text-slate-600 lg:text-xl">Select a part to see how it works.</p>
          {parts.map(({ name, detail }, index) => {
            const open = selected === index;
            const Icon = open ? Minus : Plus;
            return (
              <div key={name} className="border-t border-stone-300 last:border-b">
                <h3>
                  <button
                    type="button" aria-expanded={open} aria-controls={`${id}-part-${index}`}
                    className={styles.row} onClick={() => setSelected(open ? null : index)}
                  >
                    <span aria-hidden="true">{index + 1}</span>
                    {name}
                    <Icon aria-hidden="true" className="ml-auto" strokeWidth={2.5} />
                  </button>
                </h3>
                <p role="status" id={`${id}-part-${index}`} hidden={!open} className={styles.detail}>{detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
