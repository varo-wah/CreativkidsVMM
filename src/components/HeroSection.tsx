import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { RoverChallenge } from "@/components/RoverChallenge";
import styles from "./HeroSection.module.css";

function RobotIllustration() {
  return (
    <div className={styles.art} aria-hidden="true">
      <div className={styles.sun} />
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 620 540" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#52a138" strokeWidth="7" transform="translate(48 105) rotate(-14)">
          <path d="m20 2-19 15 19 16M58 2l19 15-19 16M48 -5 31 40" />
        </g>
        <path d="m531 59 9-27m12 39 27-20m-14 40 28-1" stroke="#ec2725" strokeWidth="7" />
        <g stroke="#292620" strokeWidth="3.5">
          <path d="M2 200c-48 61 33 112 51 73 17-38-48-30-41 19 7 35 46 47 80 27" strokeDasharray="7 10" />
          <path d="m75 309 24 7-10 24" />
          <path d="m579 296-33 46 23-2-11 37 42-54-25 4 21-34z" fill="#ffcf34" transform="rotate(9 580 334)" />
        </g>
        <path d="M50 469h27m-13-14v28" stroke="#e92c28" strokeWidth="7" transform="rotate(-15 64 469)" />
        <path d="M520 445h23m-11-11v23" stroke="#5ca836" strokeWidth="6" transform="rotate(15 532 445)" />
      </svg>
      <Image src="/robot.webp" alt="" width={1100} height={1100} priority className={styles.robot} />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`site-width ${styles.inner}`}>
        <div className="relative z-10">
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            Robotics &amp; coding for kids
          </p>
          <h1 className={styles.title}>
            Build robots.<br />
            Write code.<br />
            <span className="text-electric-500">Think <span className="relative">bigger.
              <svg aria-hidden="true" className={styles.underline} viewBox="0 0 280 25" fill="currentColor">
                <path d="M4 15Q121 -8 255 7q20 3 21 10Q152 6 10 24q-13 1-6-9" />
              </svg>
            </span></span>
          </h1>
          <p className={styles.description}>
            At Creativkids VMM, kids learn robotics, coding, and engineering by building real projects with LEGO, Arduino, and more.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="/programs">Explore programs</ButtonLink>
            <RoverChallenge />
          </div>
        </div>
        <RobotIllustration />
      </div>
    </section>
  );
}
