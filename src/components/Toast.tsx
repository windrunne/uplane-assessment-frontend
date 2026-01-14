import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckIcon,
  XMarkIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
  onClose: () => void;
}

export function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const colors = {
    success: 'from-mint-500/20 to-mint-500/5 border-mint-500/30 text-mint-400',
    error: 'from-coral-500/20 to-coral-500/5 border-coral-500/30 text-coral-400',
    info: 'from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-400',
  };

  const icons = {
    success: <CheckIcon className="w-5 h-5" />,
    error: <XMarkIcon className="w-5 h-5" />,
    info: <InformationCircleIcon className="w-5 h-5" />,
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-6 left-1/2 z-50"
        >
          <div
            className={`
              flex items-center gap-3 px-5 py-3.5 rounded-2xl
              backdrop-blur-xl bg-gradient-to-r border
              ${colors[type]}
            `}
          >
            {icons[type]}
            <span className="text-sm font-medium text-white">{message}</span>
            <button
              onClick={onClose}
              className="ml-2 p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <XMarkIcon className="w-4 h-4 text-white/50" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
