import { useState } from 'react';
import { Card, CardContent, Input, Textarea, Select, Button } from './ui';
import { Loader2, Sparkles } from 'lucide-react';
import { cn } from './ui';

export interface InputData {
  product_name: string;
  product_description: string;
  target_audience: string;
  goal: string;
  tone: string;
}

interface InputPanelProps {
  data: InputData;
  onChange: (data: InputData) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export function InputPanel({ data, onChange, onGenerate, isGenerating }: InputPanelProps) {
  const [showValidation, setShowValidation] = useState(false);

  const handleChange = (field: keyof InputData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleGenerateClick = () => {
    if (!data.product_name.trim() || !data.product_description.trim()) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    onGenerate();
  };

  return (
    <Card className="mb-8 border-zinc-200 dark:border-zinc-800">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Product Name <span className="text-red-500">*</span>
              </label>
              <Input 
                placeholder="e.g. Supabase" 
                value={data.product_name}
                onChange={(e) => handleChange('product_name', e.target.value)}
                className={showValidation && !data.product_name.trim() ? "border-red-500 focus-visible:ring-red-500" : ""}
              />
              {showValidation && !data.product_name.trim() && (
                <p className="text-red-500 text-xs mt-1">Product Name is required</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Target Audience</label>
              <Input 
                placeholder="e.g. Frontend Developers" 
                value={data.target_audience}
                onChange={(e) => handleChange('target_audience', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Goal</label>
                <Input 
                  placeholder="e.g. Drive signups" 
                  value={data.goal}
                  onChange={(e) => handleChange('goal', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Tone</label>
                <Select 
                  value={data.tone}
                  onChange={(e) => handleChange('tone', e.target.value)}
                >
                  <option value="technical">Technical & Precise</option>
                  <option value="fun">Fun & Engaging</option>
                  <option value="viral">Viral & Punchy</option>
                  <option value="professional">Professional & Authoritative</option>
                  <option value="inspirational">Inspirational & Visionary</option>
                  <option value="educational">Educational & Informative</option>
                  <option value="humorous">Humorous & Witty</option>
                </Select>
              </div>
            </div>
          </div>
          <div className="flex flex-col h-full">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
              Product Description <span className="text-red-500">*</span>
            </label>
            <Textarea 
              className={cn("flex-1 resize-none min-h-[120px]", showValidation && !data.product_description.trim() ? "border-red-500 focus-visible:ring-red-500" : "")}
              placeholder="Describe what your product does, key features, and value proposition..."
              value={data.product_description}
              onChange={(e) => handleChange('product_description', e.target.value)}
            />
            {showValidation && !data.product_description.trim() && (
              <p className="text-red-500 text-xs mt-1">Product Description is required</p>
            )}
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button 
            onClick={handleGenerateClick} 
            disabled={isGenerating}
            className="w-full md:w-auto min-w-[160px] bg-emerald-600 hover:bg-emerald-700 text-white border-0"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Strategy...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
