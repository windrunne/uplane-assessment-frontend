import { useState, useEffect, useCallback } from 'react';
import { Header, UploadZone, ImageGallery, Toast, ToastType } from './components';
import { api } from './services/api';
import { ImageRecord, PendingImage } from './types';

function App() {
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);
  const [isTransforming, setIsTransforming] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType; visible: boolean }>({
    message: '',
    type: 'info',
    visible: false,
  });

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type, visible: true });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const fetchImages = useCallback(async () => {
    try {
      const response = await api.getImages();
      if (response.success && response.data) {
        setImages(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch images:', error);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const handleFileSelect = (file: File) => {
    // Create a preview URL for the file
    const previewUrl = URL.createObjectURL(file);
    const id = `pending-${Date.now()}`;
    
    setPendingImage({
      id,
      file,
      previewUrl,
      originalName: file.name,
    });
  };

  const handleRemovePending = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
    }
  };

  const handleTransform = async () => {
    if (!pendingImage) return;

    setIsTransforming(true);
    try {
      const response = await api.uploadAndTransform(pendingImage.file);
      if (response.success && response.data) {
        setImages((prev) => [response.data!, ...prev]);
        showToast('Image transformed successfully!', 'success');
        // Clean up pending image
        URL.revokeObjectURL(pendingImage.previewUrl);
        setPendingImage(null);
      } else {
        showToast(response.error || 'Failed to transform image', 'error');
      }
    } catch (error) {
      console.error('Transform failed:', error);
      showToast('Failed to transform image. Please try again.', 'error');
    } finally {
      setIsTransforming(false);
    }
  };

  const handleImageDeleted = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    showToast('Image deleted successfully', 'success');
  };

  return (
    <div className="min-h-screen bg-mesh-gradient">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-coral-500/5 rounded-full blur-[120px] animate-blob" />
        <div className="absolute top-3/4 right-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/2 w-[600px] h-[600px] bg-mint-500/5 rounded-full blur-[120px] animate-blob animation-delay-4000" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        <Header />
        <UploadZone
          onFileSelect={handleFileSelect}
          pendingImage={pendingImage}
          onRemovePending={handleRemovePending}
          onTransform={handleTransform}
          isTransforming={isTransforming}
        />
        <ImageGallery images={images} onImageDeleted={handleImageDeleted} />
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-white/50 text-sm">
        <p>Powered by remove.bg API • Built with React & TypeScript</p>
      </footer>

      {/* Toast notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={hideToast}
      />
    </div>
  );
}

export default App;
