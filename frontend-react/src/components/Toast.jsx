/**
 * Toast — Digital Wellness style
 * Warm colors, rounded, renders via portal.
 */
import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, XCircle, X } from 'lucide-react';

let toastIdCounter = 0;
let addToastGlobal = null;

export function showToast(message, isError = false) {
  addToastGlobal?.(message, isError);
}

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, isError = false) => {
    const id = ++toastIdCounter;
    setToasts(prev => [...prev, { id, message, isError }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  useEffect(() => {
    addToastGlobal = addToast;
    return () => { addToastGlobal = null; };
  }, [addToast]);

  return createPortal(
    <div style={{
      position: 'fixed', bottom: '96px', right: '24px',
      zIndex: 999999, display: 'flex', flexDirection: 'column',
      gap: '8px', pointerEvents: 'none',
    }}>
      {toasts.map(toast => (
        <div key={toast.id} style={{
          pointerEvents: 'auto',
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '14px 20px', borderRadius: '2rem',
          fontSize: '14px', fontWeight: 500, fontFamily: "'Outfit', sans-serif",
          color: toast.isError ? '#FDFCF8' : '#292524',
          backgroundColor: toast.isError ? '#ef4444' : '#292524',
          boxShadow: '0 8px 24px -4px rgba(0,0,0,0.2)',
          animation: 'fadeInUp 0.3s ease-out',
          ...(toast.isError ? {} : { color: '#FDFCF8' }),
        }}>
          {toast.isError
            ? <XCircle size={18} style={{ flexShrink: 0, color: '#fecaca' }} />
            : <CheckCircle size={18} style={{ flexShrink: 0, color: '#FFB7B2' }} />
          }
          <span>{toast.message}</span>
          <button
            onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
            style={{
              marginLeft: '8px', padding: '2px', borderRadius: '50%',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'rgba(255,255,255,0.5)', display: 'flex',
            }}
          ><X size={14} /></button>
        </div>
      ))}
    </div>,
    document.body
  );
}
