import React, { useState } from 'react';

export default function CustomerAutocomplete({
  value,
  onChangeText,
  onSelectCustomer,
  customers = [],
  placeholder = 'Customer name...',
  required = false,
}) {
  const [open, setOpen] = useState(false);

  const q = (value || '').trim().toLowerCase();
  const matches =
    q.length >= 1
      ? customers
          .filter((c) => c.name.toLowerCase().includes(q))
          .slice(0, 5)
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
          {matches.map((c) => (
            <button
              key={c.name}
              type="button"
              className="ac-item"
              onMouseDown={(e) => {
                e.preventDefault();
                onSelectCustomer(c);
                setOpen(false);
              }}
            >
              <span className="ac-name">{c.name}</span>
              <span className="ac-meta" style={{ fontSize: 11, color: '#6b7280' }}>
                {c.phone || c.email || 'Saved customer'}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
