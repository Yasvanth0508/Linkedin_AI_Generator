import React, { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { LinkedInConnect } from '../components/LinkedInConnect';
import { TopicInput } from '../components/TopicInput';
import { ResultCard } from '../components/ResultCard';
import { ThreeBackground } from '../components/ThreeBackground';
import { Loader } from '../components/Loader';
import { apiService } from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

export const Home = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    // Check backend status
    apiService.checkBackend()
      .then(() => setBackendStatus('online'))
      .catch(() => {
        setBackendStatus('offline');
        toast.error('Backend server is not running.', { id: 'backend-error' });
      });

    // Check for LinkedIn callback
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('message') === 'LinkedIn Connected') {
      setIsConnected(true);
      toast.success('LinkedIn account connected successfully');
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleGenerate = async (topic: string) => {
    if (!isConnected) {
      toast.error('Please connect your LinkedIn account first.');
      return;
    }

    setIsLoading(true);
    setGeneratedPost(null);

    try {
      const result = await apiService.generatePost(topic);
      setGeneratedPost(result.post);
      toast.success('Your LinkedIn post has been successfully published!');
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong while generating the post.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <ThreeBackground />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      />
      
      <main className="container mx-auto max-w-6xl">
        <Hero />
        
        <LinkedInConnect isConnected={isConnected} />
        
        <TopicInput 
          onGenerate={handleGenerate} 
          isLoading={isLoading} 
          isConnected={isConnected} 
        />

        {isLoading && <Loader />}
        
        {generatedPost && <ResultCard post={generatedPost} />}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 text-center text-white/20 text-xs pointer-events-none">
        <p>© 2026 AI LinkedIn Post Generator • Built with Intelligence</p>
      </footer>
    </div>
  );
};
