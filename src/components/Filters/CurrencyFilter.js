import React from 'react';
import '../../css/Filters.css';

function CurrencyFilter({ currency, setCurrency }) {
  return (
    <select
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
      className="CurrencyFilter"
    >
      <option value="EUR">EUR</option>
      <option value="USD">USD</option>
      <option value="mBTC">mBTC</option>
    </select>
  );
}

export default CurrencyFilter;
