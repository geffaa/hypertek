import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SECTION_IDS = [
  "executive-summary",
  "three-worlds",
  "technology",
  "nfa",
  "hyperbucks",
  "marketplace",
  "roadmap",
  "conclusion",
];

// Keep the download hidden until a final PDF with the current wording is
// placed at frontend/public/whitepaper.pdf (the old one was removed on purpose).
const PDF_DOWNLOAD_ENABLED = false;

function SectionHeading({ number, title }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="text-[#002AA8] font-[Goldman] text-4xl font-bold leading-none opacity-60 select-none">
        {number}
      </span>
      <h2 className="font-[Goldman] text-2xl md:text-3xl font-bold text-white">{title}</h2>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl p-6 ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {children}
    </div>
  );
}

function WorldCard({ title, genre, tagline, color, features }) {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4"
      style={{
        background: `linear-gradient(135deg, ${color}18 0%, rgba(0,0,0,0.2) 100%)`,
        border: `1px solid ${color}40`,
      }}
    >
      <h3 className="font-[Goldman] text-xl font-bold text-white">{title}</h3>
      <p className="text-xs font-semibold tracking-widest uppercase" style={{ color }}>{genre}</p>
      <p className="text-white/70 text-sm leading-relaxed">{tagline}</p>
      <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mt-2">Planned features</p>
      <ul className="space-y-2">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-white/60">
            <span className="mt-0.5 shrink-0" style={{ color }}>▸</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RarityBadge({ tier, color, dropRate, reserve, bonuses }) {
  const { t } = useTranslation();
  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-1"
      style={{ background: "rgba(0,0,0,0.3)", border: `1px solid ${color}50` }}
    >
      <span className="font-semibold text-sm" style={{ color }}>{tier}</span>
      <span className="text-white/50 text-xs">{t("whitepaper.dropRate")}: {dropRate}</span>
      <span className="text-white/80 text-xs font-semibold">{t("whitepaper.reserve")}: {reserve}</span>
      <span className="text-white/50 text-xs">{bonuses}</span>
    </div>
  );
}

