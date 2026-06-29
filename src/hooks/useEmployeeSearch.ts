import { useState, useMemo, useCallback } from 'react';
import type { Employee } from '../types';

export const useEmployeeSearch = (employees: Employee[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'id'>('name');

  const filteredEmployees = useMemo(() => {
    if (!searchTerm.trim()) return employees;
    const term = searchTerm.toLowerCase().trim();
    return employees.filter((employee) => {
      if (searchType === 'id') {
        return employee.id.toLowerCase().includes(term);
      }
      return employee.name.toLowerCase().includes(term);
    });
  }, [employees, searchTerm, searchType]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const changeSearchType = useCallback((type: 'name' | 'id') => {
    setSearchType(type);
  }, []);

  const resetSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  return {
    searchTerm,
    searchType,
    filteredEmployees,
    handleSearchChange,
    changeSearchType,
    resetSearch,
  };
};
