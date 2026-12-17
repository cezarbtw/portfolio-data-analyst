import { useLayoutEffect, useRef } from 'react';

/** Animates once when the content enters the viewport; remains visible without IO. */
export default function Reveal({ children, className = '', delay = 0 }) {
  const nodeRef = useRef(null);

  useLayoutEffect(() => {
    const node = nodeRef.current;
    if (!node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    node.classList.add('is-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.remove('is-pending');
        node.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={nodeRef} className={`scroll-reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>{children}</div>;
}
