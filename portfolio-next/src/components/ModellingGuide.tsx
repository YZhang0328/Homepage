import { useEffect, type RefObject } from "react";
import { ArrowDown } from "lucide-react";
import type { ModellingStage } from "@/data/modellingTypes";

type ReaderRef = RefObject<HTMLDivElement | null>;

export function ModellingNav({ label, links, readerRef, variant = "pills", activeId }: {
  label: string;
  links: Array<{ id: string; label: string; description?: string }>;
  readerRef: ReaderRef;
  variant?: "pills" | "topics";
  activeId?: string;
}) {
  return (
    <nav aria-label={label} className={variant === "topics" ? "grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1" : "mt-5 flex flex-wrap gap-2"}>
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={activeId === link.id ? "location" : undefined}
          onClick={(event) => {
            const reader = readerRef.current;
            const target = document.getElementById(link.id);
            const firstStage = reader?.firstElementChild as HTMLElement | null;
            if (!reader || !target || !reader.contains(target) || !firstStage) return;

            event.preventDefault();
            reader.scrollTo({
              top: target.offsetTop - firstStage.offsetTop,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
            reader.focus({ preventScroll: true });
            if (variant !== "pills" && window.matchMedia("(max-width: 767px)").matches) {
              reader.parentElement?.scrollIntoView({
                block: "start",
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }
          }}
          className={variant === "topics"
            ? `block border-l-2 py-3 pl-3 transition-colors hover:border-foreground/50 ${activeId === link.id ? "border-foreground bg-card text-foreground" : "border-border text-muted"}`
            : "rounded-full border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-foreground"}
        >
          {variant !== "pills" ? (
            <>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{link.label}</span>
                {link.description && (
                  <span className="mt-1.5 hidden text-sm leading-relaxed text-muted md:block">
                    {link.description}
                  </span>
                )}
              </span>
            </>
          ) : link.label}
        </a>
      ))}
    </nav>
  );
}

export default function ModellingGuide({ id, stages, readerRef, title = "Methods & applications", onStageChange, variant = "cards", showMethodHeadings = true }: {
  id: string;
  stages: ModellingStage[];
  readerRef: ReaderRef;
  title?: string;
  onStageChange?: (stageId: string) => void;
  variant?: "cards" | "editorial";
  showMethodHeadings?: boolean;
}) {
  useEffect(() => {
    const reader = readerRef.current;
    if (!reader || !onStageChange) return;

    const updateStage = () => {
      const firstStage = reader.firstElementChild as HTMLElement | null;
      if (!firstStage) return;

      let currentStage = firstStage.id;
      for (const child of reader.children) {
        if (!(child instanceof HTMLElement)) continue;
        if (child.offsetTop - firstStage.offsetTop > reader.scrollTop + 32) break;
        currentStage = child.id;
      }
      // A short final section can reach the scroll limit before its heading reaches the top.
      if (reader.scrollHeight > reader.clientHeight + 1 &&
          reader.scrollTop + reader.clientHeight >= reader.scrollHeight - 2 &&
          reader.lastElementChild instanceof HTMLElement) {
        currentStage = reader.lastElementChild.id;
      }
      onStageChange(currentStage);
    };

    updateStage();
    reader.addEventListener("scroll", updateStage, { passive: true });
    const observer = new ResizeObserver(updateStage);
    observer.observe(reader);
    for (const child of reader.children) observer.observe(child);
    return () => {
      reader.removeEventListener("scroll", updateStage);
      observer.disconnect();
    };
  }, [readerRef, onStageChange]);

  return (
    <div className={`methodology-guide min-w-0 scroll-mt-24 overflow-hidden rounded-3xl border border-border ${variant === "editorial" ? "bg-background" : "bg-card"}`}>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4 md:px-6">
        <p id={`${id}-title`} className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
          {title}
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          Scroll to explore <ArrowDown size={14} aria-hidden="true" />
        </span>
      </div>
      <div
        id={id}
        ref={readerRef}
        role="region"
        aria-labelledby={`${id}-title`}
        tabIndex={0}
        className="methodology-reader relative min-w-0 space-y-8 p-5 font-sans focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-foreground md:p-6"
      >
        {stages.map((stage) => (
          <section key={stage.id} id={stage.id} className="scroll-mt-24">
            <div className="border-b border-border pb-4">
              <h3 className="text-lg font-semibold leading-snug">{stage.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{stage.summary}</p>
            </div>
            <div className={variant === "editorial" ? "mt-5" : "mt-4 space-y-4"}>
              {stage.methods.map((method) => (
                <article
                  key={method.id}
                  id={method.id}
                  aria-label={showMethodHeadings ? undefined : method.title}
                  className={variant === "editorial" ? "min-w-0 scroll-mt-24 border-b border-border py-6 first:pt-0 last:border-b-0 last:pb-0" : "min-w-0 scroll-mt-24 rounded-2xl border border-border bg-background p-5 md:p-6"}
                >
                  {showMethodHeadings && <h4 className="text-base font-semibold leading-snug">{method.title}</h4>}
                  <p className="mt-3 text-base leading-7 text-muted">{method.construction}</p>
                  {method.equation && (
                    <p className="mt-4 break-words rounded-xl border border-border bg-card p-3 font-mono text-sm leading-relaxed">
                      {method.equation}
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed">{method.tradingUse}</p>
                  {method.boundary && (
                    <p className={variant === "editorial" ? "mt-3 text-sm leading-relaxed text-muted" : "mt-3 border-l-2 border-border pl-3 text-sm leading-relaxed text-muted"}>
                      {method.boundary}
                    </p>
                  )}
                  <div className={`mt-4 flex flex-wrap gap-x-4 gap-y-2 pt-3 ${variant === "cards" ? "border-t border-border" : ""}`}>
                    {method.references.map((reference) => (
                      <a
                        key={reference.url}
                        href={reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs leading-relaxed text-muted underline underline-offset-4 hover:text-foreground"
                      >
                        {reference.label}
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
