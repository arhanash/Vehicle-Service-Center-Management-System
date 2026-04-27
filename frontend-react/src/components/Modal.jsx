/**
 * Modal — Digital Wellness style
 * Warm, rounded containers with peach accent buttons.
 */
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="modal-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 99998,
              backgroundColor: 'rgba(41, 37, 36, 0.4)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          />
          <motion.div
            key="modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '16px', pointerEvents: 'none',
            }}
          >
            <div onClick={e => e.stopPropagation()} style={{
              backgroundColor: '#FDFCF8',
              width: '100%', maxWidth: '512px',
              borderRadius: '2rem',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.2)',
              overflow: 'hidden',
              border: '1px solid rgba(231,229,228,0.5)',
              pointerEvents: 'auto',
            }}>
              <div style={{
                padding: '20px 28px',
                borderBottom: '1px solid #e7e5e4',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <h3 style={{
                  fontSize: '20px', fontWeight: 700, color: '#292524',
                  letterSpacing: '-0.025em', margin: 0,
                }}>{title}</h3>
                <button
                  onClick={onClose}
                  style={{
                    padding: '8px', borderRadius: '12px',
                    background: 'transparent', border: 'none',
                    cursor: 'pointer', color: '#78716C',
                    display: 'flex', alignItems: 'center',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f5f5f4'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <X size={20} />
                </button>
              </div>
              <div style={{ padding: '28px' }}>{children}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
