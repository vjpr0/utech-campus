import React from 'react';
import { PortalTopbar } from '../components/PortalTopbar';

export const AcademyPortal: React.FC = () => {
  return (
    <div className="ct-academy-shell">
      <PortalTopbar />
      <iframe
        src="/academy.html"
        title="Trung tâm học tập CTECH"
        className="ct-academy-frame"
      />
    </div>
  );
};
