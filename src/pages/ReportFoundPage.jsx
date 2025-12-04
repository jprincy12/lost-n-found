// src/pages/ReportFoundPage.jsx

import React from 'react';
import ReportItemForm from '../components/ReportItemForm.jsx';

function ReportFoundPage() {
  return (
    <div className="page-container">
      {/* We render the same form, but tell it it's "found" */}
      <ReportItemForm formType="found" />
    </div>
  );
}

export default ReportFoundPage;