import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  name: string;
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("name-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ name, onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);

  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      gsap
        .timeline({ delay: 0.2, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 100 }, { yPercent: 0, duration: 0.8 }, 0)
        .fromTo("[data-name]", { yPercent: 110 }, { yPercent: 0, duration: 0.8 }, 0.45)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-name]", { yPercent: -110, duration: 0.7 }, "+=0.6")
        .to("[data-panel]", { yPercent: -100, duration: 0.9 }, "<0.15");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip bg-background font-sans", className)}>
      <div data-cover className="absolute inset-0 bg-background" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-background px-5 text-foreground select-none">
        <div className="overflow-hidden">
          <p data-name className="font-heading font-light text-center text-[clamp(3.5rem,11vw,10rem)] leading-none tracking-[-0.04em] uppercase text-foreground">
            {name || "HANDSFREE"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
