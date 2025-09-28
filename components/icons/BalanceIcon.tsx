
import React from 'react';

const BalanceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M4.5 3.75a3 3 0 00-3 3v.75h21v-.75a3 3 0 00-3-3h-15z" />
    <path
      fillRule="evenodd"
      d="M1.5 9.75v6.75a3 3 0 003 3h15a3 3 0 003-3v-6.75H1.5zm9.75 5.25a.75.75 0 01-.75-.75V12a.75.75 0 011.5 0v2.25a.75.75 0 01-.75.75z"
      clipRule="evenodd"
    />
  </svg>
);

export default BalanceIcon;
