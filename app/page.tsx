"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import LandingMotion from "@/components/landing-motion";
import styles from "./landing.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(update: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export default function LandingPage() {
  const router = useRouter();
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const [launching, setLaunching] = useState(false);
  const interactionRef = useRef<HTMLDivElement>(null);
  const launchTimer = useRef<number | null>(null);

  useEffect(() => {
    function clearLaunch() {
      if (launchTimer.current !== null) window.clearTimeout(launchTimer.current);
      launchTimer.current = null;
    }
    function reset() {
      clearLaunch();
      setLaunching(false);
    }
    function onShow(event: PageTransitionEvent) {
      if (event.persisted) reset();
    }
    window.addEventListener("pageshow", onShow);
    window.addEventListener("popstate", reset);
    return () => {
      clearLaunch();
      window.removeEventListener("pageshow", onShow);
      window.removeEventListener("popstate", reset);
    };
  }, []);

  function handleStartClick(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (launching || launchTimer.current !== null) {
      event.preventDefault();
      return;
    }
    if (event.detail === 0 || reduced) {
      try {
        window.sessionStorage.removeItem("landing-workbench-light");
      } catch {
        /* Optional transition. */
      }
      return;
    }

    event.preventDefault();
    setLaunching(true);
    launchTimer.current = window.setTimeout(() => {
      launchTimer.current = null;
      try {
        window.sessionStorage.setItem("landing-workbench-light", String(Date.now()));
      } catch {
        /* Optional transition. */
      }
      router.push("/workbench");
    }, 830);
  }

  return (
    <div className={styles.landingRoot} data-landing-root data-launching={launching}>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <a href="#top" className={styles.skipLink}>
            跳到主要内容
          </a>
          <Link className={styles.brand} href="/" aria-label="阅片搭子首页">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M11 3H7a4 4 0 0 0-4 4v4m18-8h4a4 4 0 0 1 4 4v4M3 21v4a4 4 0 0 0 4 4h4m10 0h4a4 4 0 0 0 4-4v-4" />
              <path d="M9 16h14M16 9v14" strokeWidth="3.1" />
            </svg>
            阅片搭子
          </Link>
        </div>
      </header>
      <main id="top" className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.turn} ref={interactionRef} aria-hidden="true" />
          <div className={styles.heroText}>
            <h1 aria-label="阅片搭子">
              <span>阅</span>
              <span>片</span>
              <span>搭</span>
              <span>子</span>
            </h1>
            <p className={styles.lead}>多部位 X 线影像辅助分析</p>
            <Link
              href="/workbench"
              prefetch={false}
              className={styles.start}
              onClick={handleStartClick}
              aria-disabled={launching || undefined}
              data-start-control
            >
              <span>进入阅片工作台</span>
              <ArrowRight className={styles.arrow} aria-hidden="true" />
            </Link>
            <div className={styles.downloads}>
              <a
                href="https://github.com/SonnyHC/yuepiandazi-site/releases/download/desktop-v0.1.5/YuepianDazi-macOS-arm64.dmg"
                title="下载 macOS 版 · Apple 芯片 · 0.1.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.05 12.43c.03 3.26 2.86 4.34 2.89 4.36-.03.08-.45 1.55-1.5 3.06-.9 1.3-1.84 2.6-3.31 2.63-1.45.03-1.92-.86-3.57-.86-1.66 0-2.18.83-3.55.89-1.42.05-2.5-1.41-3.4-2.7C2.76 17.14 1.4 12.3 3.3 9c.94-1.64 2.63-2.68 4.46-2.71 1.4-.03 2.72.94 3.57.94.86 0 2.46-1.16 4.15-.99.71.03 2.69.29 3.96 2.15-.1.06-2.42 1.4-2.39 4.04M14.33 4.47C15.08 3.56 15.59 2.3 15.45 1c-1.09.04-2.42.73-3.21 1.63-.7.8-1.32 2.09-1.16 3.34 1.22.09 2.47-.62 3.25-1.5" />
                </svg>
                <span>下载 macOS 版</span>
              </a>
              <i aria-hidden="true"></i>
              <a
                href="https://github.com/SonnyHC/yuepiandazi-site/releases/download/desktop-v0.1.5/YuepianDazi-Windows-x64.exe"
                title="下载 Windows 版 · x64 · 0.1.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M2 2h9.35v9.35H2zm10.65 0H22v9.35h-9.35zM2 12.65h9.35V22H2zm10.65 0H22V22h-9.35z" />
                </svg>
                <span>下载 Windows 版</span>
              </a>
            </div>
          </div>
        </div>
        <LandingMotion
          className={styles.flow}
          interactionRef={interactionRef}
          reducedMotion={reduced}
          launching={launching}
        />
      </main>
      <div className={styles.veil} aria-hidden="true" />
    </div>
  );
}
