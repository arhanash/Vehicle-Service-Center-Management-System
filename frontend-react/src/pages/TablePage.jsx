/**
 * Generic TablePage — renders any CRUD table from config.
 * Supports search, sort, add, edit, delete.
 * 
 * The Modal is rendered via a React portal to document.body
 * so it sits OUTSIDE the blur wrapper in App.jsx.
 */
import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { TABLES } from '../config';
import { fetchAll, createRecord, updateRecord, deleteRecord } from '../api';
import { showToast } from '../components/Toast';
import { Modal } from '../components/Modal';
import { Search, Plus, Pencil, Trash2, ArrowUpDown, Loader2, AlertTriangle } from 'lucide-react';

export function TablePage({ tableKey, onModalChange }) {
  const cfg = TABLES[tableKey];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({});

  // Delete confirmation state
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Notify parent when modal opens/closes
  const setModalState = useCallback((open) => {
    setModalOpen(open);
    onModalChange?.(open);
  }, [onModalChange]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await fetchAll(tableKey);
      setData(rows);
    } catch {
      setData([]);
      showToast('Failed to load data', true);
    } finally {
      setLoading(false);
    }
  }, [tableKey]);

  useEffect(() => {
    setSearch('');
    setSortKey(null);
    load();
  }, [tableKey, load]);

  // Filter
  const filtered = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    return data.filter(r =>
      Object.values(r).some(v => String(v).toLowerCase().includes(q))
    );
  }, [data, search]);

  // Sort
  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      let va = a[sortKey] ?? '';
      let vb = b[sortKey] ?? '';
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortDir === 'asc' ? va - vb : vb - va;
      }
      return sortDir === 'asc'
        ? String(va).localeCompare(String(vb))
        : String(vb).localeCompare(String(va));
    });
  }, [filtered, sortKey, sortDir]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  // Format cell value
  const formatCell = (col, value) => {
    if (value === null || value === undefined) return '—';
    if (col.type === 'number' && col.label.match(/cost|price|total|tax|amount|fee|labor|charge/i)) {
      return `₹${value}`;
    }
    return String(value);
  };

  // Modal handlers
  const openAdd = () => {
    setEditId(null);
    const initial = {};
    cfg.cols.filter(c => c.key !== cfg.pk).forEach(c => { initial[c.key] = ''; });
    setFormData(initial);
    setModalState(true);
  };

  const openEdit = (row) => {
    setEditId(row[cfg.pk]);
    const initial = {};
    cfg.cols.filter(c => c.key !== cfg.pk).forEach(c => { initial[c.key] = row[c.key] ?? ''; });
    setFormData(initial);
    setModalState(true);
  };

  const closeModal = () => {
    setModalState(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId !== null) {
        await updateRecord(tableKey, editId, formData);
        showToast('Updated successfully!');
      } else {
        await createRecord(tableKey, formData);
        showToast('Added successfully!');
      }
      closeModal();
      load();
    } catch (err) {
      showToast(err.message || 'Operation failed', true);
    }
  };

  const confirmDelete = async () => {
    if (deleteId === null) return;
    setDeleting(true);
    try {
      await deleteRecord(tableKey, deleteId);
      showToast('Deleted!');
      setDeleteId(null);
      onModalChange?.(false);
      load();
    } catch (err) {
      showToast(err.message || 'Delete failed', true);
    } finally {
      setDeleting(false);
    }
  };

  const openDeleteConfirm = (id) => {
    setDeleteId(id);
    onModalChange?.(true);
  };

  const cancelDelete = () => {
    setDeleteId(null);
    onModalChange?.(false);
  };

  if (!cfg) return <div className="text-slate-500 p-8">Table not found.</div>;

  // Modal rendered via portal to document.body (outside the blur wrapper)
  const modalPortal = createPortal(
    <Modal
      isOpen={modalOpen}
      onClose={closeModal}
      title={editId !== null ? `Edit ${cfg.label.replace(/s$/, '')}` : `Add ${cfg.label.replace(/s$/, '')}`}
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          {cfg.cols.filter(c => c.key !== cfg.pk).map(col => {
            const inputType = col.type === 'date' ? 'date' : col.type === 'number' ? 'number' : 'text';
            return (
              <div key={col.key}>
                <label style={{
                  display: 'block', fontSize: '11px', fontWeight: 700,
                  color: '#78716C', textTransform: 'uppercase',
                  letterSpacing: '0.05em', marginBottom: '6px',
                }}>{col.label}</label>
                <input
                  name={col.key} type={inputType}
                  step={inputType === 'number' ? '0.01' : undefined}
                  value={formData[col.key] ?? ''}
                  onChange={e => setFormData(prev => ({ ...prev, [col.key]: e.target.value }))}
                  placeholder={col.label}
                  style={{
                    width: '100%', padding: '10px 14px', borderRadius: '1rem',
                    border: '1px solid rgba(231,229,228,0.5)', fontSize: '14px',
                    fontFamily: 'inherit', backgroundColor: 'rgba(255,255,255,0.6)',
                    outline: 'none', transition: 'all 0.2s ease', color: '#292524'
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = '#FFB7B2';
                    e.target.style.boxShadow = '0 0 0 3px rgba(255,183,178,0.2)';
                    e.target.style.backgroundColor = '#ffffff';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = 'rgba(231,229,228,0.5)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.backgroundColor = 'rgba(255,255,255,0.6)';
                  }}
                />
              </div>
            );
          })}
        </div>
        <div style={{ paddingTop: '24px', display: 'flex', gap: '12px' }}>
          <button
            type="button" onClick={closeModal}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: '1rem',
              fontWeight: 600, fontSize: '14px', color: '#78716C',
              backgroundColor: '#f5f5f4', border: 'none',
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e7e5e4'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f5f5f4'}
          >Cancel</button>
          <button
            type="submit"
            style={{
              flex: 1, padding: '12px 16px', borderRadius: '1rem',
              fontWeight: 600, fontSize: '14px', color: '#292524',
              backgroundColor: '#FFB7B2', border: 'none',
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: '0 4px 14px rgba(255,183,178,0.3)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f5948d'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#FFB7B2'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >Save</button>
        </div>
      </form>
    </Modal>,
    document.body
  );

  return (
    <div className="animate-reveal">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#292524', margin: '0 0 4px', letterSpacing: '-0.025em' }}>
            {cfg.label}
          </h2>
          <p style={{ fontSize: '14px', color: '#78716C', margin: 0 }}>{sorted.length} records found</p>
        </div>
        <button
          onClick={openAdd}
          style={{
            background: '#FFB7B2', color: '#292524',
            padding: '10px 20px', borderRadius: '2rem',
            fontWeight: 600, fontSize: '14px', border: 'none',
            display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(255,183,178,0.3)', transition: 'all 0.2s ease',
            fontFamily: 'inherit'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#f5948d'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#FFB7B2'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <Plus size={18} /> Add New
        </button>
      </div>

      {/* Table Container */}
      <div className="card-soft" style={{ overflow: 'hidden' }}>
        {/* Search */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(231,229,228,0.5)' }}>
          <div style={{ position: 'relative', maxWidth: '320px' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#a8a29e' }} />
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search..."
              style={{
                width: '100%', padding: '10px 14px 10px 38px', borderRadius: '1.5rem',
                border: '1px solid rgba(231,229,228,0.5)', background: 'rgba(255,255,255,0.6)',
                fontSize: '14px', outline: 'none', transition: 'all 0.2s ease', fontFamily: 'inherit', color: '#292524'
              }}
              onFocus={e => { e.target.style.borderColor = '#FFB7B2'; e.target.style.boxShadow = '0 0 0 3px rgba(255,183,178,0.1)'; e.target.style.background = '#fff'; }}
              onBlur={e => { e.target.style.borderColor = 'rgba(231,229,228,0.5)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(255,255,255,0.6)'; }}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'rgba(245,245,244,0.5)', borderBottom: '1px solid rgba(231,229,228,0.5)' }}>
              <tr>
                {cfg.cols.map(col => (
                  <th
                    key={col.key} onClick={() => handleSort(col.key)}
                    style={{
                      padding: '16px 24px', fontSize: '11px', fontWeight: 700, color: '#78716C',
                      textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer',
                      whiteSpace: 'nowrap', userSelect: 'none'
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      {col.label}
                      <ArrowUpDown size={12} style={{ opacity: sortKey === col.key ? 1 : 0.3, color: sortKey === col.key ? '#FFB7B2' : 'inherit' }} />
                    </span>
                  </th>
                ))}
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: 700, color: '#78716C', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={cfg.cols.length + 1} style={{ textAlign: 'center', padding: '60px', color: '#a8a29e' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <Loader2 size={18} className="animate-spin" /> Loading...
                    </div>
                  </td>
                </tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={cfg.cols.length + 1} style={{ textAlign: 'center', padding: '60px', color: '#a8a29e', fontSize: '14px' }}>
                    No data found.
                  </td>
                </tr>
              ) : (
                sorted.map((row, ri) => (
                  <tr key={row[cfg.pk] ?? ri} style={{ borderBottom: '1px solid rgba(231,229,228,0.3)', transition: 'background-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,245,244,0.4)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    {cfg.cols.map(col => (
                      <td key={col.key} style={{ padding: '16px 24px', fontSize: '14px', color: '#292524' }}>
                        {formatCell(col, row[col.key])}
                      </td>
                    ))}
                    <td style={{ padding: '16px 24px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        onClick={() => openEdit(row)} title="Edit"
                        style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: '32px', height: '32px', borderRadius: '10px',
                          background: 'transparent', border: 'none', cursor: 'pointer',
                          color: '#a8a29e', transition: 'all 0.2s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#292524'; e.currentTarget.style.background = '#E8EFE8'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#a8a29e'; e.currentTarget.style.background = 'transparent'; }}
                      ><Pencil size={16} /></button>
                      <button
                        onClick={() => openDeleteConfirm(row[cfg.pk])} title="Delete"
                        style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: '32px', height: '32px', borderRadius: '10px',
                          background: 'transparent', border: 'none', cursor: 'pointer',
                          color: '#a8a29e', transition: 'all 0.2s', marginLeft: '4px'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fef2f2'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#a8a29e'; e.currentTarget.style.background = 'transparent'; }}
                      ><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal rendered as portal to document.body (outside blur wrapper) */}
      {modalPortal}

      {/* Delete confirmation modal */}
      {createPortal(
        deleteId !== null && (
          <>
            <div
              onClick={cancelDelete}
              style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                zIndex: 99998,
                backgroundColor: 'rgba(15, 23, 42, 0.4)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
              }}
            />
            <div style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              zIndex: 99999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none',
            }}>
              <div style={{
                backgroundColor: '#fff', borderRadius: '16px', padding: '28px',
                maxWidth: '400px', width: '90%', textAlign: 'center',
                boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                border: '1px solid #e2e8f0',
                pointerEvents: 'auto',
              }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '1.5rem',
                  backgroundColor: '#fef2f2', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <AlertTriangle size={28} style={{ color: '#ef4444' }} />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#292524', margin: '0 0 8px', letterSpacing: '-0.025em' }}>
                  Delete Record?
                </h3>
                <p style={{ fontSize: '15px', color: '#78716C', margin: '0 0 32px' }}>
                  This action cannot be undone. The record will be permanently removed.
                </p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={cancelDelete}
                    style={{
                      flex: 1, padding: '12px', borderRadius: '1.25rem',
                      fontWeight: 600, fontSize: '15px', color: '#78716C',
                      backgroundColor: '#f5f5f4', border: 'none',
                      cursor: 'pointer', fontFamily: 'inherit',
                      transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e7e5e4'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f5f5f4'}
                  >Cancel</button>
                  <button
                    onClick={confirmDelete}
                    disabled={deleting}
                    style={{
                      flex: 1, padding: '12px', borderRadius: '1.25rem',
                      fontWeight: 600, fontSize: '15px', color: '#FDFCF8',
                      backgroundColor: '#ef4444', border: 'none',
                      cursor: deleting ? 'wait' : 'pointer', fontFamily: 'inherit',
                      boxShadow: '0 4px 14px rgba(239,68,68,0.2)',
                      opacity: deleting ? 0.7 : 1, transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={e => { if (!deleting) e.currentTarget.style.backgroundColor = '#dc2626'; }}
                    onMouseLeave={e => { if (!deleting) e.currentTarget.style.backgroundColor = '#ef4444'; }}
                  >{deleting ? 'Deleting...' : 'Delete'}</button>
                </div>
              </div>
            </div>
          </>
        ),
        document.body
      )}
    </div>
  );
}
