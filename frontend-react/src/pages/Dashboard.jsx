/**
 * Dashboard — Digital Wellness style
 * Warm, minimal aesthetic with sage/lavender/peach palette.
 */
import React, { useEffect, useState } from 'react';
import { fetchStats } from '../api';
import { showToast } from '../components/Toast';
import {
  Users, Truck, Wrench, HardHat, Receipt, CreditCard,
  ArrowRight, Activity, Sparkles
} from 'lucide-react';

const statCards = [
  { key: 'customer', label: 'Customers', icon: Users, bg: '#E8EFE8' },
  { key: 'vehicle', label: 'Vehicles', icon: Truck, bg: '#EFEDF4' },
  { key: 'service', label: 'Services', icon: Wrench, bg: '#FFB7B2' },
  { key: 'mechanic', label: 'Mechanics', icon: HardHat, bg: '#E8EFE8' },
  { key: 'invoice', label: 'Invoices', icon: Receipt, bg: '#EFEDF4' },
  { key: 'payment', label: 'Payments', icon: CreditCard, bg: '#FFB7B2' },
];

const quickActions = [
  { key: 'customer', label: 'Customers', icon: Users, primary: true },
  { key: 'vehicle', label: 'Vehicles', icon: Truck },
  { key: 'service', label: 'Services', icon: Wrench },
  { key: 'mechanic', label: 'Mechanics', icon: HardHat },
  { key: 'fulldata', label: 'Full Data', icon: Activity },
];

export function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchStats()
      .then(setStats)
      .catch(() => showToast('Backend not running!', true))
      .finally(() => setLoading(false));
  }, []);

  const totalRecords = Object.values(stats).reduce((a, b) => (a || 0) + (b || 0), 0);

  return (
    <div className="animate-reveal">
      {/* Hero Header */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{
          fontSize: '48px',
          fontWeight: 700,
          color: '#292524',
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
          margin: '0 0 8px',
        }}>
          Welcome back<span className="font-cursive" style={{ fontSize: '56px', color: '#FFB7B2' }}>, admin</span>
        </h2>
        <p style={{ fontSize: '16px', color: '#78716C', margin: 0, fontWeight: 400 }}>
          Your service center at a glance.
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '16px',
        marginBottom: '32px',
      }}>
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <button
              key={card.key}
              onClick={() => onNavigate(card.key)}
              className="animate-reveal"
              style={{
                animationDelay: `${i * 80}ms`,
                animationFillMode: 'both',
                background: 'rgba(255,255,255,0.65)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(231,229,228,0.5)',
                borderRadius: '2rem',
                padding: '24px',
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: '0 4px 20px -2px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 8px 30px -4px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px -2px rgba(0,0,0,0.05)';
              }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '14px',
                backgroundColor: card.bg, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <Icon size={20} style={{ color: '#292524' }} />
              </div>
              <p style={{
                fontSize: '11px', fontWeight: 600, color: '#78716C',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                margin: '0 0 4px',
              }}>{card.label}</p>
              <p style={{
                fontSize: '28px', fontWeight: 700, color: '#292524',
                margin: 0, letterSpacing: '-0.025em',
              }}>
                {loading ? '—' : (stats[card.key] ?? '—')}
              </p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="card-soft animate-reveal delay-4" style={{
        padding: '28px', marginBottom: '24px',
        animationFillMode: 'both',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Sparkles size={18} style={{ color: '#FFB7B2' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#292524', margin: 0 }}>
            Quick actions
          </h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {quickActions.map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.key}
                onClick={() => onNavigate(action.key)}
                style={{
                  padding: '10px 20px', borderRadius: '2rem',
                  fontWeight: 600, fontSize: '14px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'all 0.2s ease',
                  ...(action.primary ? {
                    background: '#FFB7B2', color: '#292524',
                    boxShadow: '0 4px 14px rgba(255,183,178,0.3)',
                  } : {
                    background: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(231,229,228,0.5)',
                    color: '#78716C',
                  }),
                }}
                onMouseEnter={e => {
                  if (!action.primary) e.currentTarget.style.background = 'rgba(255,255,255,0.9)';
                }}
                onMouseLeave={e => {
                  if (!action.primary) e.currentTarget.style.background = 'rgba(255,255,255,0.6)';
                }}
              >
                <Icon size={16} />
                {action.label}
                {action.primary && <ArrowRight size={14} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Banner */}
      <div className="animate-reveal delay-5" style={{
        animationFillMode: 'both',
        background: 'linear-gradient(135deg, #292524 0%, #44403c 100%)',
        borderRadius: '2rem',
        padding: '28px 32px',
        color: '#FDFCF8',
        boxShadow: '0 4px 20px -2px rgba(0,0,0,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 6px', letterSpacing: '-0.025em' }}>
              Vehicle service management
            </h3>
            <p style={{ fontSize: '14px', color: '#a8a29e', margin: 0, maxWidth: '600px' }}>
              Manage 18 database tables with full CRUD operations. Use the dock below for primary navigation, or the menu button for all tables.
            </p>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,183,178,0.15)',
            borderRadius: '2rem', padding: '10px 20px',
            fontSize: '14px', fontWeight: 600, color: '#FFB7B2',
          }}>
            <Activity size={16} />
            {totalRecords} total records
          </div>
        </div>
      </div>
    </div>
  );
}
