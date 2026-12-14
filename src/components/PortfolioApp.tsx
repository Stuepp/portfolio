"use client";

import { LocaleProvider } from "./LocaleContext";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Projects } from "./Projects";
import { Experience } from "./Experience";
import { Stack } from "./Stack";
import { Footer } from "./Footer";

export function PortfolioApp() {
  return (
    <LocaleProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Stack />
        </main>
        <Footer />
      </div>
    </LocaleProvider>
  );
}
