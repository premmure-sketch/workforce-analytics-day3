import React from 'react';
import { RotateCcw, RefreshCw } from 'lucide-react';
import type { Department, Location, Status } from '../types';

interface DashboardFiltersProps {
  department: Department | 'All';
  location: Location | 'All';
  status: Status | 'All';
  setDepartment: (dept: Department | 'All') => void;
  setLocation: (loc: Location | 'All') => void;
  setStatus: (status: Status | 'All') => void;
  onReset: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const DashboardFilters: React.FC<DashboardFiltersProps> = ({
  department,
  location,
  status,
  setDepartment,
  setLocation,
  setStatus,
  onReset,
  onRefresh,
  isRefreshing,
}) => {
  const departments: (Department | 'All')[] = [
    'All',
    'Engineering',
    'Product',
    'Design',
    'Sales',
    'Marketing',
    'HR',
    'Finance',
  ];
  const locations: (Location | 'All')[] = ['All', 'San Francisco', 'New York', 'London', 'Tokyo', 'Berlin'];
  const statuses: (Status | 'All')[] = ['All', 'Active', 'Inactive'];

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Filters</h3>
        <button
          onClick={onRefresh}
          className="btn btn-secondary"
          style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}
          title="Refresh dashboard data"
          disabled={isRefreshing}
        >
          <RefreshCw 
            size={14} 
            style={{ 
              animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
              transformOrigin: 'center'
            }} 
          />
          {isRefreshing ? 'Refreshed!' : 'Refresh'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value as Department | 'All')}
            className="select-field"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Location</label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as Location | 'All')}
            className="select-field"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status | 'All')}
            className="select-field"
          >
            {statuses.map((st) => (
              <option key={st} value={st} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onReset}
        className="btn btn-secondary"
        style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}
      >
        <RotateCcw size={16} />
        Reset Filters
      </button>

      {/* Embedded CSS animation for spinner in case we want to be safe */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
