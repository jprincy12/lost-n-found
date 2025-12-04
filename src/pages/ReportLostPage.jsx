// src/pages/ReportLostPage.jsx

import React from 'react';
import ReportItemForm from '../components/ReportItemForm.jsx';

function ReportLostPage() {
  return (
    <div className="page-container">
      {/* We render the form and tell it what type it is */}
      <ReportItemForm formType="lost" />
    </div>
  );
}

export default ReportLostPage;