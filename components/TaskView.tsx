
import React from 'react';
import type { Task } from '../types';

interface TaskViewProps {
  tasks: Task[];
  completedTasks: Set<number>;
  onComplete: (taskId: number, reward: number) => void;
}

const TaskView: React.FC<TaskViewProps> = ({ tasks, completedTasks, onComplete }) => {
  return (
    <div className="p-2 space-y-3">
      <h3 className="font-bold text-lg text-sky-300 mb-2 border-b border-sky-800 pb-2">🚀 Available Tasks</h3>
      {tasks.map((task) => (
        <div key={task.id} className="bg-sky-900/50 p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-white">{task.title}</h4>
              <p className="text-sm text-gray-300 mt-1">{task.description}</p>
              <p className="text-sm text-yellow-400 font-bold mt-2">
                Reward: {task.reward.toLocaleString()} SHIB
              </p>
            </div>
            <button
              onClick={() => onComplete(task.id, task.reward)}
              disabled={completedTasks.has(task.id)}
              className="ml-4 px-4 py-2 text-sm font-semibold text-white rounded-lg transition-colors duration-200 disabled:bg-green-600 disabled:cursor-not-allowed bg-sky-600 hover:bg-sky-500"
            >
              {completedTasks.has(task.id) ? 'Done' : 'Do it'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskView;
