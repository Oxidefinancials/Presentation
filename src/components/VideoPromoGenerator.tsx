import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, X, Sparkles, Loader2, Play, Download, AlertCircle } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface VideoPromoGeneratorProps {
  onClose: () => void;
}

export default function VideoPromoGenerator({ onClose }: VideoPromoGeneratorProps) {
  const [prompt, setPrompt] = useState('A cinematic 4k video of a modern Nigerian farm with thriving green crops, irrigation systems in place, and a sunrise casting a golden glow over the fields, representing agricultural growth and food security.');
  const [status, setStatus] = useState<'idle' | 'checking-key' | 'generating' | 'completed' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [operationId, setOperationId] = useState<string | null>(null);

  const checkApiKey = async () => {
    try {
      const hasKey = await (window as any).aistudio?.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio?.openSelectKey();
      }
      return true;
    } catch (err) {
      console.error('Error checking API key:', err);
      return false;
    }
  };

  const generateVideo = async () => {
    setStatus('checking-key');
    const ok = await checkApiKey();
    if (!ok) {
      setStatus('error');
      setErrorMessage('Failed to select an API key. Please ensure you select a valid key from a paid Google Cloud project.');
      return;
    }

    setStatus('generating');
    setErrorMessage('');
    
    try {
      // Look for the injected API_KEY first (paid model key)
      // Accessing via process.env should work in this environment
      let apiKey = (process.env as any).API_KEY;
      
      // If API_KEY is not found, we check GEMINI_API_KEY as a secondary option
      if (!apiKey) {
        apiKey = (process.env as any).GEMINI_API_KEY;
      }
      
      if (!apiKey) {
        throw new Error('No Gemini API key found. Please ensure you have selected an API key from the platform menu.');
      }

      console.log('Initiating video generation. Key lookup:', apiKey ? 'Found' : 'Not Found');
      
      const ai = new GoogleGenAI({ apiKey });

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-lite-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setOperationId(operation.name || '');

      // Polling
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink && apiKey) {
        // According to skill, we need to fetch with the key
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': apiKey,
          },
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setStatus('completed');
      } else {
        throw new Error('Video generation completed but no download link was found.');
      }
    } catch (err: any) {
      console.error('Video generation error:', err);
      setStatus('error');
      
      let msg = err.message || 'An unexpected error occurred during video generation.';
      
      if (msg.includes('403') || msg.toLowerCase().includes('permission')) {
        msg = 'Permission denied (403). This usually means your selected API key is from a project without billing enabled, or Veo is not enabled for your project. Please use a key from a paid Google Cloud project with billing setup.';
      } else if (msg.includes('Requested entity was not found')) {
        msg = 'API key session might be invalid. Please try selecting your key again.';
        await (window as any).aistudio?.openSelectKey();
      }
      
      setErrorMessage(msg);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-brand-dark/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-brand-bg rounded-full transition-colors text-primary z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-primary">
              <Video size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-primary leading-none">AI Video Promo</h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Powered by Veo 3.1 Lite</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {status === 'idle' || status === 'error' ? (
              <motion.div 
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary uppercase tracking-wider">Video Prompt</label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full h-32 p-4 bg-brand-bg rounded-2xl border-none focus:ring-2 focus:ring-accent font-medium text-primary resize-none"
                    placeholder="Describe the promotional video..."
                  />
                  <p className="text-[10px] font-medium text-gray-500">
                    * This feature requires a paid Gemini API key. You will be prompted to select one.
                  </p>
                </div>

                {status === 'error' && (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                      <AlertCircle size={20} className="flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                    <button 
                      onClick={async () => {
                        await (window as any).aistudio?.openSelectKey();
                        setStatus('idle');
                      }}
                      className="w-full py-3 bg-brand-bg text-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-bg/80 transition-all border border-primary/10"
                    >
                      Change API Key
                    </button>
                  </div>
                )}

                <button 
                  onClick={generateVideo}
                  disabled={!prompt.trim()}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-50 disabled:pointer-events-none"
                >
                  <Sparkles size={20} className="text-accent" />
                  Generate Promo Clip
                </button>
              </motion.div>
            ) : status === 'generating' || status === 'checking-key' ? (
              <motion.div 
                key="generating"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="relative mb-8">
                  <div className="w-24 h-24 border-4 border-brand-bg rounded-full" />
                  <Loader2 size={48} className="absolute inset-0 m-auto text-accent animate-spin" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {status === 'checking-key' ? 'Verifying API Key...' : 'Generating Your Video...'}
                </h3>
                <p className="text-gray-500 max-w-sm text-sm font-medium">
                  {status === 'checking-key' 
                    ? 'Preparing a secure session for high-quality video generation.' 
                    : 'This can take 1-3 minutes. We are distilling agricultural imagery into a cinematic clip.'}
                </p>
                
                <div className="mt-8 grid grid-cols-2 gap-2 w-full max-w-xs">
                  <div className="h-1.5 bg-brand-bg rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 60, ease: "linear" }}
                    />
                  </div>
                  <div className="h-1.5 bg-brand-bg rounded-full overflow-hidden opacity-50">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 120, ease: "linear" }}
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="completed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {videoUrl && (
                  <div className="rounded-2xl overflow-hidden shadow-lg aspect-video bg-black flex items-center justify-center relative group">
                    <video 
                      src={videoUrl} 
                      controls 
                      autoPlay 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex gap-4">
                  <a 
                    href={videoUrl || '#'} 
                    download="Gace_Promo_Clip.mp4"
                    className="flex-1 py-4 bg-accent text-primary rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
                  >
                    <Download size={20} />
                    Download Video
                  </a>
                  <button 
                    onClick={() => {
                      setStatus('idle');
                      setVideoUrl(null);
                    }}
                    className="px-6 py-4 bg-brand-bg text-primary rounded-2xl font-bold hover:bg-brand-bg/80 transition-all border border-primary/10"
                  >
                    Create Another
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
