import { useMemo } from 'react';
import type { Employee } from '../types';

export const useKPICalculator = (employees: Employee[]) => {
  return useMemo(() => {
    const total = employees.length;
    const active = employees.filter((e) => e.status === 'Active').length;
    const inactive = total - active;

    const attritionRate = total > 0 ? parseFloat(((inactive / total) * 100).toFixed(1)) : 0;

    const newHires = employees.filter((e) => e.isNewHire).length;
    const hiringRate = active > 0 ? parseFloat(((newHires / active) * 100).toFixed(1)) : 0;

    const activeEmployees = employees.filter((e) => e.status === 'Active');
    const totalSkills = activeEmployees.reduce((sum, e) => sum + e.skillScore, 0);
    const skillCoverage = activeEmployees.length > 0 
      ? parseFloat((totalSkills / activeEmployees.length).toFixed(1)) 
      : 0;

    return {
      totalEmployees: total,
      activeEmployees: active,
      inactiveEmployees: inactive,
      attritionRate,
      hiringRate,
      skillCoverage,
    };
  }, [employees]);
};
