"use client"; // 👈 IMPORTANT (App Router)

import { useEffect } from "react";
import LocomotiveScroll from "locomotive-scroll";
import Hero from "../components/Hero";
import Page2 from "../components/Page2";
import Page3 from "../components/Page3";
import Page4 from "../components/Page4";
import Page5 from "../components/Page5";
import Page6 from "../components/Page6";
import Page7 from "../components/Page7";
import Page8 from "../components/Page8";
import Page9 from "../components/Page9";
import Page10 from "../components/Page10";
import Page13 from "../components/Page13";

export default function Home() {
  useEffect(() => {
    const scroll = new LocomotiveScroll();

    return () => {
      scroll.destroy();
    };
  }, []);

  return (
    <main className="relative overflow-hidden bg-[#1137ca]">
      <Hero/>
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Page6 />
      <Page7 />
      <Page8 />
      <Page9 />
      <Page10 />
      <Page13 />
    </main>
  );
}