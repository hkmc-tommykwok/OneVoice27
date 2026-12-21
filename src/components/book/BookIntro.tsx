import { useState } from "react";
import { Play } from "lucide-react";
import { content } from "@/content";

const YOUTUBE_ID = "3CVq56t7V10";

export default function BookIntro() {
  const c = content.book.intro;
  const [playing, setPlaying] = useState(false);

  return (
    <section id="book" className="scroll-mt-24 bg-[#1d1b36] px-5 py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        {/* 書籍封面影片 */}
        <div className="relative rounded-2xl overflow-hidden card-glass aspect-video mb-12 group">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
              title="一切都更新"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
              aria-label="播放影片"
            >
              <img
                src="/book-video-poster.jpg"
                alt="《一切都更新：希望的預言》書籍封面"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-[#e2549e]/80 group-hover:bg-[#e2549e] flex items-center justify-center transition-colors shadow-[0_0_40px_rgba(226,84,158,0.5)]">
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </span>
              </span>
            </button>
          )}
        </div>

        <p className="text-[#cfc9ec] text-lg leading-relaxed mb-12 max-w-4xl">{c.body}</p>

        {/* 三步驟 */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {c.steps.map((step, i) => (
            <div key={step} className="card-glass rounded-xl p-7 flex items-center gap-4">
              <span
                className="text-5xl leading-none font-black bg-clip-text text-transparent shrink-0"
                style={{
                  backgroundImage:
                    "linear-gradient(145deg, rgba(248,247,251,0.92), rgba(217,222,244,0.9) 52%, rgba(143,157,214,0.88))",
                }}
              >
                {i + 1}
              </span>
              <span className="text-xl font-bold">{step}</span>
            </div>
          ))}
        </div>

        <p className="text-[#b9b1dd] leading-relaxed max-w-4xl">{c.closing}</p>
      </div>
    </section>
  );
}
