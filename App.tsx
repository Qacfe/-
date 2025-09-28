
import React, { useState, useEffect, useCallback } from 'react';
import type { Message, Task } from './types';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import BottomNav from './components/BottomNav';
import TaskView from './components/TaskView';
import { generateTasks } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Set<number>>(new Set());
  const [balance, setBalance] = useState(125000);
  const [affiliates, setAffiliates] = useState(3);
  const [isLoading, setIsLoading] = useState(false);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const addMessage = useCallback((sender: 'user' | 'bot', content: React.ReactNode) => {
    setMessages(prev => [
      ...prev,
      { id: Date.now(), sender, content, timestamp: getTime() },
    ]);
  }, []);

  useEffect(() => {
    addMessage('bot', 
      <div>
        <h2 className="text-lg font-bold text-sky-300">Welcome to the Shiba Task Bot! 🐕</h2>
        <p className="mt-2">I'm here to help you earn $SHIB tokens.</p>
        <p className="mt-1">You can complete simple tasks or invite your friends to boost your earnings.</p>
        <p className="mt-2">Use the buttons below to navigate.</p>
      </div>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
        const fetchedTasks = await generateTasks();
        setTasks(fetchedTasks);
        return fetchedTasks;
    } catch (error) {
        console.error("Failed to fetch tasks", error);
        addMessage('bot', 'Sorry, I couldn\'t fetch the tasks right now. Please try again later.');
        return [];
    } finally {
        setIsLoading(false);
    }
  }, [addMessage]);

  const handleTasksClick = async () => {
    addMessage('user', '🚀 Tasks');
    const currentTasks = tasks.length > 0 ? tasks : await handleFetchTasks();
    if(currentTasks.length > 0) {
      addMessage('bot', <TaskView tasks={currentTasks} completedTasks={completedTasks} onComplete={handleTaskComplete} />);
    }
  };

  const handleTaskComplete = (taskId: number, reward: number) => {
    if(completedTasks.has(taskId)) return;

    setBalance(prev => prev + reward);
    setCompletedTasks(prev => new Set(prev).add(taskId));

    const taskTitle = tasks.find(t => t.id === taskId)?.title || 'a task';
    
    addMessage('bot', `🎉 Congratulations! You completed "${taskTitle}" and earned ${reward.toLocaleString()} $SHIB.`);
  };

  const handleBalanceClick = () => {
    addMessage('user', '💰 Balance');
    addMessage('bot', 
      <div>
        <h3 className="font-bold text-lg text-yellow-300 mb-2">💰 Your Balance</h3>
        <p className="text-2xl font-bold">{balance.toLocaleString()} $SHIB</p>
        <p className="text-sm text-gray-300 mt-2">Keep completing tasks to increase your earnings!</p>
      </div>
    );
  };
  
  const handleAffiliatesClick = () => {
    addMessage('user', '🤝 Affiliates');
    const referralBonus = affiliates * 25000;
    addMessage('bot', 
      <div>
        <h3 className="font-bold text-lg text-green-300 mb-2">🤝 Affiliate Program</h3>
        <p>Invite friends and earn 25,000 $SHIB for each referral!</p>
        <div className="mt-3 bg-gray-900/50 p-2 rounded-lg text-center">
            <p className="text-sm text-gray-400">Your Referral Link:</p>
            <p className="text-md font-mono text-sky-400 break-all">https://t.me/shiba_task_bot?start=ref12345</p>
        </div>
        <div className="mt-3 text-sm">
            <p><span className="font-semibold">{affiliates}</span> friends joined</p>
            <p><span className="font-semibold">{referralBonus.toLocaleString()} $SHIB</span> earned from referrals</p>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gray-800">
      <div className="w-full max-w-md h-full md:h-[90vh] md:max-h-[800px] bg-[#0e1621] flex flex-col shadow-2xl md:rounded-xl overflow-hidden">
        <Header />
        <ChatWindow messages={messages} isLoading={isLoading} />
        <BottomNav
          onTasksClick={handleTasksClick}
          onBalanceClick={handleBalanceClick}
          onAffiliatesClick={handleAffiliatesClick}
        />
      </div>
    </div>
  );
};

export default App;
