import React from 'react';
import { Linkedin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { apiService } from '../services/api';

interface LinkedInConnectProps {
  isConnected: boolean;
}

export const LinkedInConnect = ({ isConnected }: LinkedInConnectProps) => {
  const handleConnect = () => {
    apiService.connectLinkedIn();
  };

  return (
    <div className="flex justify-center mb-12">
      {isConnected ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
        >
          <CheckCircle2 size={18} />
          <span className="font-medium">LinkedIn Connected</span>
        </motion.div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleConnect}
          className="btn-primary flex items-center gap-2"
        >
          <Linkedin size={20} />
          Connect LinkedIn
        </motion.button>
      )}
    </div>
  );
};
