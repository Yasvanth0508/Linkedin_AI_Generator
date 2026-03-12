import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Share2 } from 'lucide-react';
import { useState } from 'react';

interface ResultCardProps {
  post: string;
}

export const ResultCard = ({ post }: ResultCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(post);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto w-full px-4 mt-12 mb-20"
    >
      <div className="glass p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
            title="Copy to clipboard"
          >
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
            <Share2 size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold">Generated Post</h3>
            <p className="text-xs text-white/40">{post.length} characters</p>
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
            {post}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
