import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownTrayIcon,
  TrashIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { ImageRecord } from '../types';
import { api } from '../services/api';
import { formatDate, copyToClipboard } from '../utils';

interface ImageCardProps {
  image: ImageRecord;
  onDelete: () => void;
}

export function ImageCard({ image, onDelete }: ImageCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const imageUrl = api.getImageUrl(image.id);
  const shareableUrl = api.getShareableUrl(image.id);

  const handleCopy = async () => {
    const success = await copyToClipboard(shareableUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await api.deleteImage(image.id);
      onDelete();
    } catch (err) {
      console.error('Failed to delete:', err);
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className="group glass rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300"
    >
      {/* Image Preview */}
      <div className="relative aspect-square checkered-bg overflow-hidden">
        {image.status === 'completed' ? (
          <img
            src={imageUrl}
            alt={image.originalName}
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        ) : image.status === 'processing' ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <ArrowPathIcon className="w-12 h-12 text-coral-400 animate-spin" />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-coral-400">
            <ExclamationTriangleIcon className="w-12 h-12" />
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Action buttons */}
        <AnimatePresence>
          {image.status === 'completed' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <a
                href={imageUrl}
                download={`${image.id}.png`}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-colors"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download
              </a>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="p-2.5 rounded-xl bg-coral-500/20 backdrop-blur-sm border border-coral-500/30 text-coral-400 hover:bg-coral-500/30 transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-medium text-white truncate" title={image.originalName}>
              {image.originalName}
            </h3>
            <p className="text-xs text-white/50 mt-1">
              {formatDate(image.createdAt)}
            </p>
          </div>
          <span
            className={`flex-shrink-0 px-2 py-1 rounded-full text-xs font-medium ${
              image.status === 'completed'
                ? 'bg-mint-500/20 text-mint-400'
                : image.status === 'processing'
                ? 'bg-amber-500/20 text-amber-400'
                : 'bg-coral-500/20 text-coral-400'
            }`}
          >
            {image.status === 'completed' ? 'Ready' : image.status === 'processing' ? 'Processing' : 'Failed'}
          </span>
        </div>

        {/* URL copy section */}
        {image.status === 'completed' && (
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-2 p-3 rounded-xl bg-midnight-800/50 border border-white/5 hover:border-white/10 transition-colors group/copy"
          >
            <div className="flex-1 text-left truncate text-xs text-white/50 font-mono">
              {shareableUrl}
            </div>
            <div className={`flex-shrink-0 transition-colors ${copied ? 'text-mint-400' : 'text-white/40 group-hover/copy:text-white'}`}>
              {copied ? (
                <CheckIcon className="w-4 h-4" />
              ) : (
                <ClipboardDocumentIcon className="w-4 h-4" />
              )}
            </div>
          </button>
        )}

        {image.status === 'failed' && image.error && (
          <p className="text-xs text-coral-400 bg-coral-500/10 rounded-lg p-2">
            {image.error}
          </p>
        )}
      </div>

      {/* Delete confirmation modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-950/80 backdrop-blur-sm"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 max-w-sm w-full"
            >
              <h3 className="text-lg font-display font-semibold text-white mb-2">
                Delete Image?
              </h3>
              <p className="text-white/60 text-sm mb-6">
                This action cannot be undone. The image will be permanently removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-coral-500 text-white text-sm font-medium hover:bg-coral-600 transition-colors disabled:opacity-50"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
