import React from 'react';

export function EmptyState({ icon: Icon, title, message }) {
  return (
    <div className="empty-state animate-fade-in">
      {Icon && <Icon className="empty-state-icon" size={48} />}
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
