import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface SectionBlockProps {
  id: string;
  title: string;
  children: ReactNode;
}

const SectionBlock = ({ id, title, children }: SectionBlockProps) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`max-w-4xl mx-auto px-6 py-16 md:py-32 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="section-title" aria-label={`${title}.`}>
        {`${title}.`.split(" ").map((word, w, words) => {
          const before = words.slice(0, w).join("").length;
          return (
            <span key={w} aria-hidden="true">
              <span className="inline-block whitespace-nowrap">
                {word.split("").map((letter, i) => (
                  <span
                    key={i}
                    className={`title-letter ${visible ? "" : "title-letter-hidden"}`}
                    style={{ "--d": `${(before + i) * 35}ms` } as CSSProperties}
                  >
                    {letter}
                  </span>
                ))}
              </span>{" "}
            </span>
          );
        })}
      </h2>
      <div
        className={`h-1 bg-brand mt-4 mb-12 origin-left transition-transform duration-1000 delay-300 ease-out motion-reduce:transition-none ${
          visible ? "scale-x-100" : "scale-x-0"
        }`}
        style={{ width: "min(6rem, 30%)" }}
      />
      {children}
    </section>
  );
};

export default SectionBlock;
