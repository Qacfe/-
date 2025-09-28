
import React from 'react';
import TaskIcon from './icons/TaskIcon';
import BalanceIcon from './icons/BalanceIcon';
import AffiliateIcon from './icons/AffiliateIcon';

interface BottomNavProps {
  onTasksClick: () => void;
  onBalanceClick: () => void;
  onAffiliatesClick: () => void;
}

const BottomNavButton: React.FC<{
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}> = ({ onClick, icon, label }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center w-full py-2 text-gray-300 hover:bg-sky-800/50 hover:text-white rounded-lg transition-colors duration-200"
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({
  onTasksClick,
  onBalanceClick,
  onAffiliatesClick,
}) => {
  return (
    <div className="bg-[#17212b] p-2 border-t border-sky-900/50 shadow-lg">
      <div className="grid grid-cols-3 gap-2">
        <BottomNavButton
          onClick={onTasksClick}
          icon={<TaskIcon className="w-6 h-6" />}
          label="Tasks"
        />
        <BottomNavButton
          onClick={onBalanceClick}
          icon={<BalanceIcon className="w-6 h-6" />}
          label="Balance"
        />
        <BottomNavButton
          onClick={onAffiliatesClick}
          icon={<AffiliateIcon className="w-6 h-6" />}
          label="Affiliates"
        />
      </div>
    </div>
  );
};

export default BottomNav;
