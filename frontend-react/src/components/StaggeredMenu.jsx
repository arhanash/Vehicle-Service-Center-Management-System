/**
 * StaggeredMenu — Digital Wellness style
 * Warm palette, clean list with peach accents.
 */
import React, { useCallback, useLayoutEffect, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import {
  Car, Layers, FileText, ClipboardList, Activity, UserCheck,
  MessageSquare, List, Wallet, Cog, Building, ShoppingCart,
  ChevronRight, X
} from 'lucide-react';

const ICON_MAP = {
  'Vehicle Types': Car, 'Service Categories': Layers,
  'Service Requests': FileText, 'Service Records': ClipboardList,
  'Service Status': Activity, 'Assignments': UserCheck,
  'Feedback': MessageSquare, 'Invoice Items': List,
  'Payment Modes': Wallet, 'Spare Parts': Cog,
  'Suppliers': Building, 'Purchase Orders': ShoppingCart,
};

export function StaggeredMenu({
  items = [], socialItems = [], displaySocials = true,
  displayItemNumbering = true, accentColor = '#FFB7B2',
  colors = ['#292524', '#E8EFE8', '#FDFCF8'],
  isOpen = false, onClose,
}) {
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);
  const overlayRef = useRef(null);
  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const wasOpenRef = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const pre = preLayersRef.current;
      if (!panel) return;
      let layers = [];
      if (pre) layers = Array.from(pre.querySelectorAll('.sm-prelayer'));
      preLayerElsRef.current = layers;
      gsap.set([panel, ...layers], { xPercent: 100 });
      if (overlayRef.current) gsap.set(overlayRef.current, { opacity: 0 });
    });
    return () => ctx.revert();
  }, []);

  const buildOpen = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    const overlay = overlayRef.current;
    if (!panel) return null;
    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-item'));
    const socialTitle = panel.querySelector('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

    if (itemEls.length) gsap.set(itemEls, { yPercent: 60, opacity: 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 15, opacity: 0 });

    const tl = gsap.timeline();
    if (overlay) tl.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0);
    layers.forEach((el, i) => tl.fromTo(el, { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.06));
    const lt = layers.length ? (layers.length - 1) * 0.06 : 0;
    const pt = lt + (layers.length ? 0.06 : 0);
    tl.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: 'power4.out' }, pt);
    if (itemEls.length) tl.to(itemEls, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.04 }, pt + 0.15);
    if (socialTitle || socialLinks.length) {
      const st = pt + 0.35;
      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.4 }, st);
      if (socialLinks.length) tl.to(socialLinks, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06 }, st + 0.04);
    }
    openTlRef.current = tl;
    return tl;
  }, []);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    const overlay = overlayRef.current;
    if (!panel) return;
    const tl = gsap.timeline();
    tl.to([...layers, panel], { xPercent: 100, duration: 0.35, ease: 'power3.in', stagger: { each: 0.04, from: 'end' } });
    if (overlay) tl.to(overlay, { opacity: 0, duration: 0.3 }, 0.1);
    closeTweenRef.current = tl;
  }, []);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) buildOpen();
    else if (!isOpen && wasOpenRef.current) playClose();
    wasOpenRef.current = isOpen;
  }, [isOpen, buildOpen, playClose]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 95, pointerEvents: 'none' }}>
      <div
        ref={overlayRef}
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          backgroundColor: 'rgba(41,37,36,0.3)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      />

      <div ref={preLayersRef} style={{
        position: 'absolute', top: 0, bottom: 0, right: 0,
        width: '420px', maxWidth: '100vw', pointerEvents: 'none', zIndex: 5,
      }}>
        {colors.slice(0, -1).map((c, i) => (
          <div key={i} className="sm-prelayer" style={{ position: 'absolute', inset: 0, background: c }} />
        ))}
      </div>

      <aside ref={panelRef} style={{
        position: 'absolute', top: 0, bottom: 0, right: 0, zIndex: 10,
        pointerEvents: 'auto', display: 'flex', flexDirection: 'column',
        padding: '32px', paddingTop: '28px', overflowY: 'auto',
        width: '420px', maxWidth: '100vw',
        background: colors[colors.length - 1],
        boxShadow: '-4px 0 30px rgba(0,0,0,0.1)',
      }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #e7e5e4',
          }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#292524', letterSpacing: '-0.025em', margin: 0 }}>
                All tables
              </h2>
              <p style={{ fontSize: '13px', color: '#78716C', margin: '2px 0 0' }}>Browse 12 additional data tables</p>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: '10px', borderRadius: '14px', background: '#f5f5f4',
                border: 'none', cursor: 'pointer', color: '#78716C',
                display: 'flex', alignItems: 'center',
              }}
            ><X size={18} /></button>
          </div>

          <nav>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {items.map((item, idx) => {
                const IC = ICON_MAP[item.label] || FileText;
                return (
                  <li key={idx}>
                    <button
                      onClick={() => { item.onClick?.(); onClose?.(); }}
                      className="sm-panel-item"
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
                        padding: '12px 16px', borderRadius: '1.25rem',
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        textAlign: 'left', transition: 'all 0.2s',
                        fontFamily: 'inherit',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = '#E8EFE8';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      {displayItemNumbering && (
                        <span style={{ fontSize: '10px', fontWeight: 700, color: '#a8a29e', width: '20px', flexShrink: 0 }}>
                          {(idx + 1).toString().padStart(2, '0')}
                        </span>
                      )}
                      <div style={{
                        padding: '8px', borderRadius: '12px',
                        background: '#f5f5f4', color: '#78716C', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <IC size={16} />
                      </div>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: '#292524', flex: 1 }}>
                        {item.label}
                      </span>
                      <ChevronRight size={14} style={{ color: '#d6d3d1' }} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {displaySocials && socialItems.length > 0 && (
            <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid #e7e5e4' }}>
              <h3 className="sm-socials-title" style={{
                fontSize: '10px', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.1em', marginBottom: '12px', color: '#a8a29e',
              }}>Quick links</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {socialItems.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { s.onClick?.(); onClose?.(); }}
                    className="sm-socials-link"
                    style={{
                      fontSize: '13px', fontWeight: 600, color: '#78716C',
                      background: '#f5f5f4', border: 'none', cursor: 'pointer',
                      padding: '6px 14px', borderRadius: '1rem', fontFamily: 'inherit',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#FFB7B2'; e.currentTarget.style.color = '#292524'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#f5f5f4'; e.currentTarget.style.color = '#78716C'; }}
                  >{s.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

export default StaggeredMenu;
