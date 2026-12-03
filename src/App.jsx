import React, { useEffect, useState } from 'react';
import './App.css';
import TopNav from './components/TopNav';
import LeftColumn from './components/LeftColumn';
import CenterColumn from './components/CenterColumn';
import RightColumn from './components/RightColumn';
import QuotationView from './components/QuotationView';
import BillingView from './components/BillingView';
import HistoryView from './components/HistoryView';
import SettingsView from './components/SettingsView';
import UsersView from './components/UsersView';
import ProductsView from './components/ProductsView';
import LoginView from './components/LoginView';
import EditProfileModal from './components/EditProfileModal';
import PdfPreviewModal from './components/PdfPreviewModal';
import {
  INITIAL_QUOTATIONS,
  INITIAL_BILLS,
  INITIAL_SETTINGS,
  INITIAL_PRODUCTS,
  calcQuotationTotals,
  collectUniqueCustomers,
} from './data/store';
import {
  fetchAllFromBackend,
  apiCreateQuotation,
  apiUpdateQuotation,
  apiDeleteQuotation,
  apiCreateBill,
  apiUpdateBill,
  apiDeleteBill,
  apiSaveSettings,
  apiLogin,
  apiFetchUsers,
  apiCreateUser,
  apiUpdateUser,
  apiDeleteUser,
  apiFetchProducts,
  apiCreateProduct,
  apiUpdateProduct,
  apiDeleteProduct,
  apiFetchTrashedQuotes,
  apiRestoreQuote,
  apiForceDeleteQuote,
  apiFetchTrashedBills,
  apiRestoreBill,
  apiForceDeleteBill,
} from './data/api';

const STORAGE_QUOTES = 'quotebill_quotations_v1';
const STORAGE_BILLS = 'quotebill_bills_v1';
const STORAGE_SETTINGS = 'quotebill_settings_v1';
const STORAGE_USER = 'quotebill_user_v1';
const STORAGE_USERS_LIST = 'quotebill_users_list_v1';
const STORAGE_PRODUCTS = 'quotebill_products_v1';
const STORAGE_TRASH_QUOTES = 'quotebill_trash_quotes_v1';
const STORAGE_TRASH_BILLS = 'quotebill_trash_bills_v1';

