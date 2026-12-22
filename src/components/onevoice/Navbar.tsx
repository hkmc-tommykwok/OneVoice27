import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { content } from "@/content";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <img
      src="/logo-zh.png"
      alt="同聲傳揚27｜全民宣教"
      className={`select-none ${size === "lg" ? "h-16 md:h-20" : "h-10 md:h-11"}`}
    />
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isBook = location.pathname.startsWith("/allthingsnewbook");

  // 首頁選單；書頁改用獨立選單
  const links = isBook ? content.bookNav.links : content.nav.links;

  // 錨點連結：同頁平滑捲動；不在首頁時先回首頁再定位
  const goAnchor = (hash: string) => {
    setOpen(false);
    if (isBook) {
      // 書頁內的錨點直接捲動
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else if (isHome) {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  const linkCls =
    "text-white text-sm font-bold tracking-widest hover:text-[#e88ec0] transition-colors cursor-pointer";

  const renderLink = (link: { label: string; href: string }) => {
    if (link.href.startsWith("#")) {
      return (
        <button key={link.href} onClick={() => goAnchor(link.href)} className={linkCls}>
          {link.label}
        </button>
      );
    }
    // 內部路由連結（如 /、/allthingsnewbook）
    return (
      <Link key={link.href} to={link.href} onClick={() => setOpen(false)} className={`${linkCls} self-center md:self-auto`}>
        {link.label}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <div className="max-w-6xl mx-auto rounded-full p-[1.5px] bg-gradient-to-r from-[#e2549e]/70 via-[#7b5fd0]/50 to-[#43c6d8]/70 shadow-[0_10px_40px_-15px_rgba(123,95,208,0.5)]">
        <div className="rounded-full bg-[#14092b]/80 backdrop-blur-md">
          <div className="h-16 px-7 flex items-center justify-between">
            <button onClick={() => goAnchor("#top")} aria-label="OneVoice27 首頁" className="cursor-pointer">
              <Logo />
            </button>
            <nav className="hidden md:flex items-center gap-10">
              {links.map(renderLink)}
            </nav>
            <button
              className="md:hidden text-white"
              onClick={() => setOpen(!open)}
              aria-label="開啟選單"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl p-[1.5px] bg-gradient-to-r from-[#e2549e]/70 via-[#7b5fd0]/50 to-[#43c6d8]/70">
          <nav className="rounded-2xl bg-[#14092b]/95 backdrop-blur-md px-7 py-5 flex flex-col gap-4">
            {links.map(renderLink)}
          </nav>
        </div>
      )}
    </header>
  );
}
