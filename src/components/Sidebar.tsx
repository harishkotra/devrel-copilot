import { LayoutDashboard, Calendar, Code2, Moon, Sun, Settings } from 'lucide-react';
import { cn } from './ui';
import { useEffect, useState } from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSettings: () => void;
}

export function Sidebar({ activeTab, setActiveTab, onOpenSettings }: SidebarProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleDark = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const tabs = [
    { id: 'content', label: 'Content Engine', icon: LayoutDashboard },
    { id: 'events', label: 'Event Planner', icon: Calendar },
    { id: 'demo', label: 'Demo Generator', icon: Code2 },
  ];

  return (
    <div className="w-64 bg-zinc-950 text-zinc-50 flex flex-col h-screen fixed left-0 top-0 border-r border-zinc-800">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
          <Code2 className="w-6 h-6 text-emerald-400" />
          DevRel Copilot
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-zinc-800 text-white" 
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>
      <div className="px-4 pb-4 space-y-2">
        <button 
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200 transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
      <div className="p-4 border-t border-zinc-800 flex items-center justify-between">
        <div className="text-xs text-zinc-500">
          DevRel Command Center v1.0
        </div>
        <button 
          onClick={toggleDark}
          className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-md transition-colors"
          title="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
