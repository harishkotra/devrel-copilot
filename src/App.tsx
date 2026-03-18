import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { InputPanel, type InputData } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { SettingsModal } from './components/SettingsModal';
import { generateDevRelStrategy, regenerateSection, type ModuleType } from './lib/gemini';
import { AlertCircle } from 'lucide-react';
import { DEFAULT_SETTINGS, type AppSettings } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('content');
  const [inputData, setInputData] = useState<InputData>({
    product_name: '',
    product_description: '',
    target_audience: '',
    goal: '',
    tone: 'technical',
  });
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [regeneratingKeys, setRegeneratingKeys] = useState<string[]>([]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('devrel_copilot_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('devrel_copilot_settings', JSON.stringify(settings));
  }, [settings]);
  
  // Store results per tab so switching tabs doesn't lose data
  const [results, setResults] = useState<Record<string, any>>({});

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const result = await generateDevRelStrategy({
        ...inputData,
        module: activeTab as ModuleType,
      }, settings);
      
      setResults(prev => ({
        ...prev,
        [activeTab]: result
      }));
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An error occurred while generating the strategy.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerateSection = async (sectionKey: string) => {
    setRegeneratingKeys(prev => [...prev, sectionKey]);
    try {
      const newValue = await regenerateSection({
        ...inputData,
        module: activeTab as ModuleType,
      }, sectionKey, results[activeTab], settings);
      
      setResults(prev => ({
        ...prev,
        [activeTab]: {
          ...prev[activeTab],
          [sectionKey]: newValue
        }
      }));
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : `An error occurred while regenerating ${sectionKey}.`);
    } finally {
      setRegeneratingKeys(prev => prev.filter(k => k !== sectionKey));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex font-sans text-zinc-900 dark:text-zinc-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onOpenSettings={() => setIsSettingsOpen(true)} />
      
      <main className="flex-1 ml-64 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          <header className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              {activeTab === 'content' && 'Content Engine'}
              {activeTab === 'events' && 'Event Planner'}
              {activeTab === 'demo' && 'Demo Generator'}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400">
              Generate structured, actionable DevRel strategies and assets using {settings.activeProvider === 'gemini' ? 'Google Gemini' : settings.activeProvider}.
            </p>
          </header>

          <InputPanel 
            data={inputData} 
            onChange={setInputData} 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          {error && (
            <div className="mb-8 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg flex items-start gap-3 text-red-800 dark:text-red-200">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold">Error generating strategy</h4>
                <p className="text-sm opacity-90">{error}</p>
              </div>
            </div>
          )}

          <div className="pb-24">
            <OutputPanel 
              module={activeTab} 
              data={results[activeTab]} 
              isLoading={isGenerating} 
              regeneratingKeys={regeneratingKeys}
              onRegenerate={handleRegenerateSection}
            />
          </div>
        </div>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={setSettings}
      />
    </div>
  );
}