const DEFAULT_USERS = [
  { id: 1, name: 'Jacob', email: 'jacob@quotebill.in', role: 'Admin', avatar: '' },
  { id: 2, name: 'Priya Nair', email: 'priya@quotebill.in', role: 'Staff', avatar: '' },
  { id: 3, name: 'Arjun Kumar', email: 'arjun@quotebill.in', role: 'Viewer', avatar: '' },
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER);
      return saved ? JSON.parse(saved) : DEFAULT_USERS[0];
    } catch {
      return DEFAULT_USERS[0];
    }
  });

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USERS_LIST);
      return saved ? JSON.parse(saved) : DEFAULT_USERS;
    } catch {
      return DEFAULT_USERS;
    }
  });

  const [activeNav, setActiveNav] = useState('dashboard');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [timeframe, setTimeframe] = useState('Weekly');
  const [selectedDay, setSelectedDay] = useState(22);
  const [dashFromDate, setDashFromDate] = useState('');
  const [dashToDate, setDashToDate] = useState('');
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const [quotations, setQuotations] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QUOTES);
      return saved ? JSON.parse(saved) : INITIAL_QUOTATIONS;
    } catch {
      return INITIAL_QUOTATIONS;
    }
  });

  const [bills, setBills] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BILLS);
      return saved ? JSON.parse(saved) : INITIAL_BILLS;
    } catch {
      return INITIAL_BILLS;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SETTINGS);
      return saved ? { ...INITIAL_SETTINGS, ...JSON.parse(saved) } : INITIAL_SETTINGS;
    } catch {
      return INITIAL_SETTINGS;
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [trashedQuotes, setTrashedQuotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TRASH_QUOTES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [trashedBills, setTrashedBills] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TRASH_BILLS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [pdfPreview, setPdfPreview] = useState(null);

  useEffect(() => {
    let active = true;
    fetchAllFromBackend()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.quotations) && data.quotations.length > 0) {
          setQuotations(data.quotations);
        }
        if (Array.isArray(data.bills) && data.bills.length > 0) {
          setBills(data.bills);
        }
        if (data.settings) {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .catch(() => {});

    apiFetchUsers()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setUsers(list);
        }
      })
      .catch(() => {});

    apiFetchProducts()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setProducts(list);
        }
      })
      .catch(() => {});

    apiFetchTrashedQuotes()
      .then((list) => {
        if (active && Array.isArray(list)) setTrashedQuotes(list);
      })
      .catch(() => {});

    apiFetchTrashedBills()
      .then((list) => {
        if (active && Array.isArray(list)) setTrashedBills(list);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_QUOTES, JSON.stringify(quotations));
  }, [quotations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_BILLS, JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_USERS_LIST, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_TRASH_QUOTES, JSON.stringify(trashedQuotes));
  }, [trashedQuotes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_TRASH_BILLS, JSON.stringify(trashedBills));
  }, [trashedBills]);

  const handleLogin = async (email, password) => {
    try {
      const res = await apiLogin(email, password);
      if (res?.user) {
        setCurrentUser(res.user);
        setActiveNav('dashboard');
        return;
      }
    } catch (err) {
      // Fallback check against local users if backend is offline
      const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (match && password === 'password123') {
        setCurrentUser(match);
        setActiveNav('dashboard');
        return;
      }
      throw new Error(err?.message?.includes('401') ? 'Invalid email or password' : 'Invalid email or password');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSaveProfile = (updated) => {
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? { ...u, ...updated } : u)));
    setEditProfileOpen(false);
    if (updated.id) {
      apiUpdateUser(updated.id, updated).catch(() => {});
    }
  };

  const handleCreateUser = async (payload) => {
    try {
      const created = await apiCreateUser(payload);
      setUsers((prev) => [...prev, created]);
    } catch {
      setUsers((prev) => [...prev, { ...payload, id: Date.now(), avatar: '' }]);
    }
  };

  const handleUpdateUser = async (id, payload) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...payload } : u)));
    if (currentUser?.id === id) {
      setCurrentUser((prev) => ({ ...prev, ...payload }));
    }
    apiUpdateUser(id, payload).catch(() => {});
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    apiDeleteUser(id).catch(() => {});
  };

  const handleSaveQuotation = (quote, isEdit) => {
    setQuotations((prev) =>
      isEdit ? prev.map((q) => (q.id === quote.id ? quote : q)) : [quote, ...prev]
    );
    (isEdit ? apiUpdateQuotation(quote) : apiCreateQuotation(quote)).catch(() => {});
  };

  const handleDeleteQuotation = (id) => {
    const target = quotations.find((q) => q.id === id);
    setQuotations((prev) => prev.filter((q) => q.id !== id));
    if (target) setTrashedQuotes((prev) => [target, ...prev]);
    apiDeleteQuotation(id).catch(() => {});
  };

  const handleRestoreQuote = (id) => {
    const target = trashedQuotes.find((q) => q.id === id);
    if (!target) return;
    setTrashedQuotes((prev) => prev.filter((q) => q.id !== id));
    setQuotations((prev) => [target, ...prev]);
    apiRestoreQuote(id).catch(() => {});
  };

  const handleForceDeleteQuote = (id) => {
    setTrashedQuotes((prev) => prev.filter((q) => q.id !== id));
    apiForceDeleteQuote(id).catch(() => {});
  };

  const handleConvertToBill = (quote) => {
    const { total } = calcQuotationTotals(quote);
    const newInvoice = {
      id: `INV-${Math.floor(2086 + Math.random() * 900)}`,
      customerName: quote.customerName,
      customerEmail: quote.customerEmail,
      customerPhone: quote.customerPhone || '',
      quotationId: quote.id,
      title: quote.title,
      date: new Date().toISOString().slice(0, 10),
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      amount: total,
      taxRate: quote.taxRate ?? settings.gstPercentage,
      discount: quote.discount ?? 0,
      paidAmount: 0,
      status: 'Pending',
      method: 'Pending',
      notes: quote.notes || '',
      items: (quote.items || []).map((it) => ({ ...it })),
    };
    const updatedQuote = { ...quote, status: 'Approved' };
    setBills((prev) => [newInvoice, ...prev]);
    setQuotations((prev) =>
      prev.map((q) => (q.id === quote.id ? updatedQuote : q))
    );
    apiCreateBill(newInvoice).catch(() => {});
    apiUpdateQuotation(updatedQuote).catch(() => {});
  };

  const handleSaveBill = (bill, isEdit) => {
    setBills((prev) =>
      isEdit ? prev.map((b) => (b.id === bill.id ? bill : b)) : [bill, ...prev]
    );
    (isEdit ? apiUpdateBill(bill) : apiCreateBill(bill)).catch(() => {});
  };

  const handleMarkPaid = (id) => {
    const target = bills.find((b) => b.id === id);
    if (!target) return;
    const updated = {
      ...target,
      status: 'Paid',
      paidAmount: target.amount,
      method: 'UPI / Bank',
    };
    setBills((prev) => prev.map((b) => (b.id === id ? updated : b)));
    apiUpdateBill(updated).catch(() => {});
  };

  const handleDeleteBill = (id) => {
    const target = bills.find((b) => b.id === id);
    setBills((prev) => prev.filter((b) => b.id !== id));
    if (target) setTrashedBills((prev) => [target, ...prev]);
    apiDeleteBill(id).catch(() => {});
  };

  const handleRestoreBill = (id) => {
    const target = trashedBills.find((b) => b.id === id);
    if (!target) return;
    setTrashedBills((prev) => prev.filter((b) => b.id !== id));
    setBills((prev) => [target, ...prev]);
    apiRestoreBill(id).catch(() => {});
  };

  const handleForceDeleteBill = (id) => {
    setTrashedBills((prev) => prev.filter((b) => b.id !== id));
    apiForceDeleteBill(id).catch(() => {});
  };

  const handleSaveSettings = (next) => {
    setSettings(next);
    apiSaveSettings(next).catch(() => {});
  };

  const handleCreateProduct = async (payload) => {
    try {
      const created = await apiCreateProduct(payload);
      setProducts((prev) => [...prev, created]);
    } catch {
      setProducts((prev) => [...prev, { ...payload, id: Date.now() }]);
    }
  };

  const handleUpdateProduct = (id, payload) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...payload } : p)));
    apiUpdateProduct(id, payload).catch(() => {});
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    apiDeleteProduct(id).catch(() => {});
  };

  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  const dashQuotes = quotations.filter((q) => {
    if (dashFromDate && q.date < dashFromDate) return false;
    if (dashToDate && q.date > dashToDate) return false;
    return true;
  });

  const dashBills = bills.filter((b) => {
    if (dashFromDate && b.date < dashFromDate) return false;
    if (dashToDate && b.date > dashToDate) return false;
    return true;
  });

  const totalBilled = dashBills.reduce((s, b) => s + Number(b.amount || 0), 0);
  const totalCollected = dashBills.reduce((s, b) => s + Number(b.paidAmount || 0), 0);
  const collectionPct = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0;
  const customers = collectUniqueCustomers(quotations, bills);

  return (
    <>
      <div className="edu-backdrop-stripes" aria-hidden="true" />
      <main className="edu-shell">
        <TopNav
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          collectionPct={collectionPct}
          currentUser={currentUser}
          onEditProfile={() => setEditProfileOpen(true)}
          onLogout={handleLogout}
        />

        <div className="edu-workspace">
          {activeNav === 'dashboard' && (
            <div className="edu-grid">
              <LeftColumn
                quotations={dashQuotes}
                bills={dashBills}
                selectedFilter={selectedFilter}
                onSelectFilter={setSelectedFilter}
                onNavigate={setActiveNav}
              />
              <CenterColumn
                timeframe={timeframe}
                setTimeframe={setTimeframe}
                selectedFilter={selectedFilter}
                onSelectFilter={setSelectedFilter}
                quotations={dashQuotes}
                bills={dashBills}
                trashedQuotes={trashedQuotes}
                trashedBills={trashedBills}
                onRestoreQuote={handleRestoreQuote}
                onForceDeleteQuote={handleForceDeleteQuote}
                onRestoreBill={handleRestoreBill}
                onForceDeleteBill={handleForceDeleteBill}
                onNavigate={setActiveNav}
              />
              <RightColumn
                selectedDay={selectedDay}
                setSelectedDay={setSelectedDay}
                bills={dashBills}
                fromDate={dashFromDate}
                toDate={dashToDate}
                onChangeFromDate={setDashFromDate}
                onChangeToDate={setDashToDate}
                onClearDates={() => {
                  setDashFromDate('');
                  setDashToDate('');
                }}
                onNavigate={setActiveNav}
              />
            </div>
          )}

          {activeNav === 'quotations' && (
            <QuotationView
              quotations={quotations}
              products={products}
              customers={customers}
              defaultGst={settings.gstPercentage}
              onSaveQuotation={handleSaveQuotation}
              onDeleteQuotation={handleDeleteQuotation}
              onConvertToBill={handleConvertToBill}
              onPreviewPdf={(quote, autoPrint = false) =>
                setPdfPreview({ type: 'quotation', data: quote, settings, autoPrint })
              }
              onQuickSaveProduct={handleCreateProduct}
            />
          )}

          {activeNav === 'billing' && (
            <BillingView
              bills={bills}
              products={products}
              customers={customers}
              defaultGst={settings.gstPercentage}
              onSaveBill={handleSaveBill}
              onMarkPaid={handleMarkPaid}
              onDeleteBill={handleDeleteBill}
              onPreviewPdf={(bill, autoPrint = false) =>
                setPdfPreview({ type: 'billing', data: bill, settings, autoPrint })
              }
              onQuickSaveProduct={handleCreateProduct}
            />
          )}

          {activeNav === 'products' && (
            <ProductsView
              products={products}
              onCreateProduct={handleCreateProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onBack={() => setActiveNav('dashboard')}
            />
          )}

          {activeNav === 'history' && (
            <HistoryView
              bills={bills}
              quotations={quotations}
              onPreviewBillPdf={(bill) =>
                setPdfPreview({ type: 'billing', data: bill, settings })
              }
              onPreviewQuotePdf={(quote) =>
                setPdfPreview({ type: 'quotation', data: quote, settings })
              }
            />
          )}

          {activeNav === 'users' && (
            <UsersView
              users={users}
              currentUser={currentUser}
              onCreateUser={handleCreateUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
            />
          )}

          {activeNav === 'settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={handleSaveSettings}
              onPreviewSample={(sample) => setPdfPreview(sample)}
            />
          )}
        </div>
      </main>

      {editProfileOpen && (
        <EditProfileModal
          user={currentUser}
          onSave={handleSaveProfile}
          onClose={() => setEditProfileOpen(false)}
        />
      )}

      {pdfPreview && (
        <PdfPreviewModal
          preview={pdfPreview}
          onClose={() => setPdfPreview(null)}
        />
      )}
    </>
  );
}
