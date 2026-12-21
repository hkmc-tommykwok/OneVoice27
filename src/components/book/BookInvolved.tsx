import { ArrowRight } from "lucide-react";
import { content } from "@/content";

export default function BookInvolved() {
  const c = content.book.involved;
  return (
    <section id="get-involved" className="scroll-mt-24 bg-[#1b1b38] px-5 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow mb-3">{c.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{c.title}</h2>
        <p className="text-[#b9b1dd] mb-12">{c.subtitle}</p>

        <div className="grid md:grid-cols-3 gap-5">
          {c.cards.map((card) => (
            <article key={card.title} className="card-glass rounded-2xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                {card.body && (
                  <p className="text-sm text-[#b9b1dd] leading-relaxed">{card.body}</p>
                )}
                {card.link && (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e88ec0] hover:text-[#e2549e] transition-colors"
                  >
                    {card.link}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
