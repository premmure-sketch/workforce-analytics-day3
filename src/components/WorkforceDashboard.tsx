import React, { useState, useCallback, useEffect } from 'react';
import { mockEmployees as initialEmployees } from '../data/mockEmployees';
import { useEmployeeSearch } from '../hooks/useEmployeeSearch';
import { useDashboardFilters } from '../hooks/useDashboardFilters';
import { useKPICalculator } from '../hooks/useKPICalculator';
import { usePagination } from '../hooks/usePagination';
import { KPICards } from './KPICards';
import { DashboardFilters } from './DashboardFilters';
import { EmployeeSearch } from './EmployeeSearch';
import { EmployeeTable } from './EmployeeTable';
import { LayoutDashboard, Terminal } from 'lucide-react';
import type { Employee } from '../types';

export const WorkforceDashboard: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showConsoleAlert, setShowConsoleAlert] = useState(false);
  const [consoleMsg, setConsoleMsg] = useState('');

  const {
    searchTerm,
    searchType,
    filteredEmployees: searchedEmployees,
    handleSearchChange,
    changeSearchType,
    resetSearch,
  } = useEmployeeSearch(employees);

  const {
    department,
    location,
    status,
    setDepartment,
    setLocation,
    setStatus,
    filteredEmployees: finalFilteredEmployees,
    resetFilters,
  } = useDashboardFilters(searchedEmployees);


  const kpis = useKPICalculator(finalFilteredEmployees);


  const {
    currentPage,
    totalPages,
    paginatedItems,
    nextPage,
    prevPage,
    goToPage,
  } = usePagination(finalFilteredEmployees, 6);

  
  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    triggerConsoleLog('Triggered: Refresh Dashboard data (Simulated API update)');
    
    setTimeout(() => {
      // Slightly fluctuate skill scores to make visual changes obvious on refresh
      setEmployees((prev) =>
        prev.map((emp) => ({
          ...emp,
          skillScore: Math.min(
            100,
            Math.max(65, emp.skillScore + Math.floor(Math.random() * 9) - 4)
          ),
        }))
      );
      setIsRefreshing(false);
    }, 800);
  }, []);

 
  const handleReset = useCallback(() => {
    resetSearch();
    resetFilters();
    triggerConsoleLog('Triggered: Reset Search & Dashboard Filters');
  }, [resetSearch, resetFilters]);

  const triggerConsoleLog = (message: string) => {
    setConsoleMsg(message);
    setShowConsoleAlert(true);
  };

  useEffect(() => {
    if (showConsoleAlert) {
      const timer = setTimeout(() => setShowConsoleAlert(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConsoleAlert]);

  return (
    <div className="dashboard-container">
      {/* Education Console Notification Toast */}
      {showConsoleAlert && (
        <div
          className="fade-in"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#1e293b',
            border: '1px solid var(--primary)',
            color: '#ffffff',
            padding: '1rem 1.25rem',
            borderRadius: '12px',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.9rem'
          }}
        >
          <Terminal size={18} className="text-cyan" />
          <span>{consoleMsg}</span>
        </div>
      )}

      
      <div className="dashboard-header">
        <div className="dashboard-title-area">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <LayoutDashboard className="text-primary" size={28} />
            <h1>Workforce Analytics</h1>
          </div>
          <p>Real-time competency, sizing, and attrition metrics platform</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={handleReset} className="btn btn-secondary">
            Reset Dashboard
          </button>
          <button onClick={handleRefresh} className="btn btn-primary" disabled={isRefreshing}>
            Refresh Analytics
          </button>
        </div>
      </div>

      <KPICards {...kpis} />

     
      <div className="filters-search-row">
      
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <EmployeeSearch
            searchTerm={searchTerm}
            searchType={searchType}
            onSearchChange={handleSearchChange}
            onChangeSearchType={changeSearchType}
            onClear={resetSearch}
          />
          
          <DashboardFilters
            department={department}
            location={location}
            status={status}
            setDepartment={setDepartment}
            setLocation={setLocation}
            setStatus={setStatus}
            onReset={handleReset}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />
        </div>

        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <EmployeeTable
            employees={paginatedItems}
            currentPage={currentPage}
            totalPages={totalPages}
            onNextPage={nextPage}
            onPrevPage={prevPage}
            onGoToPage={goToPage}
            totalFilteredCount={finalFilteredEmployees.length}
          />
        </div>
      </div>

    </div>
  );
};
