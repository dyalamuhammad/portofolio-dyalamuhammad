"use client";

import { useEffect } from "react";

function send(type: string, extra: { label?: string; source?: string } = {}) {
  try {
    let visitorId = localStorage.getItem("porto_vid");
    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem("porto_vid", visitorId);
    }
    const body = JSON.stringify({ type, visitorId, ...extra });
    navigator.sendBeacon(
      "/api/track",
      new Blob([body], { type: "application/json" }),
    );
  } catch {}
}

function getSource() {
  const utm = new URLSearchParams(location.search).get("utm_source");
  if (utm) return utm;
  try {
    const host = new URL(document.referrer).hostname;
    return host === location.hostname ? "direct" : host;
  } catch {
    return "direct";
  }
}

export default function AnalyticsTracker() {
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("porto_viewed")) {
        sessionStorage.setItem("porto_viewed", "1");
        send("view", { source: getSource() });
      }
    } catch {}

    const onClick = (event: MouseEvent) => {
      if (event.button > 1) return;
      const target = event.target as Element;
      const tagged = target.closest<HTMLElement>("[data-track]");
      const href = target.closest("a[href]")?.getAttribute("href") ?? "";

      const type =
        tagged?.dataset.track ??
        (href.startsWith("mailto:")
          ? "email"
          : href.includes("linkedin.com")
            ? "linkedin"
            : href.includes("github.com")
              ? "github"
              : null);

      if (type) send(type, { label: tagged?.dataset.label });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
