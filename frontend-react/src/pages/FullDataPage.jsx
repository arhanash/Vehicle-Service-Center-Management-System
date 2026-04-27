/**
 * Full Data page — joined view across Customer → Vehicle → Service → Mechanic.
 */
import React, { useEffect, useState } from 'react';
import { fetchFullData } from '../api';
import { showToast } from '../components/Toast';
import { Database, Loader2 } from 'lucide-react';

export function FullDataPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchFullData()
      .then(setData)
      .catch(() => {
        setData([]);
        showToast('Failed to load full data', true);
      })
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'customer_name', label: 'Customer' },
    { key: 'vehicle_number', label: 'Vehicle' },
    { key: 'model', label: 'Model' },
    { key: 'service_name', label: 'Service' },
    { key: 'service_cost', label: 'Cost' },
    { key: 'completion_status', label: 'Status' },
    { key: 'mechanic_name', label: 'Mechanic' },
  ];

  return (
    <div className="animate-reveal">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <Database size={24} style={{ color: '#FFB7B2' }} />
          <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#292524', margin: 0, letterSpacing: '-0.025em' }}>
            Full Data View
          </h2>
        </div>
        <p style={{ fontSize: '14px', color: '#78716C', margin: 0 }}>
          Customer → Vehicle → Service → Mechanic
        </p>
      </div>

      {/* Table Container */}
      <div className="card-soft" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'rgba(245,245,244,0.5)', borderBottom: '1px solid rgba(231,229,228,0.5)' }}>
              <tr>
                {columns.map(col => (
                  <th key={col.key} style={{
                    padding: '16px 24px', fontSize: '11px', fontWeight: 700, color: '#78716C',
                    textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap'
                  }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '60px', color: '#a8a29e' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <Loader2 size={18} className="animate-spin" /> Loading...
                    </div>
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '60px', color: '#a8a29e', fontSize: '14px' }}>
                    No data found.
                  </td>
                </tr>
              ) : (
                data.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(231,229,228,0.3)', transition: 'background-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,245,244,0.4)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: 600, color: '#292524' }}>{row.customer_name || '—'}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#78716C' }}>{row.vehicle_number || '—'}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#78716C' }}>{row.model || '—'}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#78716C' }}>{row.service_name || '—'}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#78716C' }}>₹{row.service_cost || 0}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{
                        display: 'inline-flex', padding: '4px 10px', borderRadius: '1rem',
                        fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em',
                        ...(row.completion_status === 'Completed'
                          ? { background: '#E8EFE8', color: '#292524' }
                          : row.completion_status === 'In Progress'
                            ? { background: '#FFB7B2', color: '#292524' }
                            : { background: '#f5f5f4', color: '#78716C' })
                      }}>
                        {row.completion_status || '—'}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#78716C' }}>{row.mechanic_name || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
