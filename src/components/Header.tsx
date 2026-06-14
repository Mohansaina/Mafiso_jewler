"use client";

import { useState, useEffect } from "react";
import { Menu, X, Shield, Clock, Search, Briefcase, Star, Heart, ShoppingBag } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export default function Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setIsLoggedIn(true);
      setShowAuthModal(false);
    }
  };

  return (
    <>
      <header className={`header-container ${isScrolled ? "header-scrolled" : ""}`}>
        <div className="header-inner">
          {/* Logo Monogram */}
          <div className="header-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <svg viewBox="0 0 100 100" className="logo-svg">
              {/* Geometric Diamond */}
              <polygon points="50,5 90,50 50,95 10,50" fill="none" stroke="#c5a059" strokeWidth="1.5" />
              <polygon points="50,15 80,50 50,85 20,50" fill="none" stroke="#c5a059" strokeWidth="0.8" strokeDasharray="2 2" />
              <line x1="50" y1="5" x2="50" y2="95" stroke="#c5a059" strokeWidth="0.8" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="#c5a059" strokeWidth="0.8" />
              {/* Inner Facets */}
              <line x1="50" y1="15" x2="20" y2="50" stroke="#c5a059" strokeWidth="0.8" />
              <line x1="50" y1="15" x2="80" y2="50" stroke="#c5a059" strokeWidth="0.8" />
              <line x1="50" y1="85" x2="20" y2="50" stroke="#c5a059" strokeWidth="0.8" />
              <line x1="50" y1="85" x2="80" y2="50" stroke="#c5a059" strokeWidth="0.8" />
              {/* Core Letter M */}
              <text x="50" y="58" fontSize="24" fontFamily="Cinzel, serif" fill="#c5a059" textAnchor="middle" fontWeight="bold">M</text>
            </svg>
            <div className="logo-text">
              <span className="brand-name">MAFIOSO</span>
              <span className="brand-sub">WATCHES & JEWELZ</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="header-actions">
            
            {/* Wishlist Button Indicator */}
            <button className="header-indicator-btn" onClick={onOpenWishlist} aria-label="Open Wishlist Ledger">
              <Heart size={16} />
              {wishlistCount > 0 && <span className="indicator-count">{wishlistCount}</span>}
            </button>

            {/* Cart Button Indicator */}
            <button className="header-indicator-btn" onClick={onOpenCart} aria-label="Open Private Ledger">
              <ShoppingBag size={16} />
              {cartCount > 0 && <span className="indicator-count">{cartCount}</span>}
            </button>

            <button className="btn-portal" onClick={() => setShowAuthModal(true)}>
              {isLoggedIn ? (
                <span className="portal-connected">
                  <span className="pulse-indicator"></span> VAULT SECURED
                </span>
              ) : (
                <>
                  <Shield size={14} className="icon-gold" />
                  <span>CLIENT PORTAL</span>
                </>
              )}
            </button>
            <button className="menu-toggle-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation Vault">
              {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Vault Menu Overlay */}
      <div className={`vault-menu-overlay ${isOpen ? "vault-open" : ""}`}>
        <div className="vault-background-pattern"></div>
        <div className="vault-menu-container">
          <div className="vault-header">
            <span className="vault-title">ACCESSING THE VAULT SYSTEM</span>
            <div className="vault-status-line"></div>
          </div>
          <nav className="vault-nav-links">
            <div className="nav-item-wrapper" style={{ transitionDelay: "0.1s" }}>
              <span className="nav-number">01</span>
              <button onClick={() => handleNavClick("featured-collection")} className="nav-link-btn">
                <Clock size={24} />
                <span>Acquisitions Catalog</span>
              </button>
            </div>
            <div className="nav-item-wrapper" style={{ transitionDelay: "0.2s" }}>
              <span className="nav-number">02</span>
              <button onClick={() => handleNavClick("sourcing-network")} className="nav-link-btn">
                <Search size={24} />
                <span>Private Sourcing Network</span>
              </button>
            </div>
            <div className="nav-item-wrapper" style={{ transitionDelay: "0.3s" }}>
              <span className="nav-number">03</span>
              <button onClick={() => handleNavClick("auth-process")} className="nav-link-btn">
                <Shield size={24} />
                <span>Provenance & Verification</span>
              </button>
            </div>
            <div className="nav-item-wrapper" style={{ transitionDelay: "0.4s" }}>
              <span className="nav-number">04</span>
              <button onClick={() => handleNavClick("sell-valuation")} className="nav-link-btn">
                <Briefcase size={24} />
                <span>Sell & Valuation Portal</span>
              </button>
            </div>
            <div className="nav-item-wrapper" style={{ transitionDelay: "0.5s" }}>
              <span className="nav-number">05</span>
              <button onClick={() => handleNavClick("client-stories")} className="nav-link-btn">
                <Star size={24} />
                <span>Collector Testimonials</span>
              </button>
            </div>
          </nav>
          
          <div className="vault-footer">
            <p>MAFIOSO JEWELZ ACQUISITION HOUSE — LONDON • DUBAI • GENEVA</p>
            <p className="vault-footer-sub">Private Sourcing Network for High-Net-Worth Individuals.</p>
          </div>
        </div>
      </div>

      {/* Client Portal Modal */}
      {showAuthModal && (
        <div className="portal-modal-overlay">
          <div className="portal-modal vault-panel">
            <div className="portal-modal-header">
              <Shield size={20} className="icon-gold" />
              <h3>VAULT AUTHENTICATION</h3>
              <button className="portal-close" onClick={() => setShowAuthModal(false)}>
                <X size={16} />
              </button>
            </div>
            {isLoggedIn ? (
              <div className="portal-authorized-content">
                <p className="auth-status-success">✓ CONNECTION SECURED</p>
                <div className="auth-details">
                  <p>Welcome back, <strong>{username}</strong>.</p>
                  <p>Your active watch acquisition requests: <strong>1 in progress</strong></p>
                  <p>Your private vault valuation requests: <strong>0 active</strong></p>
                </div>
                <button className="btn-luxury btn-logout" onClick={() => setIsLoggedIn(false)}>
                  Disconnect Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="portal-form">
                <div className="form-group">
                  <label>COLLECTOR KEY (EMAIL / ACCOUNT ID)</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter key..."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>ENCRYPTED ACCESS CODE</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-luxury btn-luxury-solid btn-full-width">
                  Authorize Key
                </button>
                <p className="auth-note">
                  Access to the private ledger is logged. Unauthorized connection attempts are subject to automatic network ban.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Styles local to the header */}
      <style jsx global>{`
        .header-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100px;
          z-index: 1000;
          display: flex;
          align-items: center;
          background: linear-gradient(to bottom, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0) 100%);
          backdrop-filter: blur(2px);
          border-bottom: 1px solid transparent;
          transition: var(--transition-medium);
        }

        .header-scrolled {
          height: 80px;
          background: rgba(5, 5, 5, 0.92);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(197, 160, 89, 0.08);
        }

        .header-inner {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 50px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        @media (max-width: 768px) {
          .header-inner {
            padding: 0 20px;
          }
        }

        .header-logo {
          display: flex;
          align-items: center;
          gap: 15px;
          cursor: none;
        }

        .logo-svg {
          width: 45px;
          height: 45px;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--text-platinum);
          line-height: 1;
        }

        .brand-sub {
          font-size: 0.55rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 500;
          margin-top: 5px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        /* Indicator buttons (Cart & Wishlist) */
        .header-indicator-btn {
          position: relative;
          background: transparent;
          border: none;
          color: var(--text-platinum);
          cursor: none;
          padding: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }

        .header-indicator-btn:hover {
          color: var(--accent-gold);
        }

        .indicator-count {
          position: absolute;
          top: 0;
          right: 0;
          background-color: var(--accent-gold);
          color: var(--bg-matte-black);
          font-size: 0.55rem;
          font-weight: 700;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--bg-matte-black);
        }

        .btn-portal {
          background: rgba(197, 160, 89, 0.05);
          border: 1px solid var(--accent-gold-dim);
          color: var(--text-platinum);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          padding: 10px 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: none;
          transition: var(--transition-fast);
        }

        .btn-portal:hover {
          background: rgba(197, 160, 89, 0.15);
          border-color: var(--accent-gold);
          box-shadow: 0 0 15px var(--accent-gold-glow);
        }

        .portal-connected {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--accent-gold);
        }

        .pulse-indicator {
          width: 6px;
          height: 6px;
          background-color: var(--accent-gold);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-gold);
          animation: pulse 1.5s infinite alternate;
        }

        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.3); opacity: 1; }
        }

        .icon-gold {
          color: var(--accent-gold);
        }

        .menu-toggle-btn {
          background: transparent;
          border: none;
          color: var(--text-platinum);
          cursor: none;
          padding: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
        }

        .menu-toggle-btn:hover {
          color: var(--accent-gold);
        }

        /* Vault Menu Overlay */
        .vault-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 5, 5, 0.98);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateY(-100%);
          transition: transform 0.8s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .vault-open {
          transform: translateY(0);
        }

        .vault-background-pattern {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.02;
          background-image: radial-gradient(var(--accent-gold) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        .vault-menu-container {
          width: 100%;
          max-width: 800px;
          padding: 0 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 60px;
        }

        .vault-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .vault-title {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          color: var(--text-muted);
          font-weight: 500;
        }

        .vault-status-line {
          width: 80px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .vault-nav-links {
          display: flex;
          flex-direction: column;
          gap: 30px;
          width: 100%;
        }

        .nav-item-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          opacity: 0;
          transform: translateY(20px);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .vault-open .nav-item-wrapper {
          opacity: 1;
          transform: translateY(0);
        }

        .nav-number {
          font-family: var(--font-serif);
          font-size: 0.9rem;
          color: var(--accent-gold);
          opacity: 0.6;
          font-style: italic;
          width: 30px;
          text-align: right;
        }

        .nav-link-btn {
          background: transparent;
          border: none;
          color: var(--text-platinum);
          font-family: var(--font-display);
          font-size: 1.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: none;
          display: flex;
          align-items: center;
          gap: 15px;
          transition: var(--transition-medium);
        }

        .nav-link-btn:hover {
          color: var(--accent-gold);
          transform: translateX(10px);
        }

        .vault-footer {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .vault-footer p {
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          color: var(--text-muted);
        }

        .vault-footer .vault-footer-sub {
          color: var(--accent-gold-dim);
        }

        /* Portal Modal */
        .portal-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 5, 5, 0.85);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: modalFadeIn 0.3s ease-out forwards;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .portal-modal {
          width: 100%;
          max-width: 480px;
          padding: 40px;
          position: relative;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 20px var(--accent-gold-glow);
        }

        .portal-modal-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(197, 160, 89, 0.1);
          padding-bottom: 15px;
        }

        .portal-modal-header h3 {
          font-size: 0.9rem;
          letter-spacing: 0.15em;
        }

        .portal-close {
          position: absolute;
          top: 25px;
          right: 25px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: none;
          transition: var(--transition-fast);
        }

        .portal-close:hover {
          color: var(--accent-gold);
        }

        .portal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .form-group input {
          background: rgba(5, 5, 5, 0.7);
          border: 1px solid var(--color-gunmetal);
          color: var(--text-platinum);
          padding: 14px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          transition: var(--transition-fast);
        }

        .form-group input:focus {
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px rgba(197, 160, 89, 0.1);
          outline: none;
        }

        .btn-full-width {
          width: 100%;
          text-align: center;
        }

        .auth-note {
          font-size: 0.55rem;
          color: var(--text-dark);
          text-align: center;
          letter-spacing: 0.05em;
          line-height: 1.5;
        }

        .portal-authorized-content {
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .auth-status-success {
          color: var(--accent-gold);
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.2em;
        }

        .auth-details {
          background: rgba(197, 160, 89, 0.02);
          border: 1px dashed rgba(197, 160, 89, 0.2);
          padding: 20px;
          font-size: 0.8rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          gap: 10px;
          text-align: left;
        }

        .auth-details strong {
          color: var(--text-platinum);
        }

        .btn-logout {
          padding: 12px 24px;
          font-size: 0.7rem;
          align-self: center;
        }
      `}</style>
    </>
  );
}
