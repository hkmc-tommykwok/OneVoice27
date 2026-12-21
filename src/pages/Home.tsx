import { lazy, Suspense } from "react";
import Navbar from "@/components/onevoice/Navbar";
import Hero from "@/components/onevoice/Hero";
import { Involved, News, Resources, Footer } from "@/components/onevoice/Sections";
import { useDocumentHead } from "@/hooks/useDocumentHead";

// 地圖與後續區塊延遲載入：首屏只需 Navbar + Hero，
// 其餘（含整個 maplibre 地圖庫）在背景非同步載入。
const WorldMap = lazy(() => import("@/components/onevoice/WorldMap"));
const Participate = lazy(() => import("@/components/onevoice/Participate"));
const About = lazy(() => import("@/components/onevoice/About"));

export default function Home() {
  useDocumentHead({
    title: "OneVoice 2027｜同心合意，一個聲音——全民使命",
    description:
      "OneVoice27 是一場全球合一運動：2027 年 9 月，在耶穌受洗兩千週年之際，全球基督復臨安息日會將遍及每個國家、透過每種媒介，同心宣揚彌賽亞。立即點亮你的光，加入這場運動。",
  });
  return (
    <div className="min-h-screen bg-[#0b0716] text-[#f3f0ff]">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <WorldMap />
          <Participate />
          <About />
          <Involved />
          <News />
          <Resources />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
