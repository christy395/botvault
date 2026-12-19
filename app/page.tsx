"use client";

import { useState } from "react";

const features = [
  { number: "01", title: "Keep your bots together", description: "Give each Discord bot its own profile, runtime choice and place in your workspace." },
  { number: "02", title: "Python or Node.js", description: "Use the runtime that fits your project. BotVault is being built around both." },
  { number: "03", title: "Useful controls", description: "A clear place for the everyday actions: starting, stopping, restarting and checking your bots." },
  { number: "04", title: "A closer eye on resources", description: "Node health and resource usage will help determine what can safely run on each server." },
  { number: "05", title: "Logs that make sense", description: "Find the output you need when a bot is starting up or something goes wrong." },
  { number: "06", title: "Room to grow", description: "The platform is designed to support more than one hosting node as demand grows." }
];

const steps = [
  ["01", "Make your workspace", "Create an account and open your BotVault dashboard."],
  ["02", "Add a bot", "Create a bot profile and choose Python or Node.js."],
  ["03", "Manage the project", "Use the dashboard to manage your bot as runner support becomes available."]
];

const specs = [
  ["Processor", "1 vCPU"],
  ["Memory", "2 GB RAM"],
  ["Storage", "30 GB NVMe"],
  ["System", "Ubuntu 24.04 LTS"],
  ["Region", "Asia"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="bvSite">
      <header className="bvHeader">
        <nav className="bvNav" aria-label="Main navigation">
          <a className="bvBrand" href="/" aria-label="BotVault home">
            <span className="bvBrandMark">B</span>
            <span>bot<span>vault</span></span>
          </a>
          <button className="bvMenuButton" type="button" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            <span /><span />
          </button>
          <div className={menuOpen ? "bvNavLinks bvNavOpen" : "bvNavLinks"}>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#infrastructure" onClick={closeMenu}>Infrastructure</a>
            <a className="bvNavCta" href="/dashboard" onClick={closeMenu}>Dashboard <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>

      <section className="bvHero">
        <div className="bvHeroInner">
          <div className="bvHeroCopy">
            <div className="bvEyebrow"><span className="bvEyebrowDot" /> MADE FOR DISCORD BOT BUILDERS</div>
            <h1>Less time managing.<br /><span>More time building.</span></h1>
            <p className="bvHeroText">BotVault is a straightforward home for your Discord bots. Keep your projects organised, choose your runtime and manage the things that keep your bots running.</p>
            <div className="bvHeroActions">
              <a className="bvButton bvButtonPrimary" href="/register">Create your account <span aria-hidden="true">→</span></a>
              <a className="bvButton bvButtonQuiet" href="#features">Take a look around</a>
            </div>
            <div className="bvHeroNote"><span>•</span> Early-stage platform. Hosting availability will be shown honestly in your dashboard.</div>
          </div>

          <div className="bvPreview" aria-label="Illustrative BotVault dashboard preview">
            <div className="bvPreviewTop">
              <div className="bvWindowDots"><i /><i /><i /></div>
              <span>BOTVAULT / WORKSPACE</span>
              <span className="bvPreviewLabel">PREVIEW</span>
            </div>
            <div className="bvPreviewContent">
              <div className="bvPreviewHeading">
                <div><span className="bvSmallLabel">YOUR WORKSPACE</span><h2>Everything in its place.</h2><p>A calmer way to look after your bots.</p></div>
                <div className="bvAvatar">BV</div>
              </div>
              <div className="bvPreviewStats">
                <div className="bvPreviewStat"><span>RUNTIME OPTIONS</span><strong>02</strong><small>Python and Node.js</small></div>
                <div className="bvPreviewStat"><span>BOT PROFILES</span><strong>—</strong><small>Your projects appear here</small></div>
              </div>
              <div className="bvPreviewSectionHead"><span>HOSTING NODE</span><span className="bvStatusPill"><i /> Setup in progress</span></div>
              <div className="bvPreviewNode">
                <div className="bvNodeIcon">⌘</div>
                <div className="bvNodeCopy"><strong>Asia · Starter node</strong><small>1 vCPU · 2 GB RAM · 30 GB NVMe</small></div>
                <span className="bvNodeState">Not connected</span>
              </div>
              <div className="bvPreviewFoot">Illustrative preview. Resource figures are the provisioned starter server specifications, not live usage.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bvIntroStrip" aria-label="Platform details">
        <div><strong>Python + Node.js</strong><span>Two familiar runtimes</span></div>
        <div><strong>One workspace</strong><span>Keep bot projects organised</span></div>
        <div><strong>Built to expand</strong><span>Additional nodes as needed</span></div>
      </section>

      <section id="features" className="bvSection">
        <div className="bvSectionHeader">
          <div className="bvEyebrow">WHAT WE'RE BUILDING</div>
          <h2>The useful stuff. Without the noise.</h2>
          <p>BotVault is focused on the parts of bot hosting people actually use: managing projects, understanding what is running and finding problems when they happen.</p>
        </div>
        <div className="bvFeatureGrid">
          {features.map(feature => <article className="bvFeature" key={feature.number}><span className="bvFeatureNumber">{feature.number}</span><h3>{feature.title}</h3><p>{feature.description}</p></article>)}
        </div>
      </section>

      <section id="how-it-works" className="bvHowSection">
        <div className="bvSection bvHowInner">
          <div className="bvSectionHeader"><div className="bvEyebrow">GETTING STARTED</div><h2>A simple place to start.</h2><p>The dashboard is the starting point. Running bots depends on the hosting runner being connected and ready.</p></div>
          <div className="bvSteps">
            {steps.map(([number, title, description]) => <article className="bvStep" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>

      <section id="infrastructure" className="bvSection">
        <div className="bvInfraCard">
          <div className="bvInfraIntro">
            <div className="bvEyebrow">THE FIRST HOSTING NODE</div>
            <h2>A small start. Built to grow.</h2>
            <p>BotVault's first server has been provisioned in Asia. We're bringing the runner and monitoring online before treating it as available hosting capacity.</p>
            <span className="bvInfraStatus"><i /> Provisioned · connection setup in progress</span>
          </div>
          <div className="bvSpecs">
            {specs.map(([label, value]) => <div className="bvSpec" key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
        </div>
      </section>

      <section id="pricing" className="bvSection bvPricingSection">
        <div className="bvPricingCard">
          <div className="bvPricingCopy"><div className="bvEyebrow">PRICING</div><h2>Start without a bill.</h2><p>BotVault is being developed with a free starting plan. Actual hosting limits will be based on available server resources, not an arbitrary bot count.</p></div>
          <div className="bvPrice"><strong>₹0</strong><span>Starting plan</span><a className="bvButton bvButtonPrimary" href="/register">Create an account <span aria-hidden="true">→</span></a></div>
          <ul className="bvPlanList"><li>Free account and bot profiles</li><li>Python and Node.js options</li><li>Dashboard-based bot management</li><li>Capacity based on real resources</li></ul>
        </div>
      </section>

      <section className="bvSection bvFaqSection">
        <div className="bvSectionHeader"><div className="bvEyebrow">A FEW DETAILS</div><h2>Questions, answered.</h2></div>
        <div className="bvFaqList">
          <details><summary>Can I host Python and Node.js bots?</summary><p>BotVault is being built to support both. The matching runtime must be available on a connected hosting node.</p></details>
          <details><summary>Are bots running on the first server yet?</summary><p>The starter VPS has been provisioned. The runner still needs to be connected and checked before it can accept bot workloads.</p></details>
          <details><summary>How many bots can the server run?</summary><p>There isn't a reliable fixed number. It depends on each bot's memory and CPU use, so BotVault will need to measure real workloads and keep spare capacity.</p></details>
          <details><summary>Does BotVault use my Discord bot token?</summary><p>A bot token is a secret credential. Only enter it through the official BotVault dashboard, and never share it in support chats or public messages.</p></details>
        </div>
      </section>

      <footer className="bvFooter">
        <a className="bvBrand" href="/"><span className="bvBrandMark">B</span><span>bot<span>vault</span></span></a>
        <p>Built for people who build bots.</p>
        <span>© 2026 BotVault</span>
      </footer>
    </main>
  );
}
