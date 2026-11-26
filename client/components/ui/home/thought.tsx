"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ThoughtProps {
  author?: string;
}

// Helper to precalculate word letter start indices
function createLineWordIndices(words: string[], initialOffset: number) {
  let offset = initialOffset;
  return words.map((word) => {
    const item = { word, startIndex: offset, length: word.length };
    offset += word.length;
    return item;
  });
}

// Letter sequence offsets across all lines:
const LINE_1_ITEMS = createLineWordIndices(["Do", "not", "follow", "where", "the"], 0);
// Line 1: 19 letters (0..18)

const LINE_2_ITEMS = createLineWordIndices(["path", "may", "lead"], 19);
// Line 2: 11 letters (19..29)

const LINE_3_OFFSET = 30;
const LINE_3_ITEMS = createLineWordIndices(["Go", "instead", "where", "there", "is"], LINE_3_OFFSET);
// Line 3: 21 letters (30..50)

const LINE_4_NO_OFFSET = LINE_3_OFFSET + 21; // 51 ("n" is 51, "o" is 52)

const LINE_4_REST_OFFSET = LINE_4_NO_OFFSET + 2; // 53
const LINE_4_REST_ITEMS = createLineWordIndices(["path", "and", "leave", "a", "trail."], LINE_4_REST_OFFSET);
// Line 4 rest: 19 letters (53..71)

const TOTAL_STEPS = LINE_4_REST_OFFSET + 19; // 72 total letter steps

function HighlightWordLetters({
  word,
  startIndex,
  totalSteps,
  progress,
}: {
  word: string;
  startIndex: number;
  totalSteps: number;
  progress: number;
}) {
  return (
    <span className="inline-block whitespace-nowrap">
      {word.split("").map((char, charIdx) => {
        const letterIndex = startIndex + charIdx;
        const isHighlighted = progress >= letterIndex / totalSteps;
        return (
          <span
            key={charIdx}
            className="transition-colors duration-100 ease-out"
            style={{
              color: isHighlighted ? "#000000" : "#d4d4d8",
            }}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}

export default function Thought({
  author = "Ralph Waldo Emerson",
}: ThoughtProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Faster scroll window: starts at 78% down viewport and finishes at 38%
      const startOffset = windowHeight * 0.78;
      const endOffset = windowHeight * 0.38;

      const totalDist = startOffset - endOffset;
      const currentPos = startOffset - rect.top;
      const rawProgress = currentPos / totalDist;
      const clamped = Math.min(Math.max(rawProgress, 0), 1);

      setProgress(clamped);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isNoActive = progress >= LINE_4_NO_OFFSET / TOTAL_STEPS;
  const isNoOActive = progress >= (LINE_4_NO_OFFSET + 1) / TOTAL_STEPS;

  return (
    <section
      ref={sectionRef}
      id="thought"
      className="relative w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased overflow-hidden pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-24 lg:pb-28"
    >
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14 relative z-10">
        <div className="max-w-[1380px]">
          <blockquote className="text-[32px] sm:text-[50px] md:text-[64px] lg:text-[78px] xl:text-[92px] 2xl:text-[102px] font-bold tracking-[-0.045em] leading-[1.08] select-none">
            {/* Line 1 - Letter by Letter */}
            <span className="block">
              {LINE_1_ITEMS.map((item, i) => (
                <React.Fragment key={item.word + i}>
                  <HighlightWordLetters
                    word={item.word}
                    startIndex={item.startIndex}
                    totalSteps={TOTAL_STEPS}
                    progress={progress}
                  />
                  {i < LINE_1_ITEMS.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>

            {/* Line 2 - Letter by Letter */}
            <span className="block">
              <span>
                {LINE_2_ITEMS.map((item, i) => (
                  <React.Fragment key={item.word + i}>
                    <HighlightWordLetters
                      word={item.word}
                      startIndex={item.startIndex}
                      totalSteps={TOTAL_STEPS}
                      progress={progress}
                    />
                    {i < LINE_2_ITEMS.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </span>

            </span>

            {/* Line 3 - Letter by Letter */}
            <span className="block">
              {LINE_3_ITEMS.map((item, i) => (
                <React.Fragment key={item.word + i}>
                  <HighlightWordLetters
                    word={item.word}
                    startIndex={item.startIndex}
                    totalSteps={TOTAL_STEPS}
                    progress={progress}
                  />
                  {i < LINE_3_ITEMS.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>

            {/* Line 4 - Letter by Letter */}
            <span className="block">
              <span className="inline-block whitespace-nowrap">
                <span
                  className="transition-colors duration-100 ease-out"
                  style={{
                    color: isNoActive ? "#000000" : "#d4d4d8",
                  }}
                >
                  n
                </span>
                <span
                  className="transition-colors duration-100 ease-out"
                  style={{
                    color: isNoOActive ? "#000000" : "#d4d4d8",
                  }}
                >
                  o
                </span>
              </span>{" "}
              {LINE_4_REST_ITEMS.map((item, i) => (
                <React.Fragment key={item.word + i}>
                  <HighlightWordLetters
                    word={item.word}
                    startIndex={item.startIndex}
                    totalSteps={TOTAL_STEPS}
                    progress={progress}
                  />
                  {i < LINE_4_REST_ITEMS.length - 1 ? " " : ""}
                </React.Fragment>
              ))}
            </span>
          </blockquote>

          <p
            className="mt-10 sm:mt-14 md:mt-16 text-xs sm:text-sm md:text-base font-normal tracking-[-0.01em] transition-colors duration-200"
            style={{
              color: progress >= 0.88 ? "#27272a" : "#d4d4d8",
            }}
          >
            {author}
          </p>
        </div>
      </div>

      {/* Bottom-right red outlined quotation marks — sits inside the content gutter,
          bottom aligned with the author line */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none z-0 relative -mt-4 px-4 flex justify-end sm:block sm:mt-0 sm:px-0 sm:absolute sm:bottom-24 lg:bottom-28 sm:right-6 md:right-8 lg:right-12 xl:right-14 min-[1850px]:right-[calc((100vw-1850px)/2+3.5rem)]"
      >
        <svg
          viewBox="18 10 272 224"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[96px] sm:w-[150px] md:w-[190px] lg:w-[230px] xl:w-[260px] h-auto block origin-bottom-right transition-all duration-300"
          style={{
            opacity: 0.35 + 0.65 * progress,
            transform: `scale(${0.96 + 0.04 * progress})`,
          }}
        >
          <path
            d="M22 230 V146 C22 86 52 38 118 14 L132 76 C92 92 78 114 78 138 H134 V230 Z"
            stroke="#ef2323"
            strokeWidth="1.75"
            strokeLinejoin="miter"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M174 230 V146 C174 86 204 38 270 14 L284 76 C244 92 230 114 230 138 H286 V230 Z"
            stroke="#ef2323"
            strokeWidth="1.75"
            strokeLinejoin="miter"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}
