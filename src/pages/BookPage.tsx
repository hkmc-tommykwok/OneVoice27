import { lazy, Suspense } from "react";
import Navbar from "@/components/onevoice/Navbar";
import BookHero from "@/components/book/BookHero";
import BookIntro from "@/components/book/BookIntro";
import BookInvolved from "@/components/book/BookInvolved";
import { News, Resources, Footer } from "@/components/onevoice/Sections";

// 與主頁一致：較重的區塊延遲載入
const About = lazy(() => import("@/components/onevoice/About"));

export default function BookPage() {
  return (
    <div className="min-h-screen bg-[#0b0716] text-[#f3f0ff]">
      <Navbar />
      <main>
        <BookHero />
        <BookIntro />
        <BookInvolved />
        <Suspense fallback={null}>
          <About />
          <News />
          <Resources />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
