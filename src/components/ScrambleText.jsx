import { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const CHARS = '+<>-_\\\\/[]{}—=+*^?#________';

export default function ScrambleText({ text, speed = 30, delay = 0, className = "" }) {
  const [displayText, setDisplayText] = useState(text);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (inView && !hasStarted) {
      const timer = setTimeout(() => {
        setHasStarted(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [inView, delay, hasStarted]);

  useEffect(() => {
    if (!hasStarted) {
      // Setup the invisible placeholder to calculate layout bounds accurately
      setDisplayText(text.replace(/[^\s]/g, '_'));
      return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            if (letter === ' ') return ' ';
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      
      if (iteration >= text.length) {
        clearInterval(interval);
      }
      
      iteration += 1 / 3;
    }, speed);

    return () => clearInterval(interval);
  }, [text, hasStarted, speed]);

  return (
    <span ref={ref} className={`${className} ${!hasStarted ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
      {displayText}
    </span>
  );
}
