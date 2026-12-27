import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { RobotExplorer } from "@/components/RobotExplorer";
import styles from "./about.module.css";

export const metadata = {
  title: "About",
  description: "See how Creativkids VMM students learn by building and programming robots. Explore the parts of a rover in an interactive diagram."
};

function Classroom() {
  return (
    <figure className={styles.scene}>
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="classroom-frame" clipPathUnits="objectBoundingBox">
            <path d="M.04 .35Q.04 .11 .25 .075L.63 .005Q.86 -.04 .94 .23L.995 .55Q1.05 .88 .78 .94L.41 .998Q.26 1.02 .095 .9Q-.03 .81 .015 .60Z" />
          </clipPath>
        </defs>
      </svg>
      <Image
        src="/classroom.webp"
        alt="Two children connecting wires to a yellow and white wheeled robot."
        fill
        priority
        className={styles.photo}
      />
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" viewBox="0 0 900 720"
        fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="m785 35 14-42m15 60 45-46m-26 73 41-12" stroke="#ed1c24" strokeWidth="13" />
        <path d="m-32 324 46-5m-18-22-9 52" stroke="#298238" strokeWidth="9" />
        <g className={styles.arrow} stroke="#27813c" strokeWidth="5">
          <path d="M-124 655c26 65 104 67 122 30 15-36-36-40-34-3 4 45 82 64 132 6" strokeDasharray="14 14" />
          <path d="m75 690 26-5-3 24" />
        </g>
      </svg>
      <figcaption className="absolute -bottom-5 right-0 text-xs font-medium text-stone-600">AI illustration</figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`site-width ${styles.inner}`}>
          <div className={styles.copy}>
            <h1>
              Curious minds.<br />
              <span className="text-electric-500">Busy <span className="relative">hands.
                <svg aria-hidden="true" viewBox="0 0 370 33" className={styles.underline}>
                  <path fill="#ffcd17" d="M8 14Q207 -9 367 12l-35 -1 32 6-58 -2 48 7Q195 11 13 31Q-5 34 8 14Z" />
                </svg>
              </span></span>
            </h1>
            <p>
              At Creativkids VMM, kids turn questions into working robots. They build with LEGO, wire circuits, and write code to see what happens next.
            </p>
            <ButtonLink href="/programs">Explore programs</ButtonLink>
          </div>
          <Classroom />
        </div>
      </section>
      <RobotExplorer />
      <CTASection />
    </>
  );
}
