import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { X, Loader2, CheckSquare } from 'lucide-react';

export const TaskModal = () => {
  const { showTaskModal, closeTaskModal, editingTask, saveTask, updateTask } = useAppStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [isLoading, setIsLoading] = useState(false);
  
  const priorities: { value: 1 | 2 | 3 | 4 | 5; label: string; color: string }[] = [
    { value: 1, label: 'Critical', color: 'bg-destructive text-destructive-foreground' },
    { value: 2, label: 'High', color: 'bg-destructive/80 text-destructive-foreground' },
    { value: 3, label: 'Medium', color: 'bg-warning text-warning-foreground' },
    { value: 4, label: 'Low', color: 'bg-success/80 text-success-foreground' },
    { value: 5, label: 'Optional', color: 'bg-success text-success-foreground' },
  ];
  
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDueDate(editingTask.dueDate);
      setPriority(editingTask.priority);
    } else {
      setTitle('');
      setDescription('');
      setDueDate(new Date().toISOString().split('T')[0]);
      setPriority(3);
    }
  }, [editingTask, showTaskModal]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (editingTask) {
        await updateTask(editingTask.id, { title, description, dueDate, priority });
      } else {
        await saveTask({ title, description, dueDate, priority, completed: false });
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!showTaskModal) return null;
  
  return (
    <div className="modal-overlay" onClick={closeTaskModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {editingTask ? 'Edit Task' : 'New Task'}
            </h2>
          </div>
          <button
            onClick={closeTaskModal}
            className="p-2 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="taskTitle" className="text-sm font-medium text-muted-foreground">
              Title
            </label>
            <input
              id="taskTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="input-glass w-full"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="taskDescription" className="text-sm font-medium text-muted-foreground">
              Description
            </label>
            <textarea
              id="taskDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details..."
              rows={3}
              className="input-glass w-full resize-none"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="taskDueDate" className="text-sm font-medium text-muted-foreground">
              Due Date
            </label>
            <input
              id="taskDueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="input-glass w-full"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Priority</label>
            <div className="grid grid-cols-5 gap-2">
              {priorities.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`p-3 rounded-xl text-xs font-medium transition-all ${
                    priority === p.value
                      ? p.color
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={closeTaskModal} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1">
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : editingTask ? (
                'Save Changes'
              ) : (
                'Create Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
