import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Employee } from '../types';

interface EmployeeTableProps {
  employees: Employee[];
  currentPage: number;
  totalPages: number;
  onNextPage: () => void;
  onPrevPage: () => void;
  onGoToPage: (page: number) => void;
  totalFilteredCount: number;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  currentPage,
  totalPages,
  onNextPage,
  onPrevPage,
  onGoToPage,
  totalFilteredCount,
}) => {
  return (
    <div className="glass-panel fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          Workforce Register <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 400 }}>({totalFilteredCount} matching)</span>
        </h3>
      </div>

      <div className="table-container">
        {employees.length === 0 ? (
          <div style={{ padding: '3rem 1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No employees match the specified filters and query.
          </div>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>ID</th>
                <th>Department</th>
                <th>Location</th>
                <th>Status</th>
                <th>Skill Rating</th>
                <th>Join Date</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="fade-in">
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, var(--primary) 0%, var(--cyan) 100%)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          boxShadow: '0 4px 10px rgba(99, 102, 241, 0.2)'
                        }}
                      >
                        {emp.avatar}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{emp.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{emp.role}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <code style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem' }}>{emp.id}</code>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{emp.department}</td>
                  <td style={{ fontSize: '0.85rem' }}>{emp.location}</td>
                  <td>
                    <span className={`badge ${emp.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${emp.skillScore}%` }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
                        {emp.skillScore}%
                      </span>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {new Date(emp.joinDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Showing page {currentPage} of {totalPages}
          </span>
          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            <button
              onClick={onPrevPage}
              disabled={currentPage === 1}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.5rem', minWidth: '32px', opacity: currentPage === 1 ? 0.4 : 1 }}
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => onGoToPage(page)}
                className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.8rem',
                  minWidth: '32px',
                }}
              >
                {page}
              </button>
            ))}
            <button
              onClick={onNextPage}
              disabled={currentPage === totalPages}
              className="btn btn-secondary"
              style={{ padding: '0.35rem 0.5rem', minWidth: '32px', opacity: currentPage === totalPages ? 0.4 : 1 }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
