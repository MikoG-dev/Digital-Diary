import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { X, Loader2, BookOpen } from 'lucide-react';

export const DiaryModal = () => {
  const { showDiaryModal, closeDiaryModal, editingEntry, saveEntry, updateEntry } = useAppStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    if (editingEntry) {
      setTitle(editingEntry.title);
      setContent(editingEntry.content);
      setDate(editingEntry.date);
    } else {
      setTitle('');
      setContent('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editingEntry, showDiaryModal]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (editingEntry) {
        await updateEntry(editingEntry.id, { title, content, date });
      } else {
        await saveEntry({ title, content, date });
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!showDiaryModal) return null;
  
  return (
    <div className="modal-overlay" onClick={closeDiaryModal}>
      <div className="modal-content max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {editingEntry ? 'Edit Entry' : 'New Entry'}
            </h2>
          </div>
          <button
            onClick={closeDiaryModal}
            className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="diaryTitle" className="text-sm font-medium text-muted-foreground">
              Title
            </label>
            <input
              id="diaryTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your entry a title..."
              className="input-glass w-full"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="diaryDate" className="text-sm font-medium text-muted-foreground">
              Date
            </label>
            <input
              id="diaryDate"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-glass w-full"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="diaryContent" className="text-sm font-medium text-muted-foreground">
              Content
            </label>
            <textarea
              id="diaryContent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your thoughts..."
              rows={8}
              className="input-glass w-full resize-none"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={closeDiaryModal} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1">
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : editingEntry ? (
                'Save Changes'
              ) : (
                'Create Entry'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
