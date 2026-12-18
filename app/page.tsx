"use client";

import { useState } from "react";

const features = [
  {
    number: "01",
    title: "Private bot profiles",
    description: "Keep each bot's settings, runtime choice and account records in its own dedicated profile."
  },
  {
    number: "02",
    title: "Python and Node.js",
    description: "Choose the runtime profile that matches the bot you are connecting."
  },
  {
    number: "03",
    title: "Protected credentials",
    description: "Bot tokens are validated before saving and encrypted in the web database."
  },
  {
    number: "04",
    title: "Simple bot controls",
    description: "Manage supported bot processes with start, stop, restart and status controls."
  },
  {
    number: "05",
    title: "Command builder",
    description: "Configure simple prefix commands for bots connected to the BotVault runner."
  },
  {
    number: "06",
    title: "Node-aware capacity",
    description: "Infrastructure monitoring is being prepared so capacity can be based on real node resources."
  }
];

const steps = [
  ["01", "Create your account", "Open your BotVault workspace and set up your account."],
  ["02", "Connect a bot", "Add a bot profile and validate its Discord bot token."],
  ["03", "Manage in one place", "Use the dashboard and supported controls to manage your bot."]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main className="bvSite">
      <header className="bvHeader">
        <nav className="bvNav" aria-label="Main navigation">
          <a className="bvBrand" href="/" aria-label="BotVault home">
            <span className="bvBrandMark">B</span>
            <span>bot<span>vault</span></span>
          </a>

          <button
            className="bvMenuButton"
            type="button"
            onClick={() => setMenuOpen(value => !value)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>

          <div className={menuOpen ? "bvNavLinks bvNavOpen" : "bvNavLinks"}>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#pricing" onClick={closeMenu}>Pricing</a>
            <a className="bvNavCta" href="/dashboard" onClick={closeMenu}>Open dashboard <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>

      <section className="bvHero">
        <div className="bvHeroInner">
          <div className="bvHeroCopy">
            <div className="bvEyebrow"><span className="bvEyebrowDot" /> DISCORD BOT MANAGEMENT</div>
            <h1>Your bots.<br /><span>One simple home.</span></h1>
            <p className="bvHeroText">
              Connect and manage your Discord bots from one clear control panel.
              No clutter. Just the tools you need to look after your projects.
            </p>
            <div className="bvHeroActions">
              <a className="bvButton bvButtonPrimary" href="/dashboard">Get started <span aria-hidden="true">→</span></a>
              <a className="bvButton bvButtonQuiet" href="#features">Explore features</a>
            </div>
            <div className="bvHeroNote"><span>✓</span> Free to get started. Hosting capacity depends on available resources.</div>
          </div>

          <div className="bvPreview" aria-label="Illustrative BotVault dashboard preview">
            <div className="bvPreviewTop">
              <div className="bvWindowDots"><i /><i /><i /></div>
              <span>YOUR WORKSPACE</span>
              <span className="bvPreviewLabel">PRODUCT PREVIEW</span>
            </div>
            <div className="bvPreviewContent">
              <div className="bvPreviewHeading">
                <div>
                  <span className="bvSmallLabel">OVERVIEW</span>
                  <h2>Welcome to BotVault</h2>
                  <p>Your bots, all in one place.</p>
                </div>
                <div className="bvAvatar">BV</div>
              </div>

              <div className="bvPreviewStats">
                <div className="bvPreviewStat">
                  <span>BOT PROFILES</span>
                  <strong>—</strong>
                  <small>Connect your first bot</small>
                </div>
                <div className="bvPreviewStat">
                  <span>RUNTIMES</span>
                  <strong>02</strong>
                  <small>Python and Node.js</small>
                </div>
              </div>

              <div className="bvPreviewSectionHead">
                <span>INFRASTRUCTURE</span>
                <span className="bvStatusPill"><i /> Setup required</span>
              </div>
              <div className="bvPreviewNode">
                <div className="bvNodeIcon">⌘</div>
                <div className="bvNodeCopy">
                  <strong>Hosting runner</strong>
                  <small>Connect a node to run bot processes</small>
                </div>
                <span className="bvNodeState">Not connected</span>
              </div>
              <div className="bvPreviewFoot">Illustrative interface · Live resource data appears after a node is connected.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bvIntroStrip" aria-label="Platform highlights">
        <div><strong>One dashboard</strong><span>for your bot projects</span></div>
        <div><strong>Two runtimes</strong><span>Python and Node.js</span></div>
        <div><strong>Capacity-aware</strong><span>designed to scale with nodes</span></div>
      </section>

      <section id="features" className="bvSection">
        <div className="bvSectionHeader">
          <div className="bvEyebrow">THE PLATFORM</div>
          <h2>The essentials, in one place.</h2>
          <p>BotVault keeps everyday bot management straightforward, with infrastructure features built around real server capacity.</p>
        </div>
        <div className="bvFeatureGrid">
          {features.map(feature => (
            <article className="bvFeature" key={feature.number}>
              <span className="bvFeatureNumber">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bvHowSection">
        <div className="bvSection bvHowInner">
          <div className="bvSectionHeader">
            <div className="bvEyebrow">GETTING STARTED</div>
            <h2>From account to control panel.</h2>
            <p>A simple workflow to organise your bots. Actual process hosting requires an active, connected runner.</p>
          </div>
          <div className="bvSteps">
            {steps.map(([number, title, description]) => (
              <article className="bvStep" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bvSection bvPricingSection">
        <div className="bvPricingCard">
          <div className="bvPricingCopy">
            <div className="bvEyebrow">STRAIGHTFORWARD PRICING</div>
            <h2>Start for free.</h2>
            <p>Create an account and organise your bot profiles without a subscription. Available hosting capacity is based on the nodes connected to BotVault.</p>
          </div>
          <div className="bvPrice">
            <strong>₹0</strong>
            <span>Free plan</span>
            <a className="bvButton bvButtonPrimary" href="/register">Create an account <span aria-hidden="true">→</span></a>
          </div>
          <ul className="bvPlanList">
            <li>Free account and bot profiles</li>
            <li>Python and Node.js runtime selection</li>
            <li>Bot controls for supported runner features</li>
            <li>Encrypted token storage</li>
            <li>Usage subject to available node capacity</li>
          </ul>
        </div>
      </section>

      <section className="bvSection bvFaqSection">
        <div className="bvSectionHeader">
          <div className="bvEyebrow">GOOD TO KNOW</div>
          <h2>A few common questions.</h2>
        </div>
        <div className="bvFaqList">
          <details>
            <summary>Is BotVault free?</summary>
            <p>BotVault offers a free plan. Hosting capacity and availability depend on the resources and limits of the nodes connected to the platform.</p>
          </details>
          <details>
            <summary>Where do my Discord bots run?</summary>
            <p>The website is the control panel. Bot processes run on a separate Linux hosting runner. A runner must be connected and configured before bots can run continuously.</p>
          </details>
          <details>
            <summary>Can I use Python and Node.js?</summary>
            <p>Bot profiles currently offer Python and Node.js runtime choices. The runner must have the matching runtime configured for the selected bot.</p>
          </details>
          <details>
            <summary>How is my Discord token handled?</summary>
            <p>BotVault validates tokens before saving and encrypts stored credentials in the web database. Never share your token with anyone or paste it into public messages.</p>
          </details>
        </div>
      </section>

      <footer className="bvFooter">
        <a className="bvBrand" href="/">
          <span className="bvBrandMark">B</span>
          <span>bot<span>vault</span></span>
        </a>
        <p>Simple tools for managing Discord bots.</p>
        <span>© 2026 BotVault</span>
      </footer>
    </main>
  );
}
