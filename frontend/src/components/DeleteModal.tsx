import { useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { X, AlertTriangle, Loader2 } from 'lucide-react';

export const DeleteModal = () => {
  const { showDeleteModal, closeDeleteModal, confirmDelete, deletingItem } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  
  const handleConfirm = async () => {
    setIsLoading(true);
    await confirmDelete();
    setIsLoading(false);
  };
  
  if (!showDeleteModal || !deletingItem) return null;
  
  return (
    <div className="modal-overlay" onClick={closeDeleteModal}>
      <div className="modal-content max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Confirm Delete</h2>
          </div>
          <button
            onClick={closeDeleteModal}
            className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <p className="text-muted-foreground mb-6">
          Are you sure you want to delete this {deletingItem.type === 'diary' ? 'diary entry' : 'task'}? This action cannot be undone.
        </p>
        
        <div className="flex gap-3">
          <button onClick={closeDeleteModal} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-destructive-foreground bg-destructive hover:bg-destructive/90 transition-all"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};
