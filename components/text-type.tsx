"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

interface TextTypeProps {
  showCursor?: boolean;
  cursorCharacter?: string | React.ReactNode;
  text: string | string[];
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
}

const TextType = ({
  text,
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  showCursor = true,
  cursorCharacter = "|",
}: TextTypeProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const cursorRef = useRef<HTMLSpanElement>(null);

  // The text is hidden below md, and stays still with reduced motion.
  const isWide = useMediaQuery("(min-width: 48rem)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isAnimated = isWide && !reduceMotion;

  const textArray = useMemo(
    () => (Array.isArray(text) ? text : [text]),
    [text],
  );

  useEffect(() => {
    if (!showCursor || !cursorRef.current || !isAnimated) return;
    // Web Animations API instead of GSAP: no library on every page.
    // A caret blinks on and off, it does not fade: on for the first half, off for the second.
    const blink = cursorRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 1000,
      iterations: Infinity,
      easing: "steps(2, jump-none)",
    });
    return () => blink.cancel();
  }, [showCursor, isAnimated]);

  useEffect(() => {
    if (!isAnimated) return;

    let timeout: NodeJS.Timeout;

    const currentText = textArray[currentTextIndex];

    const executeTypingAnimation = () => {
      if (isDeleting) {
        if (displayedText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
          setCurrentCharIndex(0);
          timeout = setTimeout(() => {}, pauseDuration);
        } else {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev.slice(0, -1));
          }, deletingSpeed);
        }
      } else {
        if (currentCharIndex < currentText.length) {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev + currentText[currentCharIndex]);
            setCurrentCharIndex((prev) => prev + 1);
          }, typingSpeed);
        } else if (textArray.length >= 1) {
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, pauseDuration);
        }
      }
    };

    if (currentCharIndex === 0 && !isDeleting && displayedText === "") {
      timeout = setTimeout(executeTypingAnimation, initialDelay);
    } else {
      executeTypingAnimation();
    }

    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    displayedText,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    textArray,
    currentTextIndex,
    initialDelay,
    isAnimated,
  ]);

  return (
    <div className="inline-block whitespace-pre-wrap tracking-tight">
      <span className="hidden md:inline">
        {reduceMotion ? textArray[0] : displayedText}
      </span>
      {showCursor && (
        <span
          ref={cursorRef}
          className="ml-1 hidden md:inline-block opacity-100"
        >
          {cursorCharacter}
        </span>
      )}
    </div>
  );
};

export default TextType;
