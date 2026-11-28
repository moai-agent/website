import HeroMoai from "@/components/Landing/HeroMoai";
import HeroTagline from "@/components/Landing/HeroTagline";
import SectionDots from "@/components/Landing/SectionDots";
import Network from "@/components/Landing/Network";
import Steps from "@/components/Landing/Steps";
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
        <a href="#session" className="topbar-link">
          Explore ahu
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
          <a href="#session" className="hero-cue">
            Watch a session
            <Arrow down />
          </a>
        </section>

        <div id="session">
          <Steps />
        </div>

        <section className="step step--wide" id="plugins" aria-labelledby="plugins-heading">
          <div className="step-copy">
            <h2 id="plugins-heading">Small core. Optional integrations.</h2>
            <p>
              Ahu v0.11 keeps harness coordination, task state,
              Git worktrees, MCP, and evaluation in ahu. Run agents in your current
              terminal or headless. Optional integrations support cmux terminal
              workspaces and GitHub issue workflows. Neither service is required.
            </p>
            <p>
              Skills use existing CLIs; executable plugins provide structured integrations.
              Worktrees separate changes; they are not security sandboxes.
              Enabled plugins run as local code with your user’s access.
            </p>
          </div>
        </section>

        <Network />

        <section className="close" id="about" aria-labelledby="close-heading">
          <h2 id="close-heading">Closed beta. Coming soon.</h2>
          <p className="close-needs">
            Ahu is in closed beta. Public access is coming soon. Explore a preview of repository-defined agents and coordinated work.
          </p>
          <a href="#session" className="close-link">Explore the session</a>
        </section>
      </main>

      <footer className="footer">
        <span>moai-agent</span>
        <span>Terminal sessions are illustrative.</span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
