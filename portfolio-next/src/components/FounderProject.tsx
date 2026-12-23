import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Network, Users } from "lucide-react";

const capabilities = [
  {
    icon: Network,
    title: "Search a connected knowledge graph",
    description: "Find a concept by name and explore its neighbours. Move between core ideas, supporting concepts and evidence, or use related-knowledge suggestions to identify gaps worth investigating.",
  },
  {
    icon: BookOpen,
    title: "Read and build a knowledge base",
    description: "Browse an organised directory or open a graph node as a readable page. Explanations, related pages and supporting material stay together. Edit a page as your understanding develops and bookmark it for later.",
  },
  {
    icon: CheckCircle2,
    title: "Capture and test understanding",
    description: "Turn an explanation into a reusable knowledge node. Short quizzes help users check their understanding before adding it to their Atlas, linking new learning to what they already know.",
  },
  {
    icon: Users,
    title: "Share knowledge with a team",
    description: "Share selected nodes and their knowledge pages with a group. Teammates can explore the shared graph and bring relevant knowledge into their own Atlas.",
  },
];

const previews = [
  {
    id: "knowledge-graph",
    label: "Knowledge graph",
    caption: "Searchable knowledge graph",
    image: "/images/atlasnotes-graph-preview-v1.png?v=5",
    preview: "/images/atlasnotes-graph-preview.svg?v=5",
    alt: "AtlasNotes AI graph interface with searchable connected nodes and blurred knowledge labels",
    height: 3627,
    background: "#101126",
  },
  {
    id: "knowledge-pages",
    label: "Knowledge pages",
    caption: "Connected knowledge pages",
    image: "/images/atlasnotes-knowledge-preview-v1.png?v=4",
    preview: "/images/atlasnotes-knowledge-preview.svg?v=4",
    alt: "AtlasNotes AI knowledge directory and editable page with blurred article text",
    height: 3480,
    background: "#f6f7fb",
  },
  {
    id: "studio",
    label: "Studio",
    caption: "Research briefs and article drafting in Studio",
    image: "/images/atlasnotes-studio-preview.png?v=1",
    preview: "/images/atlasnotes-studio-preview.svg?v=1",
    alt: "AtlasNotes AI Studio with a research brief, audience and style controls, and a generation preview",
    height: 3627,
    background: "#090b10",
  },
];

export default function FounderProject() {
  const [activePreview, setActivePreview] = useState(0);

  function handlePreviewKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % previews.length;
    else if (event.key === "ArrowLeft") nextIndex = (index + previews.length - 1) % previews.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = previews.length - 1;
    else return;
    event.preventDefault();
    setActivePreview(nextIndex);
    document.getElementById(`atlas-preview-tab-${previews[nextIndex].id}`)?.focus();
  }

  return (
    <section id="atlasnotes-ai" className="mt-20 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-border bg-card p-7 md:p-9"
      >
        <p className="text-sm uppercase tracking-wide text-muted">Founder Project</p>
        <div className="mt-3 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              AtlasNotes AI
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              I founded AtlasNotes AI to turn research and AI conversations into
              knowledge that can be found, checked and reused. It connects
              saved concepts to their supporting material in a searchable graph
              and an editable knowledge base.
            </p>
          </div>
          <div className="flex flex-col items-center gap-5 md:min-w-56">
            <img
              src="/images/atlasnotes-logo-square.png"
              alt="AtlasNotes AI logo"
              className="h-[6.75rem] w-[6.75rem] rounded-2xl object-cover shadow-lg"
            />
            <a
              href="https://atlasnote.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Explore AtlasNotes AI <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-7 md:mt-10 md:pt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            Research findings are organised into connected knowledge pages that
            preserve the underlying reasoning and supporting evidence. The graph
            links related concepts and makes prior work accessible for further
            analysis.
          </p>
          <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 md:gap-x-10">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <Icon size={20} strokeWidth={1.5} className="mb-3 text-muted" aria-hidden="true" />
                <h3 className="text-base font-semibold leading-snug">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-9">
            <div role="tablist" aria-label="AtlasNotes AI interface previews" className="mb-4 flex flex-wrap gap-2">
              {previews.map((preview, index) => (
                <button
                  key={preview.id}
                  id={`atlas-preview-tab-${preview.id}`}
                  role="tab"
                  type="button"
                  aria-controls={`atlas-preview-panel-${preview.id}`}
                  aria-selected={activePreview === index}
                  tabIndex={activePreview === index ? 0 : -1}
                  onClick={() => setActivePreview(index)}
                  onKeyDown={(event) => handlePreviewKeyDown(event, index)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${activePreview === index ? "border-foreground bg-foreground text-white" : "border-border bg-background text-muted hover:border-foreground/40 hover:text-foreground"}`}
                >
                  {preview.label}
                </button>
              ))}
            </div>
            {previews.map((preview, index) => (
              <div
                key={preview.id}
                id={`atlas-preview-panel-${preview.id}`}
                role="tabpanel"
                aria-labelledby={`atlas-preview-tab-${preview.id}`}
                hidden={activePreview !== index}
              >
                  <figure className="overflow-hidden rounded-2xl border border-border bg-background">
                    <div className="aspect-[1340/1209]" style={{ backgroundColor: preview.background }}>
                      <img
                        src={preview.preview}
                        alt={preview.alt}
                        width={4020}
                        height={preview.height}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          if (event.currentTarget.getAttribute("src") !== preview.image) {
                            event.currentTarget.src = preview.image;
                          }
                        }}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-sm font-medium">{preview.caption}</figcaption>
                  </figure>
              </div>
            ))}
          </div>
          <div className="mt-7 flex justify-center">
            <a
              href="https://atlasnote.app/account"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Sign up <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
