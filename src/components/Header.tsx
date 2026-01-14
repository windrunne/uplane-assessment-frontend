import { motion } from 'framer-motion';
import { PhotoIcon } from '@heroicons/react/24/outline';

export function Header() {
  return (
    <header className="relative mb-16">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-coral-500/5 rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-coral-400 to-purple-500 flex items-center justify-center shadow-lg shadow-coral-500/25">
            <PhotoIcon className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-display font-bold text-white">Uplane</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6"
        >
          <span className="text-white">Image </span>
          <span className="text-gradient">Transform</span>
          <span className="text-white"> Studio</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
        >
          Upload your image and watch the magic happen. We'll remove the background and flip it horizontally in seconds.
        </motion.p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
            <div className="w-2 h-2 rounded-full bg-mint-400 animate-pulse" />
            <span className="text-sm text-white/80">Background Removal</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
            <div className="w-2 h-2 rounded-full bg-coral-400 animate-pulse" />
            <span className="text-sm text-white/80">Horizontal Flip</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-sm text-white/80">Instant URL</span>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
