import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

interface TopicInputProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
  isConnected: boolean;
}

export const TopicInput = ({ onGenerate, isLoading, isConnected }: TopicInputProps) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="max-w-2xl mx-auto w-full px-4"
    >
      <form onSubmit={handleSubmit} className="glass p-6 rounded-3xl">
        <div className="flex flex-col gap-4">
          <label className="text-sm font-medium text-white/40 uppercase tracking-wider">
            What's on your mind?
          </label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic for your LinkedIn post..."
            disabled={isLoading || !isConnected}
            className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-blue/50 transition-colors resize-none"
          />
          <button
            type="submit"
            disabled={isLoading || !isConnected || !topic.trim()}
            className="btn-primary flex items-center justify-center gap-2 w-full"
          >
            <Send size={18} />
            {isLoading ? 'Generating...' : 'Generate & Publish'}
          </button>
          {!isConnected && (
            <p className="text-xs text-center text-amber-400/80">
              Please connect your LinkedIn account first.
            </p>
          )}
        </div>
      </form>
    </motion.div>
  );
};
