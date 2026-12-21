import { useEffect } from "react";

type HeadMeta = {
  title: string;
  description?: string;
  canonical?: string;
};

/** 依頁面動態更新 <title>、meta description 與 canonical，利於分享與 SEO */
export function useDocumentHead({ title, description, canonical }: HeadMeta) {
  useEffect(() => {
    document.title = title;

    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    if (canonical) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonical;
    }
  }, [title, description, canonical]);
}
