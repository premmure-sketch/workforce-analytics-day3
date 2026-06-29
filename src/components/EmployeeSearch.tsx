import React, { useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface EmployeeSearchProps {
  searchTerm: string;
  searchType: 'name' | 'id';
  onSearchChange: (value: string) => void;
  onChangeSearchType: (type: 'name' | 'id') => void;
  onClear: () => void;
}

export const EmployeeSearch: React.FC<EmployeeSearchProps> = ({
  searchTerm,
  searchType,
  onSearchChange,
  onChangeSearchType,
  onClear,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus Search Input using useRef
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Access DOM Elements using useRef
  const handleClearClick = () => {
    onClear();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>Search Employees</h3>
        
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '2px' }}>
          <button
            onClick={() => onChangeSearchType('name')}
            style={{
              border: 'none',
              background: searchType === 'name' ? 'var(--primary)' : 'transparent',
              color: '#ffffff',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'var(--transition)'
            }}
          >
            By Name
          </button>
          <button
            onClick={() => onChangeSearchType('id')}
            style={{
              border: 'none',
              background: searchType === 'id' ? 'var(--primary)' : 'transparent',
              color: '#ffffff',
              padding: '0.3rem 0.8rem',
              borderRadius: '4px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'var(--transition)'
            }}
          >
            By ID
          </button>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%' }}>
        <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
          <Search size={18} style={{ color: 'var(--text-secondary)' }} />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchType === 'name' ? 'Type employee name...' : 'Type employee ID...'}
          className="input-field"
          style={{ paddingLeft: '2.5rem', paddingRight: searchTerm ? '2.5rem' : '1rem' }}
        />
        {searchTerm && (
          <button
            onClick={handleClearClick}
            style={{
              position: 'absolute',
              right: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              padding: '0'
            }}
            title="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
