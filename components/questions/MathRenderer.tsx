"use client";
import { useEffect, useRef } from "react";

interface MathRendererProps {
  content: string;
  className?: string;
}

export function MathRenderer({ content, className = "" }: MathRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const MathJax = (window as any).MathJax;
      if (MathJax && MathJax.typesetPromise && containerRef.current) {
        MathJax.typesetPromise([containerRef.current]).catch(console.error);
      }
    }
  }, [content]);

  return (
    <div
      ref={containerRef}
      className={`math-content leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
