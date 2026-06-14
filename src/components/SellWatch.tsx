"use client";

import { useState, useRef } from "react";
import { Camera, ShieldAlert, CheckCircle, Upload, Trash2 } from "lucide-react";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

export default function SellWatch() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    condition: "Mint",
    boxAndPapers: "both",
    expectedPrice: "",
    clientName: "",
    clientContact: ""
  });

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Secure File Upload Validation logic (as per security guidelines)
  const handleFileUpload = (fileList: FileList | null) => {
    if (!fileList) return;
    setErrorMsg("");

    const validatedFiles: UploadedFile[] = [];
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit
    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];

      // 1. Validate Size
      if (file.size > MAX_FILE_SIZE) {
        setErrorMsg(`File '${file.name}' exceeds the maximum size limit of 10MB.`);
        return;
      }

      // 2. Validate MIME Type/Extension
      if (!ALLOWED_TYPES.includes(file.type)) {
        setErrorMsg(`File '${file.name}' has an invalid format. Only JPEG and PNG images are permitted.`);
        return;
      }

      validatedFiles.push({
        name: file.name,
        size: file.size,
        type: file.type
      });
    }

    // Append validated files (limit to maximum of 4 photos for valuation)
    setFiles((prev) => {
      const combined = [...prev, ...validatedFiles];
      if (combined.length > 4) {
        setErrorMsg("You can upload a maximum of 4 watch photographs.");
        return prev;
      }
      return combined;
    });
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFileUpload(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmitValuation = (e: React.FormEvent) => {
    e.preventDefault();

    // Enforce photo attachment check
    if (files.length === 0) {
      setErrorMsg("Please upload at least one photograph of your timepiece for valuation.");
      return;
    }

    // Simulate safe API submission and token generation
    setIsSubmitted(true);
    setFiles([]);
    setFormData({
      brand: "",
      model: "",
      condition: "Mint",
      boxAndPapers: "both",
      expectedPrice: "",
      clientName: "",
      clientContact: ""
    });
  };

  return (
    <section id="sell-valuation" className="sell-section">
      <div className="sell-container">
        
        <div className="sell-layout">
          
          {/* Left Panel: Introduction & Instructions */}
          <div className="sell-info">
            <span className="sell-label">ACQUISITION PORTAL</span>
            <h2 className="sell-title">READY TO LIQUIDATE OR UPGRADE?</h2>
            <div className="sell-divider"></div>
            <p className="sell-desc">
              We offer direct liquidity and trade-in valuations for luxury timepieces and jewelry. Secure a private cash valuation or use your piece as equity towards your next acquisition.
            </p>
            
            <div className="sell-bullets">
              <div className="bullet-item">
                <span className="bullet-icon">✦</span>
                <div>
                  <strong>Direct Purchase payouts</strong>
                  <p>Funds wired immediately upon physical vault authentication.</p>
                </div>
              </div>
              <div className="bullet-item">
                <span className="bullet-icon">✦</span>
                <div>
                  <strong>Consignment Program</strong>
                  <p>List your timepiece in our catalog for lower fees and maximum returns.</p>
                </div>
              </div>
              <div className="bullet-item">
                <span className="bullet-icon">✦</span>
                <div>
                  <strong>Tax-efficient Trade-ins</strong>
                  <p>Apply equity from your watch directly to source another collectible.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Step Intake Form */}
          <div className="sell-form-wrapper vault-panel">
            {isSubmitted ? (
              <div className="valuation-success">
                <CheckCircle size={48} className="icon-gold" />
                <h3>VALUATION DISPATCHED</h3>
                <p>
                  Your details and photos are secured in our directory. A valuation officer will inspect the submission and deliver an initial estimation ledger within 3 hours.
                </p>
                <div className="success-code">
                  <span>VALUATION ID: VL-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <button className="btn-luxury" onClick={() => setIsSubmitted(false)}>
                  Submit Another Piece
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitValuation} className="valuation-form">
                <h3 className="form-legend">PREMIUM VALUATION INTAKE</h3>
                
                {errorMsg && (
                  <div className="upload-error-banner">
                    <ShieldAlert size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label htmlFor="sell-brand">BRAND NAME</label>
                    <input
                      type="text"
                      id="sell-brand"
                      name="brand"
                      required
                      placeholder="e.g. Patek Philippe"
                      value={formData.brand}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group flex-1">
                    <label htmlFor="sell-model">MODEL & REFERENCE</label>
                    <input
                      type="text"
                      id="sell-model"
                      name="model"
                      required
                      placeholder="e.g. Aquanaut 5968G"
                      value={formData.model}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label htmlFor="sell-condition">CONDITION STATUS</label>
                    <select
                      id="sell-condition"
                      name="condition"
                      value={formData.condition}
                      onChange={handleInputChange}
                    >
                      <option value="Unworn">Unworn (With Seals)</option>
                      <option value="Mint">Mint (Unpolished, no scratches)</option>
                      <option value="Very Good">Very Good (Subtle signs of wear)</option>
                      <option value="Good">Good (Needs polishing)</option>
                    </select>
                  </div>
                  <div className="form-group flex-1">
                    <label htmlFor="sell-papers">BOX & PAPERS</label>
                    <select
                      id="sell-papers"
                      name="boxAndPapers"
                      value={formData.boxAndPapers}
                      onChange={handleInputChange}
                    >
                      <option value="both">Full Set (Box & Papers)</option>
                      <option value="box">Box Only</option>
                      <option value="papers">Papers / Certificate Only</option>
                      <option value="none">None (Watch Only)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="sell-price">EXPECTED VALUATION (£)</label>
                  <input
                    type="text"
                    id="sell-price"
                    name="expectedPrice"
                    placeholder="e.g. 85,000"
                    value={formData.expectedPrice}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Drag and Drop File Input */}
                <div className="form-group">
                  <label>TIMEPIECE PHOTOGRAPHS (MAX 4 PHOTOS, &lt; 10MB EACH)</label>
                  <div
                    className="dropzone"
                    onDragOver={onDragOver}
                    onDrop={onDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={24} className="icon-gold" />
                    <p>Drag & Drop high-res images here, or click to browse</p>
                    <span>Formats: JPEG, PNG</span>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                      multiple
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={(e) => handleFileUpload(e.target.files)}
                    />
                  </div>

                  {/* Thumbnail List */}
                  {files.length > 0 && (
                    <div className="uploaded-list">
                      {files.map((file, idx) => (
                        <div key={idx} className="uploaded-item">
                          <Camera size={14} className="icon-gold" />
                          <span className="uploaded-filename">{file.name}</span>
                          <span className="uploaded-filesize">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                          <button
                            type="button"
                            className="remove-file-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(idx);
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label htmlFor="sell-name">COLLECTOR NAME</label>
                    <input
                      type="text"
                      id="sell-name"
                      name="clientName"
                      required
                      placeholder="Your full name"
                      value={formData.clientName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group flex-1">
                    <label htmlFor="sell-contact">CONTACT CHANNEL</label>
                    <input
                      type="text"
                      id="sell-contact"
                      name="clientContact"
                      required
                      placeholder="Email or WhatsApp"
                      value={formData.clientContact}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-luxury btn-luxury-solid btn-full-width">
                  Submit Private Valuation
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

      <style jsx>{`
        .sell-section {
          padding: 100px 8%;
          background-color: var(--bg-matte-black);
          border-top: 1px solid rgba(197, 160, 89, 0.05);
          position: relative;
        }

        @media (max-width: 768px) {
          .sell-section {
            padding: 60px 20px;
          }
        }

        .sell-container {
          max-width: 1600px;
          margin: 0 auto;
        }

        .sell-layout {
          display: flex;
          gap: 60px;
          align-items: flex-start;
        }

        @media (max-width: 1200px) {
          .sell-layout {
            flex-direction: column;
            gap: 40px;
          }
        }

        .sell-info {
          width: 45%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        @media (max-width: 1200px) {
          .sell-info {
            width: 100%;
          }
        }

        .sell-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .sell-title {
          font-size: 2.2rem;
          letter-spacing: 0.15em;
          line-height: 1.3;
        }

        .sell-divider {
          width: 80px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .sell-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.8;
        }

        .sell-bullets {
          display: flex;
          flex-direction: column;
          gap: 25px;
          margin-top: 20px;
        }

        .bullet-item {
          display: flex;
          gap: 15px;
        }

        .bullet-icon {
          color: var(--accent-gold);
          font-size: 1rem;
          line-height: 1.2;
        }

        .bullet-item strong {
          display: block;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-platinum);
          margin-bottom: 5px;
        }

        .bullet-item p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Form styling */
        .sell-form-wrapper {
          width: 55%;
          padding: 40px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.6);
        }

        @media (max-width: 1200px) {
          .sell-form-wrapper {
            width: 100%;
          }
        }

        .form-legend {
          font-size: 1rem;
          letter-spacing: 0.15em;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(197, 160, 89, 0.08);
          padding-bottom: 15px;
        }

        .valuation-form {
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
        .form-group select {
          background: rgba(5, 5, 5, 0.6);
          border: 1px solid var(--color-gunmetal);
          color: var(--text-platinum);
          padding: 12px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          transition: var(--transition-fast);
        }

        .form-group input:focus,
        .form-group select:focus {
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

        /* Dropzone Drag and Drop */
        .dropzone {
          border: 1px dashed var(--accent-gold-dim);
          background: rgba(197, 160, 89, 0.01);
          padding: 30px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: none;
          transition: var(--transition-fast);
        }

        .dropzone:hover {
          background: rgba(197, 160, 89, 0.03);
          border-color: var(--accent-gold);
        }

        .dropzone p {
          font-size: 0.75rem;
          color: var(--text-platinum);
          letter-spacing: 0.05em;
        }

        .dropzone span {
          font-size: 0.6rem;
          color: var(--text-dark);
          text-transform: uppercase;
        }

        .uploaded-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
        }

        .uploaded-item {
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 8px 12px;
          font-size: 0.7rem;
          gap: 10px;
        }

        .uploaded-filename {
          color: var(--text-platinum);
          flex-grow: 1;
          text-overflow: ellipsis;
          white-space: nowrap;
          overflow: hidden;
          max-width: 200px;
        }

        .uploaded-filesize {
          color: var(--text-muted);
        }

        .remove-file-btn {
          background: transparent;
          border: none;
          color: var(--text-dark);
          cursor: none;
          transition: var(--transition-fast);
        }

        .remove-file-btn:hover {
          color: #ff3b30;
        }

        .upload-error-banner {
          background: rgba(255, 59, 48, 0.08);
          border: 1px solid rgba(255, 59, 48, 0.2);
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ff453a;
          font-size: 0.72rem;
          line-height: 1.4;
          letter-spacing: 0.02em;
        }

        /* Success UI */
        .valuation-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 40px 0;
          gap: 20px;
        }

        .valuation-success p {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.8;
          max-width: 380px;
        }

        .success-code {
          padding: 8px 16px;
          background: rgba(197, 160, 89, 0.05);
          border: 1px dashed var(--accent-gold-dim);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: var(--accent-gold);
        }
      `}</style>
    </section>
  );
}
