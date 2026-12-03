import React, { useState } from 'react';
import { formatCurrency } from '../data/store';

export default function ProductAutocomplete({
  value,
  onChangeText,
  onSelectProduct,
  products = [],
  scope = 'Both',
  placeholder = 'Type 1+ letter to suggest or enter manually...',
  required = false,
}) {
  const [open, setOpen] = useState(false);

  const q = (value || '').trim().toLowerCase();
  const matches =
    q.length >= 1
      ? products
          .filter((p) => {
            const scopeMatch = p.scope === 'Both' || p.scope === scope;
            return scopeMatch && p.name.toLowerCase().includes(q);
          })
          .slice(0, 6)
      : [];

  return (
    <div className="ac-wrap">
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        required={required}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onChange={(e) => {
          onChangeText(e.target.value);
          setOpen(true);
        }}
      />

      {open && matches.length > 0 && (
        <div className="ac-dropdown">
          {matches.map((p) => (
            <button
              key={p.id}
              type="button"
              className="ac-item"
              onMouseDown={(e) => {
                e.preventDefault();
                onSelectProduct(p);
                setOpen(false);
              }}
            >
              <span className="ac-name">{p.name}</span>
              <span className="ac-meta">
                <span className="ac-scope">{p.scope}</span>
                <strong>{formatCurrency(p.price)}</strong>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
