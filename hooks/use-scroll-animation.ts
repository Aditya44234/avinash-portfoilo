import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

export function useScrollAnimation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return { ref, inView };
}
