import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

export default function Counter({ from = 0, to, duration = 2, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        const ease = 1 - Math.pow(1 - progress, 4); 
        setDisplayValue(from + ease * (to - from));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{decimals ? displayValue.toFixed(decimals) : Math.floor(displayValue).toLocaleString()}</span>;
}
