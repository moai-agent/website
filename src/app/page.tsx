import HeroMoai from "@/components/Landing/HeroMoai";
import HeroTagline from "@/components/Landing/HeroTagline";
import SectionDots from "@/components/Landing/SectionDots";
import "@/components/Landing/landing.css";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={down ? { transform: "rotate(90deg)" } : undefined}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="landing">
      <SectionDots />

      <header className="topbar">
        <span className="topbar-name">moai-agent</span>
        <a href="#vision-mission" className="topbar-link">
          Vision &amp; mission
        </a>
      </header>

      <main>
        <section className="hero" id="top">
          <HeroMoai />
          <div className="hero-text">
            <h1 className="hero-mark glitch-container glitch-rgb" data-text="ahu">
              ahu
            </h1>
            <HeroTagline />
            <p className="hero-status">Closed beta · Coming soon</p>
          </div>
          <a href="#vision-mission" className="hero-cue">
            Vision &amp; mission
            <Arrow down />
          </a>
        </section>

        <section className="vision" id="vision-mission" aria-labelledby="vision-heading">
          <h2 id="vision-heading">Vision &amp; mission</h2>
          <h3>Design Principles:</h3>
          <ol>
            <li>Frontier Labs and their stock harnesses will always be the best agentic platforms.</li>
            <li>Expertise in multiple agentic platforms and with agentic design patterns creates highest job security.</li>
            <li>Economic use of personal plan&apos;s accross multiple providers</li>
            <li>Protecting myself from context drift and authentication / account changes</li>
            <li>MCP &amp; Skills are moving too quickly to be considered in isolation</li>
          </ol>
        </section>
      </main>

      <footer className="footer">
        <span>moai-agent</span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
