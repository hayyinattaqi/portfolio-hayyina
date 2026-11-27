"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * "the gist" = the short-on-time reading mode (recruiters, busy people).
 * It skips the laptop intro, hides the purely-for-fun sections and trims case studies
 * to TL;DR + Impact. Choice is remembered; `?gist` in a link turns it on.
 */

export const GIST_KEY = "hayyina:gist";

/** Runs before first paint so the page never flashes the wrong mode. */
export const gistBootScript = `(function(){try{var q=new URLSearchParams(location.search);var v=q.has("gist")?(q.get("gist")!=="0"?"1":"0"):localStorage.getItem("${GIST_KEY}");if(v==="1")document.documentElement.dataset.gist="";if(q.has("gist"))localStorage.setItem("${GIST_KEY}",v);}catch(e){}})();`;

type Ctx = { gist: boolean; setGist: (v: boolean) => void; ready: boolean };
const GistContext = createContext<Ctx>({ gist: false, setGist: () => {}, ready: false });

export function GistProvider({ children }: { children: ReactNode }) {
  const [gist, setState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(document.documentElement.hasAttribute("data-gist"));
    setReady(true);
  }, []);

  const setGist = useCallback((v: boolean) => {
    setState(v);
    if (v) document.documentElement.dataset.gist = "";
    else delete document.documentElement.dataset.gist;
    try {
      localStorage.setItem(GIST_KEY, v ? "1" : "0");
    } catch {
      /* private mode */
    }
  }, []);

  return <GistContext.Provider value={{ gist, setGist, ready }}>{children}</GistContext.Provider>;
}

export const useGist = () => useContext(GistContext);
