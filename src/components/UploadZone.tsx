import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import {
  PhotoIcon,
  ArrowPathIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { PendingImage } from '../types';
import { formatFileSize } from '../utils';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  pendingImage: PendingImage | null;
  onRemovePending: () => void;
  onTransform: () => void;
  isTransforming: boolean;
}

export function UploadZone({
  onFileSelect,
  pendingImage,
  onRemovePending,
  onTransform,
  isTransforming,
}: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxFiles: 1,
    disabled: isTransforming || !!pendingImage,
  });

  // Show preview if there's a pending image
  if (pendingImage) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Image Preview */}
          <div className="flex-1">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden checkered-bg">
                <img
                  src={pendingImage.previewUrl}
                  alt={pendingImage.originalName}
                  className="w-full h-full object-contain"
                />
              </div>
              {!isTransforming && (
                <button
                  onClick={onRemovePending}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-midnight-900/80 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-coral-500/20 hover:border-coral-500/30 transition-all"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-white font-medium truncate max-w-xs">
                  {pendingImage.originalName}
                </p>
                <p className="text-white/60 text-sm mt-1">
                  {formatFileSize(pendingImage.file.size)}
                </p>
              </div>
            </div>
          </div>

          {/* Transform Action */}
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-display font-semibold text-white mb-3">
                Ready to Transform
              </h3>
              <p className="text-white/70 leading-relaxed">
                Click the button below to remove the background and flip your image horizontally.
              </p>
            </div>

            <button
              onClick={onTransform}
              disabled={isTransforming}
              className={`
                flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg
                transition-all duration-300 transform
                ${isTransforming
                  ? 'bg-coral-500/50 text-white/70 cursor-not-allowed'
                  : 'bg-gradient-to-r from-coral-500 to-purple-500 text-white hover:scale-105 hover:shadow-xl hover:shadow-coral-500/25'
                }
              `}
            >
              {isTransforming ? (
                <>
                  <ArrowPathIcon className="w-6 h-6 animate-spin" />
                  <span>Transforming...</span>
                </>
              ) : (
                <>
                  <ArrowPathIcon className="w-6 h-6" />
                  <span>Transform Image</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-4 mt-6 text-sm text-white/50">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-mint-400" />
                Background Removal
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-coral-400" />
                Horizontal Flip
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div
        {...getRootProps()}
        className={`
          relative overflow-hidden rounded-3xl p-12 cursor-pointer
          transition-all duration-500 ease-out
          ${isDragActive 
            ? 'glass border-2 border-coral-400/50 glow-coral scale-[1.02]' 
            : 'glass glass-hover border-2 border-dashed border-white/20'
          }
        `}
      >
        <input {...getInputProps()} />
        
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-coral-500/10 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-mint-500/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <motion.div
            animate={isDragActive ? { scale: 1.1, y: -10 } : { scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br from-coral-400/20 to-purple-400/20 flex items-center justify-center"
          >
            <PhotoIcon className="w-10 h-10 text-coral-400" />
          </motion.div>
          <h3 className="text-2xl font-display font-semibold text-white mb-3">
            {isDragActive ? 'Drop it here!' : 'Drop your image here'}
          </h3>
          <p className="text-white/70 mb-4">
            or click to browse your files
          </p>
          <div className="flex items-center gap-3 text-xs text-white/50">
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              JPG
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              PNG
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              WebP
            </span>
            <span className="text-white/30">•</span>
            <span>Max 12MB</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
