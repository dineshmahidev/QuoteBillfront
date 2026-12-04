import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, Printer, Download, Building2 } from 'lucide-react';
import {
  QUOTATION_TEMPLATES,
  BILLING_TEMPLATES,
  calcQuotationTotals,
  formatCurrency,
} from '../data/store';

export default function PdfPreviewModal({ preview, onClose }) {
  const isQuote = preview.type === 'quotation';
  const templates = isQuote ? QUOTATION_TEMPLATES : BILLING_TEMPLATES;
  const initialTplId = isQuote
    ? preview.settings.quotationTemplate
    : preview.settings.billingTemplate;

  const [activeTplId, setActiveTplId] = useState(initialTplId);
  const [downloading, setDownloading] = useState(false);
  const sheetRef = useRef(null);
  const busyRef = useRef(false);

  const tpl = templates.find((t) => t.id === activeTplId) || templates[0];
  const cfg = preview.settings;
  const doc = preview.data;

  const downloadPdf = useCallback(async () => {
    const el = sheetRef.current;
    if (!el || busyRef.current) return;
    busyRef.current = true;
    setDownloading(true);
    const prevRadius = el.style.borderRadius;
    const prevShadow = el.style.boxShadow;
    const prevMinHeight = el.style.minHeight;
    el.style.borderRadius = '0';
    el.style.boxShadow = 'none';
    el.style.minHeight = 'auto';
    try {
      const { default: html2pdf } = await import('html2pdf.js');
      const safeId = String(doc.id || 'document').replace(/[\\/:*?"<>|]/g, '-');
      await html2pdf()
        .set({
          margin: 0,
          filename: `${isQuote ? 'Quotation' : 'Invoice'}-${safeId}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
            scrollY: 0,
            windowWidth: el.scrollWidth,
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: {
            mode: ['css', 'legacy'],
            avoid: ['tr', '.pdf-totals-wrap', '.pdf-footer'],
          },
        })
        .from(el)
        .save();
    } catch (err) {
      console.error('PDF download failed', err);
      window.alert('PDF download failed. Please try again.');
    } finally {
      el.style.borderRadius = prevRadius;
      el.style.boxShadow = prevShadow;
      el.style.minHeight = prevMinHeight;
      busyRef.current = false;
      setDownloading(false);
    }
  }, [doc.id, isQuote]);

  useEffect(() => {
    if (preview.autoPrint) {
      const timer = setTimeout(() => downloadPdf(), 400);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [preview.autoPrint, downloadPdf]);

  const hasLineItems = isQuote || (Array.isArray(doc.items) && doc.items.length > 0);
  const totals = hasLineItems
    ? calcQuotationTotals(doc)
    : {
        subtotal: Math.round(Number(doc.amount || 0) / (1 + (cfg.gstPercentage || 0) / 100)),
        discount: 0,
        taxAmount:
          Number(doc.amount || 0) -
          Math.round(Number(doc.amount || 0) / (1 + (cfg.gstPercentage || 0) / 100)),
        total: Number(doc.amount || 0),
      };

  const isDarkHeader =
    tpl.headerBg === '#23252A' || tpl.headerBg === '#8489F5' || tpl.headerBg === '#1E293B';

  return (
    <div className="pdf-modal-backdrop" role="dialog" aria-modal="true">
      <div className="pdf-modal-shell">
        {/* Modal Toolbar (hidden on print) */}
        <div className="pdf-modal-toolbar no-print">
          <div className="pdf-toolbar-left">
            <strong>{isQuote ? 'Quotation PDF Preview' : 'Billing / Invoice PDF Preview'}</strong>
            <select
              value={activeTplId}
              onChange={(e) => setActiveTplId(e.target.value)}
              className="pdf-tpl-select"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  Template: {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="pdf-toolbar-actions">
            <button
              type="button"
              className="qb-primary-btn"
              onClick={downloadPdf}
              disabled={downloading}
            >
              <Download size={14} />
              <span>{downloading ? 'Generating...' : 'Download PDF'}</span>
            </button>
            <button type="button" className="subject-dropdown-btn" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print</span>
            </button>
            <button type="button" className="qb-icon-btn" onClick={onClose} aria-label="Close preview">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Printable A4 Sheet */}
        <div className="pdf-sheet-scroll">
          <div className="pdf-a4-sheet" ref={sheetRef} style={{ background: tpl.bg }}>
            {/* Top Header */}
            <div
              className="pdf-doc-header"
              style={{
                background: tpl.headerBg,
                color: isDarkHeader ? '#FFFFFF' : tpl.text,
                borderBottom: `3px solid ${tpl.accent}`,
              }}
            >
              <div className="pdf-company-block">
                <div className="pdf-logo-box">
                  {cfg.companyLogo ? (
                    <img src={cfg.companyLogo} alt={cfg.companyName} />
                  ) : (
                    <Building2 size={24} color={tpl.accent} />
                  )}
                </div>
                <div>
                  <h2 className="pdf-company-name">{cfg.companyName || 'Your Company'}</h2>
                  <div className="pdf-company-meta">
                    {cfg.gstNumber && <span>GSTIN: {cfg.gstNumber}</span>}
                    {cfg.address && <div>{cfg.address}</div>}
                    <div>
                      {[cfg.phone, cfg.email, cfg.website].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pdf-doc-badge-block">
                <div
                  className="pdf-doc-type"
                  style={{ color: isDarkHeader ? '#FFFFFF' : tpl.accent }}
                >
                  {isQuote ? 'QUOTATION' : 'TAX INVOICE'}
                </div>
                <div className="pdf-doc-id">#{doc.id}</div>
                <div className="pdf-doc-date">Date: {doc.date}</div>
                <div className="pdf-doc-date">
                  {isQuote ? `Valid Until: ${doc.validUntil}` : `Due Date: ${doc.dueDate}`}
                </div>
              </div>
            </div>

            {/* Bill To / Quote To */}
            <div className="pdf-parties-row">
              <div>
                <div className="pdf-section-label" style={{ color: tpl.accent }}>
                  {isQuote ? 'QUOTATION FOR' : 'BILL TO'}
                </div>
                <div className="pdf-customer-name">{doc.customerName}</div>
                {doc.customerEmail && <div className="pdf-customer-sub">{doc.customerEmail}</div>}
                {doc.customerPhone && <div className="pdf-customer-sub">{doc.customerPhone}</div>}
              </div>

              <div style={{ textAlign: 'right' }}>
                <div className="pdf-section-label" style={{ color: tpl.accent }}>
                  PROJECT / SUBJECT
                </div>
                <div className="pdf-customer-name">{doc.title}</div>
                <div className="pdf-customer-sub">Status: {doc.status}</div>
              </div>
            </div>

            {/* Items Table */}
            <table className="pdf-table">
              <thead>
                <tr style={{ background: tpl.headerBg, color: isDarkHeader ? '#FFFFFF' : '#14161B' }}>
                  <th>#</th>
                  <th>Item / Description</th>
                  <th style={{ textAlign: 'right' }}>Qty</th>
                  <th style={{ textAlign: 'right' }}>Unit Price</th>
                  <th style={{ textAlign: 'right' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {hasLineItems ? (
                  (doc.items || []).map((item, i) => (
                    <tr key={item.id || i}>
                      <td>{i + 1}</td>
                      <td>{item.name || 'Item'}</td>
                      <td style={{ textAlign: 'right' }}>{item.qty}</td>
                      <td style={{ textAlign: 'right' }}>{formatCurrency(item.price)}</td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>
                        {formatCurrency((item.qty || 0) * (item.price || 0))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td>1</td>
                    <td>{doc.title}</td>
                    <td style={{ textAlign: 'right' }}>1</td>
                    <td style={{ textAlign: 'right' }}>{formatCurrency(totals.subtotal)}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700 }}>
                      {formatCurrency(totals.subtotal)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Totals */}
            <div className="pdf-totals-wrap">
              <div className="pdf-notes-col">
                <div className="pdf-section-label" style={{ color: tpl.accent }}>
                  NOTES &amp; TERMS
                </div>
                <p className="pdf-notes-text">{doc.notes || cfg.footerNote}</p>
              </div>

              <div className="pdf-totals-box" style={{ borderColor: tpl.accent }}>
                <div className="pdf-total-line">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="pdf-total-line">
                    <span>Discount</span>
                    <span>- {formatCurrency(totals.discount)}</span>
                  </div>
                )}
                <div className="pdf-total-line">
                  <span>GST ({isQuote ? doc.taxRate : cfg.gstPercentage}%)</span>
                  <span>{formatCurrency(totals.taxAmount)}</span>
                </div>
                <div
                  className="pdf-total-grand"
                  style={{ background: tpl.accent, color: '#FFFFFF' }}
                >
                  <span>Grand Total</span>
                  <span>{formatCurrency(totals.total)}</span>
                </div>
                {!isQuote && (
                  <>
                    <div className="pdf-total-line">
                      <span>Paid Amount</span>
                      <span>{formatCurrency(doc.paidAmount || 0)}</span>
                    </div>
                    <div className="pdf-total-line" style={{ fontWeight: 700 }}>
                      <span>Balance Due</span>
                      <span>{formatCurrency(Math.max(0, totals.total - Number(doc.paidAmount || 0)))}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="pdf-footer">
              <span>{cfg.footerNote}</span>
              <span>Authorized Signatory</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
