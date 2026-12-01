"use client";

import React, { useEffect, useRef, useState } from "react";
import { SlotNumberProps } from "@/types";
import "./SlotNumber.scss";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const SlotNumber: React.FC<SlotNumberProps> = ({
  target,
  padLength = 0,
  prefix = "",
  suffix = "",
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 요소가 뷰포트에 들어오면 애니메이션 시작
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const formatted =
    padLength > 0 ? String(target).padStart(padLength, "0") : String(target);

  return (
    <span ref={containerRef} className="slot-metric-wrap">
      {prefix && <span className="slot-static">{prefix}</span>}

      <span className="slot-digits" aria-label={formatted}>
        {formatted.split("").map((char, idx) => {
          const digit = Number(char);
          // 각 자릿수마다 미세한 시차 적용
          // 기계식 카운터 느낌 연출
          const delayMs = idx * 180;

          return (
            <span className="slot-reel-window" key={idx} aria-hidden="true">
              <span
                className="slot-reel-strip"
                style={{
                  transform: isVisible
                    ? `translateY(-${digit * 10}%)`
                    : "translateY(0%)",
                  transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
                }}
              >
                {DIGITS.map((num) => (
                  <span className="slot-digit" key={num}>
                    {num}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>

      {suffix && <span className="slot-static">{suffix}</span>}
    </span>
  );
};
