import { useState, useMemo, useCallback } from 'react';
import type { Employee, Department, Location, Status } from '../types';

export const useDashboardFilters = (employees: Employee[]) => {
  const [department, setDepartment] = useState<Department | 'All'>('All');
  const [location, setLocation] = useState<Location | 'All'>('All');
  const [status, setStatus] = useState<Status | 'All'>('All');

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchDept = department === 'All' || employee.department === department;
      const matchLoc = location === 'All' || employee.location === location;
      const matchStatus = status === 'All' || employee.status === status;
      return matchDept && matchLoc && matchStatus;
    });
  }, [employees, department, location, status]);

  const resetFilters = useCallback(() => {
    setDepartment('All');
    setLocation('All');
    setStatus('All');
  }, []);

  return {
    department,
    location,
    status,
    setDepartment,
    setLocation,
    setStatus,
    filteredEmployees,
    resetFilters,
  };
};
