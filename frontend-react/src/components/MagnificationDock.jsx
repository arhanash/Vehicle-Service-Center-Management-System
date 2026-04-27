/**
 * MagnificationDock — Digital Wellness style
 * Warm, minimal dock with peach accents and soft shadows.
 */
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence
} from 'framer-motion';
import React, { Children, cloneElement, useMemo, useRef, useState, useEffect } from 'react';

function DockItem({ children, className = '', onClick, mouseX, spring, distance, magnification, baseItemSize }) {
  const ref = useRef(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, val => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseItemSize };
    return val - rect.x - rect.width / 2;
  });

  const targetSize = useTransform(mouseDistance, [-distance, 0, distance], [baseItemSize, magnification, baseItemSize]);
  const size = useSpring(targetSize, spring);

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size, position: 'relative' }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onClick={onClick}
      className={className}
      tabIndex={0}
      role="button"
    >
      <div style={{
        position: 'relative',
        width: '100%', height: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '1.25rem',
        background: 'rgba(255,255,255,0.7)',
        border: '1px solid rgba(231,229,228,0.5)',
        boxShadow: '0 2px 10px -2px rgba(0,0,0,0.06)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.background = '#FFB7B2';
          e.currentTarget.style.borderColor = '#FFB7B2';
          e.currentTarget.style.boxShadow = '0 4px 20px -2px rgba(255,183,178,0.4)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.7)';
          e.currentTarget.style.borderColor = 'rgba(231,229,228,0.5)';
          e.currentTarget.style.boxShadow = '0 2px 10px -2px rgba(0,0,0,0.06)';
        }}
      >
        {Children.map(children, child =>
          React.isValidElement(child) ? cloneElement(child, { isHovered }) : child
        )}
      </div>
    </motion.div>
  );
}

function DockLabel({ children, className = '', isHovered }) {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    if (!isHovered) return;
    const unsub = isHovered.on('change', v => setIsVisible(v === 1));
    return () => unsub();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          role="tooltip"
          style={{
            position: 'absolute', top: '-36px', left: '50%',
            transform: 'translateX(-50%)', whiteSpace: 'nowrap',
            borderRadius: '1rem', padding: '6px 14px',
            background: '#292524', color: '#FDFCF8',
            fontSize: '12px', fontWeight: 600,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockIcon({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#292524' }}>
      {children}
    </div>
  );
}

export function MagnificationDock({
  items, className = '',
  spring = { mass: 0.1, stiffness: 150, damping: 20 },
  magnification = 62, distance = 140, panelHeight = 64, baseItemSize = 46
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div style={{ display: 'flex', maxWidth: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <div
        onMouseMove={({ pageX }) => mouseX.set(pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        style={{
          display: 'flex', alignItems: 'flex-end', gap: '8px',
          borderRadius: '2rem',
          background: 'rgba(253, 252, 248, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(231,229,228,0.5)',
          padding: '8px 12px',
          height: `${panelHeight}px`,
          boxShadow: '0 4px 20px -2px rgba(0,0,0,0.08)',
        }}
        role="toolbar"
        aria-label="Application dock"
      >
        {items.map((item, i) => (
          <DockItem key={i} onClick={item.onClick} mouseX={mouseX} spring={spring} distance={distance} magnification={magnification} baseItemSize={baseItemSize}>
            <DockIcon>{item.icon}</DockIcon>
            <DockLabel>{item.label}</DockLabel>
          </DockItem>
        ))}
      </div>
    </div>
  );
}

export default MagnificationDock;
