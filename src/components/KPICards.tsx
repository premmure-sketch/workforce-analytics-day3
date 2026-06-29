import React from 'react';
import { Users, UserCheck, UserMinus, Activity, UserPlus, Award } from 'lucide-react';

interface KPICardsProps {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  attritionRate: number;
  hiringRate: number;
  skillCoverage: number;
}

export const KPICards: React.FC<KPICardsProps> = ({
  totalEmployees,
  activeEmployees,
  inactiveEmployees,
  attritionRate,
  hiringRate,
  skillCoverage,
}) => {
  const cards = [
    {
      title: 'Total Headcount',
      value: totalEmployees,
      icon: <Users size={20} className="text-cyan" />,
      subtitle: 'Overall talent database',
    },
    {
      title: 'Active Employees',
      value: activeEmployees,
      icon: <UserCheck size={20} className="text-success" />,
      subtitle: 'Currently operational',
    },
    {
      title: 'Inactive Staff',
      value: inactiveEmployees,
      icon: <UserMinus size={20} className="text-danger" />,
      subtitle: 'On leave or departed',
    },
    {
      title: 'Attrition Rate',
      value: `${attritionRate}%`,
      icon: <Activity size={20} className="text-warning" />,
      subtitle: 'Departed percentage',
    },
    {
      title: 'Hiring Rate',
      value: `${hiringRate}%`,
      icon: <UserPlus size={20} className="text-primary" />,
      subtitle: 'Recent growth index',
    },
    {
      title: 'Skill Coverage',
      value: `${skillCoverage}%`,
      icon: <Award size={20} className="text-cyan" />,
      subtitle: 'Avg team competency',
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((card, index) => (
        <div key={index} className="glass-panel" style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {card.title}
            </span>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {card.icon}
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: '0.25rem 0', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
              {card.value}
            </h2>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{card.subtitle}</span>
        </div>
      ))}
    </div>
  );
};
