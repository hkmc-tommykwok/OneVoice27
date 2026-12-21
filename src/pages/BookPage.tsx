import { lazy, Suspense } from "react";
import Navbar from "@/components/onevoice/Navbar";
import BookHero from "@/components/book/BookHero";
import BookIntro from "@/components/book/BookIntro";
import BookInvolved from "@/components/book/BookInvolved";
import { News, Resources, Footer } from "@/components/onevoice/Sections";
import { useDocumentHead } from "@/hooks/useDocumentHead";

// 與主頁一致：較重的區塊延遲載入
const About = lazy(() => import("@/components/onevoice/About"));

export default function BookPage() {
  useDocumentHead({
    title: "一切都更新：希望的預言｜同聲傳揚27",
    description:
      "《一切都更新：希望的預言》向你介紹一個跨越世紀、帝國與文化，卻絲毫未減其時代意義的信息。閱讀新書、下載電子書，讓書頁更新你的盼望。",
  });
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
