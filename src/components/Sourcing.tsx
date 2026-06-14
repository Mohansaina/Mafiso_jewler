"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Globe, Shield, Send, CheckCircle2 } from "lucide-react";

interface SourcingProps {
  prefilledModel: string;
  prefilledBrand: string;
  onClearPrefill: () => void;
}

export default function Sourcing({ prefilledModel, prefilledBrand, onClearPrefill }: SourcingProps) {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    brand: "",
    model: "",
    budget: "£50k - £150k",
    condition: "Unworn",
    notes: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Sync pre-fill data from catalog clicks
  useEffect(() => {
    if (prefilledModel || prefilledBrand) {
      setFormData((prev) => ({
        ...prev,
        model: prefilledModel,
        brand: prefilledBrand
      }));

      // Scroll to form smoothly
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [prefilledModel, prefilledBrand]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request and sanitization
    setIsSubmitted(true);
    // Reset form after delay
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        contact: "",
        brand: "",
        model: "",
        budget: "£50k - £150k",
        condition: "Unworn",
        notes: ""
      });
      onClearPrefill();
    }, 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="sourcing-network" className="sourcing-section" ref={formRef}>
      <div className="sourcing-layout">
        
        {/* Left Side: Map & Brand Positioning */}
        <div className="sourcing-visual">
          <span className="visual-label">GLOBAL NETWORKING</span>
          <h2 className="visual-title">WE FIND WHAT OTHERS CAN'T</h2>
          <p className="visual-desc">
            Operating from London with direct channels into Switzerland, Hong Kong, New York, and Dubai. Our private acquisition network secures rare and waitlisted timepieces in record time.
          </p>

          {/* Animated SVG World Map */}
          <div className="map-container">
            <svg viewBox="0 0 1000 500" className="world-map-svg">
              {/* World Outline Simplified Paths (Abstracted grid lines for high premium look) */}
              <rect x="0" y="0" width="1000" height="500" fill="none" />
              
              {/* Grid Lines */}
              <line x1="100" y1="0" x2="100" y2="500" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="300" y1="0" x2="300" y2="500" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="700" y1="0" x2="700" y2="500" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="900" y1="0" x2="900" y2="500" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              
              <line x1="0" y1="100" x2="1000" y2="100" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />
              <line x1="0" y1="400" x2="1000" y2="400" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="0.5" />

              {/* Transit Paths (Curved Lines connecting to London) */}
              {/* London Coordinates: 480, 160 */}
              {/* New York Coordinates: 220, 200 */}
              <path d="M 480 160 Q 350 140 220 200" fill="none" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="5,5" className="transit-line" />
              {/* Geneva Coordinates: 495, 180 */}
              <path d="M 480 160 Q 487 170 495 180" fill="none" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="3,3" className="transit-line" />
              {/* Dubai Coordinates: 630, 230 */}
              <path d="M 480 160 Q 560 180 630 230" fill="none" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="5,5" className="transit-line" />
              {/* Hong Kong Coordinates: 810, 260 */}
              <path d="M 480 160 Q 660 170 810 260" fill="none" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="5,5" className="transit-line" />

              {/* Transit Particles (Flowing dots) */}
              <circle r="3" fill="#ffffff" className="flow-dot flow-ny">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 480 160 Q 350 140 220 200" keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
              </circle>
              <circle r="3" fill="#ffffff" className="flow-dot flow-dubai">
                <animateMotion dur="4.5s" repeatCount="indefinite" path="M 480 160 Q 560 180 630 230" />
              </circle>
              <circle r="3" fill="#ffffff" className="flow-dot flow-hk">
                <animateMotion dur="5.5s" repeatCount="indefinite" path="M 480 160 Q 660 170 810 260" />
              </circle>

              {/* Hub Indicators */}
              {/* London */}
              <circle cx="480" cy="160" r="6" fill="var(--accent-gold)" />
              <circle cx="480" cy="160" r="16" fill="none" stroke="var(--accent-gold)" strokeWidth="1" className="radar-pulse" />
              <text x="480" y="145" fill="#ffffff" fontSize="10" fontFamily="Montserrat" textAnchor="middle" letterSpacing="1">LONDON (HQ)</text>

              {/* Geneva */}
              <circle cx="495" cy="180" r="4" fill="var(--accent-gold)" />
              <text x="520" y="184" fill="var(--text-muted)" fontSize="9" fontFamily="Montserrat" letterSpacing="1">GENEVA</text>

              {/* New York */}
              <circle cx="220" cy="200" r="4" fill="var(--accent-gold)" />
              <circle cx="220" cy="200" r="12" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" className="radar-pulse-slow" />
              <text x="220" y="220" fill="var(--text-muted)" fontSize="9" fontFamily="Montserrat" textAnchor="middle" letterSpacing="1">NEW YORK</text>

              {/* Dubai */}
              <circle cx="630" cy="230" r="4" fill="var(--accent-gold)" />
              <circle cx="630" cy="230" r="12" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" className="radar-pulse-slow" />
              <text x="630" y="250" fill="var(--text-muted)" fontSize="9" fontFamily="Montserrat" textAnchor="middle" letterSpacing="1">DUBAI</text>

              {/* Hong Kong */}
              <circle cx="810" cy="260" r="4" fill="var(--accent-gold)" />
              <circle cx="810" cy="260" r="12" fill="none" stroke="var(--accent-gold)" strokeWidth="0.5" className="radar-pulse-slow" />
              <text x="810" y="280" fill="var(--text-muted)" fontSize="9" fontFamily="Montserrat" textAnchor="middle" letterSpacing="1">HONG KONG</text>
            </svg>
          </div>
        </div>

        {/* Right Side: Sourcing Request Form */}
        <div className="sourcing-form-container vault-panel">
          <div className="form-header">
            <Globe size={18} className="icon-gold" />
            <h3>ACQUISITION REQUEST</h3>
            <p>Direct communication to our sourcing vault ledger.</p>
          </div>

          {isSubmitted ? (
            <div className="success-overlay">
              <CheckCircle2 size={48} className="icon-gold animate-scale-up" />
              <h4>INQUIRY SECURED</h4>
              <p className="success-msg">
                Your request has been routed to our global sourcing desk. A partner will reach out within 2 hours via encrypted channel.
              </p>
              <div className="success-footer">
                <span>INQUIRY CODE: MJ-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="sourcing-form">
              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="name">CLIENT NAME / SIGNATURE</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="contact">ENCRYPTED EMAIL / CONTACT</label>
                  <input
                    type="email"
                    id="contact"
                    name="contact"
                    required
                    placeholder="name@domain.com"
                    value={formData.contact}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="brand">WATCH / JEWELRY BRAND</label>
                  <input
                    type="text"
                    id="brand"
                    name="brand"
                    required
                    placeholder="e.g. Richard Mille"
                    value={formData.brand}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="model">SPECIFIC MODEL REFERENCE</label>
                  <input
                    type="text"
                    id="model"
                    name="model"
                    required
                    placeholder="e.g. RM 11-03 Carbon"
                    value={formData.model}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="budget">ACQUISITION BUDGET TARGET</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="£10k - £50k">£10k - £50k</option>
                    <option value="£50k - £150k">£50k - £150k</option>
                    <option value="£150k - £500k">£150k - £500k</option>
                    <option value="£500k+">£500k+ (Ultra Sourcing)</option>
                  </select>
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="condition">PREFERRED CONDITION</label>
                  <select
                    id="condition"
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                  >
                    <option value="Unworn">Unworn (With Seals)</option>
                    <option value="Mint">Mint (Unpolished)</option>
                    <option value="Any">Vintage / Pre-owned (Very Good)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">ADDITIONAL ACQUISITION SPECIFICATIONS</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  placeholder="Specify papers date, regional serial codes, or unique jewelry details..."
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </div>

              <button type="submit" className="btn-luxury btn-luxury-solid btn-full-width">
                <Send size={12} style={{ marginRight: 8 }} /> Dispatch Sourcing Request
              </button>
            </form>
          )}
        </div>

      </div>

      <style jsx>{`
        .sourcing-section {
          padding: 100px 8%;
          background-color: #080808;
          border-top: 1px solid rgba(197, 160, 89, 0.05);
          position: relative;
        }

        @media (max-width: 768px) {
          .sourcing-section {
            padding: 60px 20px;
          }
        }

        .sourcing-layout {
          display: flex;
          gap: 60px;
          max-width: 1600px;
          margin: 0 auto;
          align-items: center;
        }

        @media (max-width: 1200px) {
          .sourcing-layout {
            flex-direction: column;
            gap: 40px;
          }
        }

        .sourcing-visual {
          width: 50%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        @media (max-width: 1200px) {
          .sourcing-visual {
            width: 100%;
          }
        }

        .visual-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .visual-title {
          font-size: 2.2rem;
          letter-spacing: 0.15em;
          line-height: 1.3;
        }

        .visual-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.8;
        }

        /* SVG Map Container */
        .map-container {
          background-color: #040404;
          border: 1px solid rgba(197, 160, 89, 0.04);
          border-radius: 4px;
          overflow: hidden;
          margin-top: 20px;
          position: relative;
        }

        .world-map-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        /* Transit Lines CSS */
        .transit-line {
          stroke-dasharray: 6;
          animation: dash 40s linear infinite;
        }

        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }

        /* Radar animations */
        .radar-pulse {
          transform-origin: center;
          animation: radar 2s ease-out infinite;
        }

        .radar-pulse-slow {
          transform-origin: center;
          animation: radar 3s ease-out infinite 0.5s;
        }

        @keyframes radar {
          0% {
            r: 4px;
            opacity: 0.8;
          }
          100% {
            r: 25px;
            opacity: 0;
          }
        }

        /* Form Container */
        .sourcing-form-container {
          width: 50%;
          padding: 40px;
          position: relative;
          box-shadow: 0 15px 40px rgba(0,0,0,0.6);
        }

        @media (max-width: 1200px) {
          .sourcing-form-container {
            width: 100%;
          }
        }

        .form-header {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(197, 160, 89, 0.08);
          padding-bottom: 15px;
        }

        .form-header h3 {
          font-size: 1rem;
          letter-spacing: 0.15em;
        }

        .form-header p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .sourcing-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-row {
          display: flex;
          gap: 20px;
        }

        @media (max-width: 576px) {
          .form-row {
            flex-direction: column;
            gap: 20px;
          }
        }

        .flex-1 {
          flex: 1;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          background: rgba(5, 5, 5, 0.6);
          border: 1px solid var(--color-gunmetal);
          color: var(--text-platinum);
          padding: 12px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          transition: var(--transition-fast);
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px rgba(197,160,89,0.1);
          outline: none;
        }

        .form-group select {
          cursor: none;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c5a059' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 15px center;
          padding-right: 35px;
        }

        /* Success Overlay */
        .success-overlay {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: center;
          padding: 40px 0;
          gap: 20px;
        }

        .success-msg {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.8;
          max-width: 320px;
        }

        .success-footer {
          margin-top: 15px;
          padding: 8px 16px;
          background: rgba(197, 160, 89, 0.05);
          border: 1px dashed var(--accent-gold-dim);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: var(--accent-gold);
        }

        .animate-scale-up {
          animation: scaleUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes scaleUp {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
