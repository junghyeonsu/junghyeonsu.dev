import { useCallback, useEffect, useState } from "react";

const COMMENTS_ID = "comments-container";

const Giscus = ({ lang }: { lang: "ko" | "en" }) => {
  const [theme, setTheme] = useState<string>("light");

  useEffect(() => {
    // Get initial theme
    const currentTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    setTheme(currentTheme);

    // Listen for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          const isDark = document.documentElement.classList.contains("dark");
          setTheme(isDark ? "dark" : "light");
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  const loadComments = useCallback(() => {
    const comments = document.getElementById(COMMENTS_ID);
    if (!comments) return;

    // Clear existing comments
    comments.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "junghyeonsu/junghyeonsu.dev.comment");
    script.setAttribute("data-repo-id", "R_kgDOHH1JSg");
    script.setAttribute("data-category", "Announcements");
    script.setAttribute("data-category-id", "DIC_kwDOHH1JSs4COp9e");
    script.setAttribute("data-mapping", "title");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-lang", lang);
    script.setAttribute("data-theme", theme === "dark" ? "dark_dimmed" : "light_protanopia");
    script.setAttribute("crossorigin", "anonymous");
    script.async = true;

    comments.appendChild(script);
  }, [lang, theme]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  return <div className="my-14 giscus min-h-6" id={COMMENTS_ID} />;
};

export default Giscus;
