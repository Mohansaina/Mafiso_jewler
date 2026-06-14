"use client";

import { useState } from "react";
import { Quote, Sparkles, User, Award } from "lucide-react";

interface Story {
  id: number;
  collector: string;
  role: string;
  quote: string;
  piece: string;
  sourcingRoute: string;
  timeframe: string;
  body: string;
  location: string;
}

export default function Testimonials() {
  const [activeStory, setActiveStory] = useState(0);

  const stories: Story[] = [
    {
      id: 0,
      collector: "Arthur Pendelton",
      location: "Mayfair, London",
      role: "Estate Investor & Fine Art Collector",
      quote: "Mafioso Jewelz didn't just locate the watch. They mapped its entire service history and delivered it to my vault in under 72 hours.",
      piece: "Patek Philippe Chronograph 5270P",
      sourcingRoute: "Geneva to London",
      timeframe: "48 Hours Sourced",
      body: "I spent sixteen months looking for a specific emerald-green dial 5270P with matching papers. Traditional dealers kept putting me on lists. Within 48 hours of accessing the Mafioso private sourcing network, a partner contacted me with high-res macro photos of a pristine piece located in Geneva. Verification took a day; transport was fully armored."
    },
    {
      id: 1,
      collector: "Elena Rostova",
      location: "Downtown Dubai",
      role: "Luxury Fund Strategist & Watch Archivist",
      quote: "They understand horology at an atomic level. Their inspection reports are more detailed than the manufacturer's archives.",
      piece: "Richard Mille RM 67-02 Sebastien Ogier",
      sourcingRoute: "Hong Kong to Dubai",
      timeframe: "5 Days Sourced",
      body: "For high-complication pieces like Richard Mille, authenticity of materials is critical. Mafioso's x-ray spectrometry report checked the quartz TPT casing density before the wires were completed. This level of diligence is rare in the grey market. They are acquisition partners, not traders."
    },
    {
      id: 2,
      collector: "Marcus Sterling",
      location: "Geneva, Switzerland",
      role: "Silicon Venture Capitalist & Collector",
      quote: "The consignment yield was 15% higher than any auction house, and the transaction was entirely anonymous.",
      piece: "Rolex Daytona Platinum Baguette 116506",
      sourcingRoute: "London to Geneva (Consigned)",
      timeframe: "9 Days Sold",
      body: "I needed to liquidate three pieces from my collection to finance a new watch venture. Mafioso listed the pieces in their private ledger, matching them to verified buyers immediately. I avoided the standard public listing fees and kept the entire transaction completely private."
    }
  ];

  return (
    <section id="client-stories" className="testimonials-section">
      <div className="testimonials-container">
        
        {/* Section Header */}
        <div className="testimonials-header">
          <span className="section-label">THE COLLECTOR CIRCLE</span>
          <h2 className="section-title">CLIENT STORIES</h2>
          <div className="section-divider"></div>
          <p className="section-desc">
            We serve serious collectors, family offices, and high-net-worth individuals who value rarity, discretion, and accuracy.
          </p>
        </div>

        {/* Magazine Editorial Layout */}
        <div className="magazine-layout vault-panel">
          
          {/* Left: Interactive Index */}
          <div className="magazine-index">
            {stories.map((story, idx) => (
              <button
                key={story.id}
                className={`index-btn ${activeStory === idx ? "index-active" : ""}`}
                onClick={() => setActiveStory(idx)}
              >
                <span className="index-number">CASE FILE 0{idx + 1}</span>
                <span className="index-collector">{story.collector}</span>
                <span className="index-location">{story.location}</span>
              </button>
            ))}
          </div>

          {/* Right: The Case Story */}
          <div className="magazine-content">
            <Quote className="quote-icon" size={40} />
            
            <h3 className="magazine-quote">
              "{stories[activeStory].quote}"
            </h3>
            
            <div className="magazine-divider"></div>
            
            <p className="magazine-body">
              {stories[activeStory].body}
            </p>

            <div className="case-details-ledger">
              <div className="ledger-row">
                <span className="ledger-key">ACQUIRED PIECE:</span>
                <span className="ledger-val gold-text">{stories[activeStory].piece}</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-key">ACQUISITION PATHway:</span>
                <span className="ledger-val">{stories[activeStory].sourcingRoute}</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-key">Sourcing TIMELINE:</span>
                <span className="ledger-val font-accent">{stories[activeStory].timeframe}</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-key">COLLECTOR STATUS:</span>
                <span className="ledger-val verification-badge">
                  <Award size={10} style={{ marginRight: 4 }} /> Verified Member
                </span>
              </div>
            </div>

            <div className="magazine-footer-profile">
              <div className="profile-initials">
                {stories[activeStory].collector.split(" ").map(w => w[0]).join("")}
              </div>
              <div className="profile-info">
                <span className="profile-name">{stories[activeStory].collector}</span>
                <span className="profile-role">{stories[activeStory].role}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style jsx>{`
        .testimonials-section {
          padding: 100px 8%;
          background-color: #060606;
          border-top: 1px solid rgba(197, 160, 89, 0.05);
          position: relative;
        }

        @media (max-width: 768px) {
          .testimonials-section {
            padding: 60px 20px;
          }
        }

        .testimonials-container {
          max-width: 1600px;
          margin: 0 auto;
        }

        .testimonials-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          margin-bottom: 60px;
        }

        .section-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .section-title {
          font-size: 2.5rem;
          letter-spacing: 0.15em;
        }

        .section-divider {
          width: 80px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .section-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.8;
        }

        /* Magazine Container */
        .magazine-layout {
          display: flex;
          min-height: 550px;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.8);
        }

        @media (max-width: 992px) {
          .magazine-layout {
            flex-direction: column;
          }
        }

        /* Left Index column */
        .magazine-index {
          width: 35%;
          background: rgba(18, 18, 18, 0.4);
          border-right: 1px solid rgba(197, 160, 89, 0.08);
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 992px) {
          .magazine-index {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid rgba(197, 160, 89, 0.08);
          }
        }

        .index-btn {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.02);
          padding: 30px 40px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: none;
          transition: var(--transition-medium);
        }

        .index-btn:hover {
          background: rgba(197, 160, 89, 0.02);
        }

        .index-active {
          background: rgba(197, 160, 89, 0.04) !important;
          border-left: 2px solid var(--accent-gold);
        }

        .index-number {
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .index-collector {
          font-family: var(--font-display);
          font-size: 1.15rem;
          letter-spacing: 0.05em;
          color: var(--text-platinum);
          transition: var(--transition-fast);
        }

        .index-btn:hover .index-collector {
          color: var(--accent-gold);
        }

        .index-location {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Right Content Panel */
        .magazine-content {
          width: 65%;
          padding: 50px 60px;
          display: flex;
          flex-direction: column;
          gap: 25px;
          background: linear-gradient(135deg, rgba(18,18,18,0.5) 0%, rgba(5,5,5,0.95) 100%);
        }

        @media (max-width: 992px) {
          .magazine-content {
            width: 100%;
            padding: 40px 30px;
          }
        }

        .quote-icon {
          color: var(--accent-gold-dim);
          margin-bottom: -10px;
        }

        .magazine-quote {
          font-family: var(--font-serif);
          font-size: 1.8rem;
          line-height: 1.4;
          font-weight: 400;
          font-style: italic;
          color: var(--text-platinum);
          letter-spacing: 0;
          text-transform: none;
        }

        @media (max-width: 768px) {
          .magazine-quote {
            font-size: 1.4rem;
          }
        }

        .magazine-divider {
          width: 60px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .magazine-body {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.8;
          max-width: 700px;
        }

        /* Ledger card in quote */
        .case-details-ledger {
          background: rgba(5,5,5,0.4);
          border: 1px solid rgba(197, 160, 89, 0.08);
          padding: 20px 30px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 600px;
          margin: 10px 0;
        }

        .ledger-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .ledger-key {
          color: var(--text-muted);
        }

        .ledger-val {
          color: var(--text-platinum);
          font-weight: 500;
        }

        .font-accent {
          color: var(--accent-gold);
          font-weight: 600;
        }

        .verification-badge {
          display: flex;
          align-items: center;
          color: #4cd964;
          font-weight: 600;
        }

        /* Profile footer */
        .magazine-footer-profile {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: auto;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          padding-top: 20px;
        }

        .profile-initials {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background-color: rgba(197, 160, 89, 0.08);
          border: 1px solid var(--accent-gold-dim);
          color: var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .profile-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .profile-name {
          font-family: var(--font-display);
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          color: var(--text-platinum);
        }

        .profile-role {
          font-size: 0.72rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}
