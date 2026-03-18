import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button } from './ui';
import { CopyButton } from './CopyButton';
import { motion } from 'motion/react';
import { Download, Loader2, RefreshCw } from 'lucide-react';

interface OutputPanelProps {
  module: string;
  data: any;
  isLoading: boolean;
  regeneratingKeys: string[];
  onRegenerate: (sectionKey: string) => void;
}

export function OutputPanel({ module, data, isLoading, regeneratingKeys, onRegenerate }: OutputPanelProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-500">
        <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
        <p className="text-lg font-medium animate-pulse">Generating DevRel strategy...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-400 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
        <p className="text-lg">Fill out the form above to generate your strategy.</p>
      </div>
    );
  }

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${module}-strategy.json`);
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const renderCard = (title: string, content: React.ReactNode, copyText: string, delay: number, sectionKey: string) => {
    const isRegenerating = regeneratingKeys.includes(sectionKey);
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay * 0.1, duration: 0.4 }}
      >
        <Card className="overflow-hidden border-zinc-200 dark:border-zinc-800 relative">
          <CardHeader className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-100 dark:border-zinc-800 flex flex-row items-center justify-between py-4">
            <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{title}</CardTitle>
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onRegenerate(sectionKey)}
                disabled={isRegenerating}
                className="h-8 px-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                title="Regenerate this section"
              >
                {isRegenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </Button>
              <CopyButton text={copyText} />
            </div>
          </CardHeader>
          <CardContent className="p-6 prose prose-zinc dark:prose-invert max-w-none relative">
            {isRegenerating && (
              <div className="absolute inset-0 bg-white/50 dark:bg-zinc-950/50 flex items-center justify-center z-10 rounded-b-xl">
                 <Loader2 className="h-6 w-6 animate-spin text-emerald-500" />
              </div>
            )}
            {content}
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end mb-4">
        <Button variant="outline" size="sm" onClick={handleDownloadJson} className="gap-2">
          <Download className="w-4 h-4" />
          Download JSON
        </Button>
      </div>
      
      {module === 'content' && (
        <>
          {renderCard(
            "Content Plan",
            <div className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{data.contentPlan}</div>,
            data.contentPlan,
            0,
            "contentPlan"
          )}
          {renderCard(
            "Twitter Thread",
            <div className="space-y-4">
              {data.twitterThread?.map((tweet: string, i: number) => (
                <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800">
                  <p className="text-sm text-zinc-700 dark:text-zinc-300">{tweet}</p>
                </div>
              ))}
            </div>,
            data.twitterThread?.join('\n\n'),
            1,
            "twitterThread"
          )}
          {renderCard(
            "LinkedIn Post",
            <div className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{data.linkedInPost}</div>,
            data.linkedInPost,
            2,
            "linkedInPost"
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderCard(
              "Blog Outline",
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {data.blogOutline?.map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>,
              data.blogOutline?.join('\n'),
              3,
              "blogOutline"
            )}
            {renderCard(
              "Repurposing Ideas",
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {data.repurposingIdeas?.map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>,
              data.repurposingIdeas?.join('\n'),
              4,
              "repurposingIdeas"
            )}
          </div>
          {renderCard(
            "YouTube Script",
            <div className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{data.youtubeScript}</div>,
            data.youtubeScript,
            5,
            "youtubeScript"
          )}
        </>
      )}

      {module === 'events' && (
        <>
          {renderCard(
            "Event Strategy",
            <div className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{data.eventStrategy}</div>,
            data.eventStrategy,
            0,
            "eventStrategy"
          )}
          {renderCard(
            "Event Ideas",
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.eventIdeas?.map((idea: any, i: number) => (
                <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800">
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{idea.title}</h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{idea.description}</p>
                </div>
              ))}
            </div>,
            data.eventIdeas?.map((i: any) => `${i.title}\n${i.description}`).join('\n\n'),
            1,
            "eventIdeas"
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderCard(
              "Talk Outline",
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {data.talkOutline?.map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>,
              data.talkOutline?.join('\n'),
              2,
              "talkOutline"
            )}
            {renderCard(
              "Distribution Plan",
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {data.distributionPlan?.map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>,
              data.distributionPlan?.join('\n'),
              3,
              "distributionPlan"
            )}
          </div>
          {renderCard(
            "Engagement Plan",
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-emerald-600 dark:text-emerald-400 mb-3">Before</h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {data.engagementPlan?.before?.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-600 dark:text-amber-400 mb-3">During</h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {data.engagementPlan?.during?.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-3">After</h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {data.engagementPlan?.after?.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>,
            `Before:\n${data.engagementPlan?.before?.join('\n')}\n\nDuring:\n${data.engagementPlan?.during?.join('\n')}\n\nAfter:\n${data.engagementPlan?.after?.join('\n')}`,
            4,
            "engagementPlan"
          )}
        </>
      )}

      {module === 'demo' && (
        <>
          {renderCard(
            "Selected Demo",
            <div className="p-6 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
              <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-100 mb-2">{data.selectedDemo?.title}</h3>
              <p className="text-emerald-800 dark:text-emerald-200">{data.selectedDemo?.description}</p>
            </div>,
            `${data.selectedDemo?.title}\n${data.selectedDemo?.description}`,
            0,
            "selectedDemo"
          )}
          
          {renderCard(
            "Demo Concepts",
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.demoConcepts?.map((idea: any, i: number) => (
                <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800">
                  <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{idea.title}</h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{idea.description}</p>
                </div>
              ))}
            </div>,
            data.demoConcepts?.map((i: any) => `${i.title}\n${i.description}`).join('\n\n'),
            1,
            "demoConcepts"
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderCard(
              "Tech Stack",
              <div className="flex flex-wrap gap-2">
                {data.techStack?.map((tech: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>,
            data.techStack?.join(', '),
              2,
              "techStack"
            )}
            {renderCard(
              "Architecture",
              <div className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{data.architecture}</div>,
              data.architecture,
              3,
              "architecture"
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {renderCard(
              "User Flow",
              <ol className="list-decimal pl-5 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
                {data.userFlow?.map((step: string, i: number) => (
                  <li key={i} className="pl-2">{step}</li>
                ))}
              </ol>,
              data.userFlow?.map((s: string, i: number) => `${i+1}. ${s}`).join('\n'),
              4,
              "userFlow"
            )}
            {renderCard(
              "Build Prompts",
              <div className="space-y-4">
                {data.buildPrompts?.map((prompt: string, i: number) => (
                  <div key={i} className="p-4 bg-zinc-900 dark:bg-black rounded-lg border border-zinc-800">
                    <code className="text-sm text-emerald-400 font-mono block whitespace-pre-wrap">{prompt}</code>
                  </div>
                ))}
              </div>,
              data.buildPrompts?.join('\n\n'),
              5,
              "buildPrompts"
            )}
          </div>
        </>
      )}
    </div>
  );
}
