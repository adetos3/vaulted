"use client";

import { useState } from "react";

const ADDRESS = "0:b8332d7520f09d63b2b0499997f1ad50401fb30149730aa99baad4d327dddebe";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    await navigator.clipboard.writeText(ADDRESS);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Vaulted home">
          <span className="brand-mark">V</span>
          <span>VAULTED</span>
        </a>
        <div className="nav-links">
          <a href="#principles">Principles</a>
          <a href="#token">Token</a>
        </div>
        <a className="nav-button" href="#token">
          View VLTX <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Store of value on TON</div>
          <h1>Preserve wealth.<br /><em>Outlast noise.</em></h1>
          <p className="hero-lead">
            Vaulted is a scarce, long-term store of value built for the Telegram era.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#token">
              Explore the token <ArrowIcon />
            </a>
            <a className="text-button" href="#principles">
              Our principles <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="vault-stage" aria-label="Vaulted VLTX token mark">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="coin">
            <div className="coin-inner">
              <span className="coin-v">V</span>
              <span className="coin-sub">VLTX</span>
            </div>
          </div>
          <div className="stage-label stage-label-top">
            <span>NETWORK</span>
            <strong>TON</strong>
          </div>
          <div className="stage-label stage-label-bottom">
            <span>DESIGN</span>
            <strong>SCARCE</strong>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Vaulted principles">
        <div className="ticker-track">
          <span>SCARCITY</span><b>◆</b><span>LONGEVITY</span><b>◆</b>
          <span>SELF-CUSTODY</span><b>◆</b><span>TON NETWORK</span><b>◆</b>
          <span>SCARCITY</span><b>◆</b><span>LONGEVITY</span><b>◆</b>
          <span>SELF-CUSTODY</span><b>◆</b><span>TON NETWORK</span>
        </div>
      </section>

      <section className="principles shell" id="principles">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> Built differently</div>
            <h2>Value that<br />doesn&apos;t disappear.</h2>
          </div>
          <p>
            Vaulted is designed around the qualities that matter for
            preserving purchasing power across time.
          </p>
        </div>

        <div className="principle-grid">
          <article>
            <span className="card-number">01</span>
            <div className="card-icon scarcity-icon"><i /><i /><i /></div>
            <h3>Scarce by design</h3>
            <p>A finite asset model built to resist dilution and reward patient holders.</p>
          </article>
          <article>
            <span className="card-number">02</span>
            <div className="card-icon vault-icon"><i /></div>
            <h3>Vaulted for the long term</h3>
            <p>Purposefully aligned with holders who measure progress in years, not cycles.</p>
          </article>
          <article>
            <span className="card-number">03</span>
            <div className="card-icon network-icon"><i /><i /><i /><i /></div>
            <h3>Native to TON</h3>
            <p>Fast, transparent, and accessible across the Telegram ecosystem.</p>
          </article>
        </div>
      </section>

      <section className="token shell" id="token">
        <div className="token-panel">
          <div className="token-heading">
            <div className="token-logo">V</div>
            <div>
              <span>THE ASSET</span>
              <h2>VLTX</h2>
            </div>
          </div>
          <div className="token-details">
            <div>
              <span>NAME</span>
              <strong>Vaulted</strong>
            </div>
            <div>
              <span>SYMBOL</span>
              <strong>VLTX</strong>
            </div>
            <div>
              <span>NETWORK</span>
              <strong>TON</strong>
            </div>
          </div>
          <div className="address-row">
            <div>
              <span>MASTER ADDRESS</span>
              <code>{ADDRESS}</code>
            </div>
            <button type="button" onClick={copyAddress} aria-label="Copy token address">
              {copied ? "COPIED" : "COPY"}
            </button>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand" href="#">
          <span className="brand-mark">V</span>
          <span>VAULTED</span>
        </a>
        <p>Built for the Telegram era.</p>
        <span>© 2026 VAULTED</span>
      </footer>
    </main>
  );
}