function RoadmapPhase({ phase, title, period, items, done = false }) {
  const { t } = useTranslation();
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          style={{
            background: done ? "#002AA8" : "rgba(0,42,168,0.2)",
            border: `2px solid ${done ? "#002AA8" : "rgba(0,42,168,0.4)"}`,
            color: "white",
          }}
        >
          {done ? "✓" : phase}
        </div>
        <div className="w-0.5 flex-1 mt-2" style={{ background: "rgba(0,42,168,0.3)" }} />
      </div>
      <div className="pb-10 flex-1">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-[Goldman] font-bold text-white">{title}</span>
          {done && (
            <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(0,42,168,0.3)", color: "#60a5fa" }}>
              {t("whitepaper.completed")}
            </span>
          )}
        </div>
        <p className="text-white/40 text-xs mb-3">{period}</p>
        <ul className="space-y-1.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-white/60">
              <span className="mt-1 w-1 h-1 rounded-full shrink-0 bg-blue-500" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function WhitepaperPage() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState("executive-summary");
  const [tocOpen, setTocOpen] = useState(false);

  const sections = SECTION_IDS.map(id => ({ id, label: t(`whitepaper.sections.${id}`) }));

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - 60) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }
      const offset = window.scrollY + 140;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= offset) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
    }
    setTocOpen(false);
  };

  return (
    <div className="min-h-screen text-white mt-12">

      {/* ── Mobile TOC toggle ── */}
      <div className="lg:hidden sticky top-[68px] z-40 px-4 py-3" style={{ background: "rgba(0,8,32,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <button onClick={() => setTocOpen(!tocOpen)} className="flex items-center gap-2 text-sm font-semibold text-white/70">
          <span>☰</span> {t("whitepaper.contents")}
        </button>
        {tocOpen && (
          <div className="mt-3 flex flex-col gap-1">
            {sections.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)} className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === id ? "text-white bg-blue-900/40" : "text-white/50 hover:text-white"}`}>
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className="flex items-start">

        <aside
          className="hidden lg:flex flex-col shrink-0 w-[260px] sidebar-custom-scroll"
          style={{
            position: "sticky",
            top: 68,
            alignSelf: "flex-start",
            height: "calc(100vh - 68px)",
            overflowY: "auto",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            padding: "32px 20px",
          }}
        >
          <p className="text-white/30 text-xs font-semibold tracking-[0.2em] uppercase mb-4">{t("whitepaper.contents")}</p>
          <nav className="flex flex-col gap-1">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 font-medium ${
                  activeSection === id
                    ? "text-white bg-blue-900/40 border-l-2 border-blue-500 pl-2"
                    : "text-white/40 hover:text-white/70"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
          {PDF_DOWNLOAD_ENABLED && <div className="mt-6">
            <a
              href="/whitepaper.pdf"
              download="Hyper Tek-Whitepaper.pdf"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-300 border border-white/20 hover:border-white/40"
              style={{ background: "#002AA8" }}
            >
              {t("whitepaper.download")}
            </a>
          </div>}
        </aside>

        {/* Main content */}
        <main className="flex-1 px-8 lg:px-16 py-16 space-y-24">

          {/* ── 01 Executive Summary ── */}
          <section id="executive-summary" className="pt-2">
            <SectionHeading number="01" title="Executive Summary" />

            <Card className="mb-6">
              <h3 className="font-semibold text-lg text-white mb-3">The Gaming Industry at a Crossroads</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-3">
                The global gaming industry has expanded considerably, now exceeding a market valuation of <strong className="text-white">$188 billion</strong> and encompassing more than <strong className="text-white">3.6 billion players</strong> worldwide as of 2025. Despite robust growth, the sector continues to confront persistent challenges, most notably the loss of time, expertise, and purchases by players when transitioning between games.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                On average, gamers devote more than <strong className="text-white">8.5 hours per week</strong> to gameplay, frequently spending hundreds or thousands of hours in individual titles. Nevertheless, server closures or sequels often render accumulated characters, achievements, and purchased digital items obsolete.
              </p>
            </Card>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                { title: "Blockchain Gaming Failed", body: "After reaching a peak of $5B in NFT gaming sales in 2021, the sector experienced a decline of over 90%. Most blockchain games prioritised cryptocurrency mechanics at the expense of substantive gameplay." },
                { title: "Pay-to-Win Problem", body: "More than 60% of gamers report frustration with pay-to-win models." },
                { title: "Closed Ecosystems", body: "Established companies like Sony, Microsoft, and Nintendo maintain closed ecosystems, restricting item transferability and confining players' purchases to individual game titles." },
                { title: "The Solution: Hyper Tek", body: "A proposed 3-in-1 interconnected gaming universe, in development on Unreal Engine 5 with planned cross-platform support, fair-play design, and NFA/NFC/NFTs with a Programmatic Trade-In Value." },
              ].map(({ title, body }) => (
                <Card key={title}>
                  <h4 className="font-semibold text-white text-sm mb-2">{title}</h4>
                  <p className="text-white/55 text-sm leading-relaxed">{body}</p>
                </Card>
              ))}
            </div>

            <Card>
              <h3 className="font-semibold text-white mb-4">Enter Hyper Tek</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Hyper Tek is a proposed 3-in-1 interconnected gaming universe where strategy, racing, and exploration are planned as distinct experiences within a unified ecosystem. In development on Unreal Engine 5 with planned cross-platform support, your character, items, and progression may flow between three immersive worlds, subject to final game development and game rules.
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { name: "Overlord Realm", desc: "Proposed MMORTS: players may command alien civilisations, build colonies, and wage strategic warfare" },
                  { name: "Hyper Racing 100", desc: "Proposed futuristic racing simulator: players may build anti-gravity vehicles and manage racing teams" },
                  { name: "Hyper Quest 100", desc: "Proposed RPG exploration: players may pilot customisable ships, accept delivery contracts, and explore alien worlds" },
                ].map(({ name, desc }) => (
                  <div key={name} className="rounded-xl p-4" style={{ background: "rgba(0,42,168,0.15)", border: "1px solid rgba(0,42,168,0.3)" }}>
                    <p className="font-semibold text-blue-300 text-sm mb-1">{name}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          {/* ── 02 Three Worlds ── */}
          <section id="three-worlds" className="pt-2">
            <SectionHeading number="02" title="The Three Worlds" />

            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Hyper Tek isn't planned as just one game. It's a proposed interconnected universe where three distinct gaming experiences may share a unified foundation. Each planned game is designed to offer unique gameplay while contributing to your overall progression. Everything described below is proposed and subject to final game development and game rules.
            </p>

            <div className="grid md:grid-cols-3 gap-5 mb-8">
              <WorldCard
                title="Overlord Realm"
                genre="MMORTS"
                color="#3b82f6"
                tagline="Players may command one of seven proposed alien civilisations, each with planned unique bonuses. Your journey is planned to begin with a crashed spaceship on a hostile planet."
                features={[
                  "7 civilisations to command",
                  "Land bases up to Grade A (+40% production)",
                  "Research 8+ tech categories, 20–25 levels each",
                  "Colonies (guilds) up to 80 members",
                  "Bi-weekly Hammerong invasion events",
                ]}
              />
              <WorldCard
                title="Hyper Racing 100"
                genre="Racing Simulator"
                color="#f59e0b"
                tagline="Planned to combine Gran Turismo's depth with futuristic anti-gravity racing. Your garage may live in the lower deck of your Quest Runner spaceship."
                features={[
                  "Anti-gravity hover vehicles",
                  "8 tech skill categories, 20–25 levels each",
                  "Legendary team specialist NFAs",
                  "Exotic circuits: Zero-G Asteroid Field, Plasma Storm Track",
                  "Amateur → Semi-Pro → Professional leagues",
                ]}
              />
              <WorldCard
                title="Hyper Quest 100"
                genre="RPG Exploration"
                color="#10b981"
                tagline="Your Quest Runner may become a fully functional spaceship. Players may accept delivery contracts, navigate the lawless Dead Zone, and mine asteroids for rare materials."
                features={[
                  "7 off-world planets to explore",
                  "Pirate encounters (PvP in Dead Zone)",
                  "Asteroid mining for rare materials",
                  "Player-run trading posts",
                  "Space sectors on 8 planets",
                ]}
              />
            </div>

            <Card>
              <h3 className="font-semibold text-white mb-4">The Interconnected Universe</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">
                    Hyper Tek's three planned games are designed to share a unified player profile and item database. This isn't superficial. It's planned as deep mechanical integration.
                  </p>
                  <div className="space-y-3">
                    {[
                      { label: "Shared Resources", body: "Materials mined in Overlord (Furuseth Crystals, rare minerals) may be the resources needed for vehicle upgrades in Racing and ship defences in Hyper Quest." },
                      { label: "Unified Progression", body: "Your character level and XP may persist across all three worlds. For example, reaching Level 15 in Racing could unlock new ship capabilities." },
                      { label: "Cross-Game NFAs", body: "A Legendary Fuel Specialist may provide +30% fuel efficiency in Overlord, +25% tank capacity in Racing, and +20% thruster efficiency in Quest, subject to final game rules." },
                    ].map(({ label, body }) => (
                      <div key={label}>
                        <p className="text-blue-300 text-xs font-semibold mb-1">{label}</p>
                        <p className="text-white/50 text-xs leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-5" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-3">Proposed Resource Flow</p>
                  {[
                    { step: "Overlord Realm", action: "Mine rare minerals" },
                    { step: "Hyper Quest", action: "Refine into advanced alloys" },
                    { step: "Hyper Racing", action: "Craft lightweight body panels" },
                    { step: "All Games", action: "Improved performance everywhere" },
                  ].map(({ step, action }, i, arr) => (
                    <div key={step} className="flex items-center gap-3 mb-2">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        {i < arr.length - 1 && <div className="w-0.5 h-5 bg-blue-900" />}
                      </div>
                      <div>
                        <span className="text-blue-300 text-xs font-semibold">{step}</span>
                        <span className="text-white/40 text-xs"> → {action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="mt-6">
              <Card>
                <h3 className="font-semibold text-white mb-3">Game Lore & Setting</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  In the year 2117, humanity discovered that reality exists as parallel layers: digital matrices woven into the fabric of spacetime. The Hyper Tek Project opened portals to seven alien civilisations: the <em className="text-blue-300">Avian Defenders</em>, the <em className="text-blue-300">Crystalline Architects</em>, the <em className="text-blue-300">Nomadic Engineers</em>, the <em className="text-blue-300">Celestial Scholars</em>, the <em className="text-blue-300">Volcanic Forgers</em>, the <em className="text-blue-300">Aquatic Navigators</em>, and the <em className="text-blue-300">Ethereal Mystics</em>.
                </p>
                <p className="text-white/60 text-sm leading-relaxed mt-3">
                  You are an Overlord piloting an advanced spacecraft through a portal jump, but something went wrong. You are stranded. You are resourceful. <strong className="text-white">Build your empire. Master your vehicle. Explore the unknown. And perhaps, one day, find your way home.</strong>
                </p>
              </Card>
            </div>
          </section>

          {/* ── 03 Technology ── */}
          <section id="technology" className="pt-2">
            <SectionHeading number="03" title="Technology" />

            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <Card>
                <h3 className="font-semibold text-white mb-3">Unreal Engine 5</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-3">
                  Hyper Tek is in development on Unreal Engine 5, which provides photorealistic graphics via Nanite virtualised geometry and Lumen global illumination. A single codebase is planned to deploy across PC, PlayStation 5, Xbox Series X/S, iOS, Android, and VR headsets.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["PC (Win/Mac/Linux)", "PS5 / Xbox Series X", "iOS / Android", "Meta Quest / PSVR2"].map((p) => (
                    <span key={p} className="text-xs px-2 py-1 rounded-full text-blue-300" style={{ background: "rgba(0,42,168,0.25)", border: "1px solid rgba(0,42,168,0.4)" }}>{p}</span>
                  ))}
                </div>
              </Card>
              <Card>
                <h3 className="font-semibold text-white mb-3">Planned Cloud Infrastructure (AWS)</h3>
                <ul className="space-y-2 text-sm text-white/60">
                  <li><span className="text-white/80">EC2 Compute</span>: Auto-scaling instances by player demand</li>
                  <li><span className="text-white/80">RDS PostgreSQL</span>: Multi-region replication</li>
                  <li><span className="text-white/80">ElastiCache Redis</span>: Real-time leaderboards & listings</li>
                  <li><span className="text-white/80">S3 + CloudFront</span>: Global content delivery</li>
                  <li><span className="text-white/80">Kubernetes</span>: Containerised service orchestration</li>
                </ul>
                <p className="text-white/40 text-xs mt-3">Design target: 100,000+ simultaneous players per region • &lt;50ms latency</p>
              </Card>
            </div>

            <Card className="mb-6">
              <h3 className="font-semibold text-white mb-4">Blockchain Integration</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Hyper Tek uses blockchain for a specific, valuable purpose: establishing demonstrable ownership of rare in-game items. Players never need to understand blockchain to enjoy the game; standard email/password accounts work seamlessly.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { name: "NFA Contract", desc: "ERC-721 standard defining each NFA's unique properties, ownership, and transfer rules" },
                  { name: "Marketplace Contract", desc: "Handles auction listings, bids, purchases, and commission payments" },
                  { name: "Trade-In Escrow Contract", desc: "Holds each item's trade-in allocation and returns it on the Tiered Loyalty Return Schedule when the item is traded in" },
                ].map(({ name, desc }) => (
                  <div key={name} className="rounded-xl p-4" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="text-blue-300 text-xs font-semibold mb-2">{name}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-4">Contracts are planned to be open-source and independently audited before launch.</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-white mb-4">Planned Security & Anti-Cheat</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Server-Side Validation", body: "All critical game actions are planned to be calculated on servers: combat results, resource generation, marketplace transactions. This is designed so players cannot manipulate outcomes." },
                  { label: "BattleEye Integration", body: "Planned: industry-standard anti-cheat (used by Rainbow Six Siege, PUBG, Fortnite) to detect memory injection and manipulation." },
                  { label: "DDoS Protection", body: "Planned: Cloudflare enterprise infrastructure with automatic mitigation within seconds of detection, designed for 24/7 uptime." },
                  { label: "Data Privacy", body: "Designed for GDPR & COPPA compliance. TLS 1.3 transmission, AES-256 storage, with planned third-party security audits and a planned bug bounty program." },
                ].map(({ label, body }) => (
                  <div key={label}>
                    <p className="text-white/80 text-sm font-semibold mb-1">{label}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          {/* ── 04 NFAs ── */}
          <section id="nfa" className="pt-2">
            <SectionHeading number="04" title="Non-Fungible Articles (NFAs)" />

            <Card className="mb-6">
              <h3 className="font-semibold text-white mb-3">True Ownership with a Programmatic Trade-In Value</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                NFAs are Hyper Tek's answer to one of blockchain gaming's core problems: collectibles with no use. Every Hyper Tek NFA lists in-game bonuses, which may apply if the games are released, and carries a <strong className="text-white">Programmatic Trade-In Value</strong> held in an on-chain escrow.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: "In-Game Utility", body: "Bonuses and statistical advantages that may apply across the planned games" },
                  { label: "Player Trading", body: "Freely tradeable between players on the marketplace, at prices players set" },
                  { label: "Trade-In Value", body: "An allocation held in escrow for the item, returned on the Tiered Loyalty Return Schedule when the item is traded in" },
                ].map(({ label, body }) => (
                  <div key={label} className="rounded-xl p-4 text-center" style={{ background: "rgba(0,42,168,0.12)", border: "1px solid rgba(0,42,168,0.25)" }}>
                    <p className="text-blue-300 text-sm font-semibold mb-2">{label}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{body}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="mb-6">
              <h3 className="font-semibold text-white mb-4">The Item Loyalty Program</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Each eligible item has its own <strong className="text-white">Item Reserve</strong>, an allocation held in an on-chain escrow and set aside as a percentage of the item's sales. The owner may trade the item in at any time: the item is surrendered and recycled back into the game, and the owner receives an amount set by the Tiered Loyalty Return Schedule. The amount returned is always less than the amount allocated, so this is a product recycling feature, and not a proposed investment strategy.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-3">How the Allocation Is Built</p>
                  <ul className="space-y-1.5">
                    {[
                      "Up to 70% of sale price when a user lists their own item",
                      "Up to 90% of sale price when Hyper Tek 100 lists an item",
                      "A further 5% of every later resale added to that item's allocation",
                      "Held in USDC in an escrow smart contract on Base",
                    ].map((s) => (
                      <li key={s} className="text-sm text-white/50 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />{s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-3">Tiered Loyalty Return Schedule</p>
                  <ul className="space-y-1.5">
                    {[
                      "80% of the allocation in year one, rising to 97% from year five",
                      "The retained part is never returned, so the owner always gets back less",
                      "No interest or yield ever accrues on the allocation",
                      "An owner may withdraw 45% early, once per item, without giving up the item",
                      "No withdrawal function exists for Hyper Tek 100, and anyone can verify the escrow on-chain",
                    ].map((s) => (
                      <li key={s} className="text-sm text-white/50 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-green-500 shrink-0" />{s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="font-semibold text-white mb-4">NFAs vs. Traditional NFTs</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left text-white/30 text-xs font-semibold py-2 pr-4">Feature</th>
                      <th className="text-left text-white/30 text-xs font-semibold py-2 pr-4">Traditional NFTs</th>
                      <th className="text-left text-blue-300 text-xs font-semibold py-2">Hyper Tek NFAs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      ["Trade-In", "None", "Programmatic Trade-In Value, 80% up to 97% of the allocation"],
                      ["Utility", "Often purely decorative", "In-game bonuses that may apply if the games are released"],
                      ["Exit Option", "Dependent on finding buyers", "Trade in at any time via the escrow"],
                      ["Acquisition", "Usually direct purchase", "Packages, the marketplace, or in-game events"],
                      ["Transaction Fees", "$10–100+ (Ethereum gas)", "Low network fees on Base"],
                    ].map(([feature, nft, nfa]) => (
                      <tr key={feature}>
                        <td className="py-2.5 pr-4 text-white/50 font-medium">{feature}</td>
                        <td className="py-2.5 pr-4 text-white/35">{nft}</td>
                        <td className="py-2.5 text-blue-300">{nfa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </section>

          {/* ── 05 Gems ── */}
          <section id="hyperbucks" className="pt-2">
            <SectionHeading number="05" title="Gems" />

            <Card className="mb-6">
              <h3 className="font-semibold text-white mb-3">What Are Gems?</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Gems are an in-game consumable. Players may buy Gems and use them for planned in-game purchases. Gems are not a currency: they cannot be cashed out, exchanged for money, or given out as rewards for playing.
              </p>
              <ul className="space-y-1.5">
                {[
                  "Bought with a card or USDC",
                  "Used for in-game purchases, packages and items",
                  "No cash-out and no conversion back to money",
                  "In-game rewards for quests, events and letting are separate from Gems",
                ].map((s) => (
                  <li key={s} className="text-sm text-white/50 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />{s}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          {/* ── 06 Marketplace ── */}
          <section id="marketplace" className="pt-2">
            <SectionHeading number="06" title="Marketplace" />

            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <Card>
                <h3 className="font-semibold text-white mb-3">First Sale</h3>
                <ul className="space-y-3">
                  {[
                    { name: "User-listed item", desc: "92% minus the seller's chosen trade-in percentage (20–70%) to the seller, the trade-in share to the item's escrow, 8% to Hyper Tek 100" },
                    { name: "Hyper Tek 100-listed item", desc: "Trade-in percentage (35–90%, platform-chosen) to the item's escrow, the rest to Hyper Tek 100 as seller" },
                  ].map(({ name, desc }) => (
                    <li key={name}>
                      <p className="text-blue-300 text-sm font-semibold">{name}</p>
                      <p className="text-white/50 text-xs">{desc}</p>
                    </li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h3 className="font-semibold text-white mb-3">Resale (Second Sale Onward)</h3>
                <div className="space-y-2">
                  {[
                    { label: "Seller", rate: "86%" },
                    { label: "Item Trade-In Allocation", rate: "5%" },
                    { label: "Original Artist", rate: "2%" },
                    { label: "Hyper Tek 100", rate: "7%" },
                  ].map(({ label, rate }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-white/5">
                      <p className="text-white/70 text-sm">{label}</p>
                      <span className="text-white font-bold text-lg">{rate}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card>
              <h3 className="font-semibold text-white mb-3">Why This Split</h3>
              <p className="text-white/50 text-xs leading-relaxed">
                None of the trade-in share is ever counted as commission; it goes to the item's own escrow allocation, not to Hyper Tek 100. The rest of every sale is split between the seller, the original artist, and Hyper Tek 100.
              </p>
            </Card>
          </section>

          {/* ── 07 Roadmap ── */}
          <section id="roadmap" className="pt-2">
            <SectionHeading number="07" title="Roadmap" />

            <Card className="mb-8">
              <h3 className="font-semibold text-white mb-4">Completed Milestones ✓</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  "Core three-game interconnected universe concept finalised",
                  "Fair-play design framework established",
                  "NFA trade-in system designed",
                  "Comprehensive game design documentation created",
                  "14 playable characters designed (7 species, male & female)",
                  "Main spaceship 3D models created",
                  "Multiple racing vehicles modelled",
                  "~30 specialist characters created",
                  "Technology stack selected (Unreal Engine 5, cloud infrastructure)",
                  "Over two years of development, prototypes & content",
                  "Website established and social media presence initiated",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="text-green-400 mt-0.5 shrink-0">✓</span>{item}
                  </div>
                ))}
              </div>
            </Card>

            <div className="pl-2">
              <RoadmapPhase
                phase="1"
                title="Near-Term (Planned): Early-Access Deployment & Core Development"
                period="Next 6–12 months"
                items={[
                  "Planned early-access release",
                  "Expand the development team",
                  "Build functional versions of all three games",
                  "Implement multiplayer infrastructure",
                  "Develop the marketplace and in-game systems",
                  "NFA smart contracts and blockchain integration",
                  "Closed alpha → open beta testing",
                ]}
              />
              <RoadmapPhase
                phase="2"
                title="Medium-Term (Planned): Content & Public Launch"
                period="12–24 months"
                items={[
                  "Expand racing circuits and vehicle options",
                  "Develop additional planets for Hyper Quest",
                  "Full marketplace launch across all three games",
                  "NFA minting and trading goes live",
                  "Player trading post system implementation",
                  "Launch on PC, then mobile (iOS/Android)",
                  "Target: 50,000+ monthly active users",
                ]}
              />
              <RoadmapPhase
                phase="3"
                title="Long-Term (Proposed): VR/AR & Platform Maturation"
                period="24+ months"
                items={[
                  "VR/AR integration (Meta Quest, PSVR2, PC VR)",
                  "GETs (Gaming Engagement Technology Systems) devices",
                  "Proposed wearable VR device development",
                  "Target: 500,000+ monthly active users",
                  "Proposed esports ecosystem",
                  "Proposed Gaming for Good model",
                  "Sustainable operations",
                ]}
              />
            </div>

            <Card>
              <p className="text-white/50 text-sm leading-relaxed italic">
                "This roadmap represents our current vision. Every item is proposed or planned and subject to final game development and game rules. Timelines, priorities, and specific features are subject to change based on resources, community feedback, and technical discoveries. We are committed to the destination. The exact route may evolve. Quality over speed."
              </p>
            </Card>
          </section>

          {/* ── 08 Conclusion ── */}
          <section id="conclusion" className="pt-2">
            <SectionHeading number="08" title="Conclusion" />

            <Card className="mb-6">
              <h3 className="font-semibold text-white mb-4">The Hyper Tek Vision</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Hyper Tek 100 is an ambitious vision to create an interconnected gaming ecosystem with a driven marketplace that addresses real problems in the industry. Three proposed interconnected games: <strong className="text-white">Overlord Realm</strong> (MMORTS), <strong className="text-white">Hyper Racing 100</strong> (futuristic racing), and <strong className="text-white">Hyper Quest 100</strong> (RPG exploration), where progress, items, and identity are planned to persist across all experiences.
              </p>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Players may enjoy fair-play design, NFAs with a <strong className="text-white">Programmatic Trade-In Value</strong>, and items they truly own.
              </p>
              <div className="rounded-xl p-5 mt-4" style={{ background: "rgba(0,42,168,0.15)", border: "1px solid rgba(0,42,168,0.35)" }}>
                <p className="text-blue-200 text-sm font-semibold mb-1">Where We Stand</p>
                <p className="text-white/60 text-sm leading-relaxed">
                  We have comprehensive game design documentation, 3D character and vehicle models, detailed in-game systems, and complete technical planning. <strong className="text-white">The foundation is built. The vision is detailed. The commitment is proven.</strong>
                </p>
              </div>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4">
              {PDF_DOWNLOAD_ENABLED && <a
                href="/whitepaper.pdf"
                download="Hyper Tek-Whitepaper.pdf"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-sm text-white transition-all duration-300 border border-white/20 hover:border-white/40 hover:bg-[#003BD4]"
                style={{ background: "#002AA8" }}
              >
                {t("whitepaper.downloadFull")}
              </a>}
              <Link
                to="/waitlist"
                onClick={() => window.scrollTo(0, 0)}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-sm text-white/70 hover:text-white transition-colors border border-white/10 hover:border-white/30"
              >
                {t("whitepaper.joinWaitlist")}
              </Link>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
