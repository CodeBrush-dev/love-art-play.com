// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.love-art-play.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list": [{"page_url": "https://www.love-art-play.com/", "title_tag": "Nonprofit Arts & Community Events | Loveartplay", "meta_description": "Love | Art | Play supports original performances, workshops, youth programs and community arts in New Milford, CT. Join events, donate, and discover local talent."}, {"page_url": "https://www.love-art-play.com/in-workshop", "title_tag": "Workshops & Youth Programs | Loveartplay", "meta_description": "Participatory workshops: voice, choreography, children’s visual art and music. Nurturing emerging artists through training, lectures, and collaborative projects."}, {"page_url": "https://www.love-art-play.com/coming-events", "title_tag": "Theatre Shows & Events | Loveartplay", "meta_description": "See upcoming performances, one-woman shows, musical theatre and community events. Buy tickets for shows in New Milford and support local artists."}, {"page_url": "https://www.love-art-play.com/vodu", "title_tag": "Vodu Musical & Heritage Show | Loveartplay", "meta_description": "Vodu: a musical exploring Vodun, ancestry and resilience in 1800 New Orleans. Performances featuring original music, storytelling and cultural history."}, {"page_url": "https://www.love-art-play.com/youth-speaks-out-1", "title_tag": "Youth Arts Projects & Stories | Loveartplay", "meta_description": "Youth Speaks Out: local youth share stories, poetry and videos. Programs that amplify young voices through arts, mentorship and community engagement."}, {"page_url": "https://www.love-art-play.com/youth-speaks-out", "title_tag": "Youth Speaks Out Program | Loveartplay", "meta_description": "Arlene Begelman’s Youth Speaks Out collects youth stories, photos and testimonials. Funded projects that elevate teen voices through creative expression."}, {"page_url": "https://www.love-art-play.com/youth-speaks-out-2-0", "title_tag": "Youth Speaks Out 2.0 | Loveartplay", "meta_description": "Youth Speaks Out 2.0: video testimonials and Instagram stories showcasing young creators. Watch student performances and community responses."}, {"page_url": "https://www.love-art-play.com/stories-from-the-pandemic", "title_tag": "Stories From the Pandemic | Loveartplay", "meta_description": "Personal narratives of community members on how COVID-19 changed their lives. Share your story and connect through art, resilience and reflection."}, {"page_url": "https://www.love-art-play.com/poets-corner", "title_tag": "Donate & Support the Arts | Loveartplay", "meta_description": "Support Love | Art | Play — a 501(c)(3) nonprofit. Donate online or by check to fund workshops, performances and youth arts programs in New Milford, CT."}], "keywords": ["love art play", "nonprofit arts", "workshops", "community events", "theatre", "vodu", "youth speaks out", "youth programs", "community arts", "donations", "stories from the pandemic", "poets corner", "new milford ct", "performances", "one-woman show"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Love | Art | Play",
  "alternateName": "Loveartplay",
  "url": "https://www.love-art-play.com/",
  "logo": "https://www.love-art-play.com/quality_auto/LoveArtPlayLogo.jpg",
  "image": [
    "https://static.wixstatic.com/media/9f2b49_8a64c571bccc4537b9dc33cd247f7790~mv2.jpg/v1/crop/x_0,y_150,w_800,h_100/fill/w_944,h_118,al_c,lg_1,q_80,enc_avif,quality_auto/LoveArtPlayLogo.jpg"
  ],
  "description": "Love | Art | Play promotes original arts projects with professionals and non-professionals of all disciplines, encouraging them to step out of their safety zones to work on collaborative and original projects. We hope to nurture and develop nascent talents that exist in our communities and provide opportunities for blossoming talents through workshops, lectures, and demonstrations. Many of the Love|Art|Play performances have raised funds for charities that benefit deserving men, women, and children of all ages. We aim to bring the experience of the arts to enrich, enlighten, inspire, and educate us all towards developing a more positive humanity. A 501c3 Non-Profit Arts Organization.",
  "founder": {
    "@type": "Person",
    "name": "Arlene Begelman"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-203-313-9335",
      "contactType": "customer service",
      "email": "loveartplayct@gmail.com",
      "areaServed": "US"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "postOfficeBoxNumber": "PO Box 1598",
    "streetAddress": "37 Main St",
    "addressLocality": "New Milford",
    "addressRegion": "CT",
    "postalCode": "06776",
    "addressCountry": "US"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
