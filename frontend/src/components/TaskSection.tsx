import { useAppStore } from '@/store/appStore';
import { Plus, Edit3, Trash2, Check, Clock, AlertTriangle } from 'lucide-react';
import { format, parseISO, isBefore, isToday } from 'date-fns';
import { TaskFilter } from '@/types';

export const TaskSection = () => {
  const { tasks, taskFilter, setTaskFilter, openTaskModal, openDeleteModal, toggleTaskComplete } = useAppStore();
  
  const filters: { key: TaskFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'overdue', label: 'Overdue' },
    { key: 'completed', label: 'Completed' },
  ];
  
  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const dueDate = parseISO(task.dueDate);
    const isOverdue = !task.completed && isBefore(dueDate, new Date()) && !isToday(dueDate);
    const isUpcoming = !task.completed && (isToday(dueDate) || !isBefore(dueDate, new Date()));
    
    switch (taskFilter) {
      case 'upcoming':
        return isUpcoming;
      case 'overdue':
        return isOverdue;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });
  
  const getPriorityBadge = (priority: number) => {
    if (priority <= 2) return 'badge-high';
    if (priority <= 3) return 'badge-medium';
    return 'badge-low';
  };
  
  const getPriorityLabel = (priority: number) => {
    if (priority === 1) return 'Critical';
    if (priority === 2) return 'High';
    if (priority === 3) return 'Medium';
    if (priority === 4) return 'Low';
    return 'Optional';
  };
  
  const isOverdue = (dueDate: string, completed: boolean) => {
    const date = parseISO(dueDate);
    return !completed && isBefore(date, new Date()) && !isToday(date);
  };
  
  return (
    <div className="page-enter space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground mt-1">Stay organized and productive</p>
        </div>
        <button onClick={() => openTaskModal()} className="btn-primary">
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>
      
      {/* Filter tabs */}
      <div className="glass-card p-2 inline-flex gap-1">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setTaskFilter(filter.key)}
            className={taskFilter === filter.key ? 'tab-active' : 'tab'}
          >
            {filter.label}
          </button>
        ))}
      </div>
      
      {/* Task list */}
      {filteredTasks.length > 0 ? (
        <div className="glass-card divide-y divide-border/30">
          {filteredTasks.map((task, index) => {
            const overdue = isOverdue(task.dueDate, task.completed);
            
            return (
              <div
                key={task.id}
                className={`task-item animate-fade-in ${task.completed ? 'task-completed' : ''}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Checkbox */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTaskComplete(task.id);
                  }}
                  className={`custom-checkbox flex-shrink-0 mt-1 ${task.completed ? 'checked' : ''}`}
                >
                  {task.completed && <Check className="w-3 h-3 text-primary-foreground" />}
                </button>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className={`font-medium text-foreground task-title ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {task.title}
                    </h3>
                    <span className={getPriorityBadge(task.priority)}>
                      {getPriorityLabel(task.priority)}
                    </span>
                    {task.completed && <span className="badge-completed">Completed</span>}
                    {overdue && (
                      <span className="badge-high flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Overdue
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{task.description}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span className={overdue ? 'text-destructive' : ''}>
                      {isToday(parseISO(task.dueDate))
                        ? 'Due today'
                        : format(parseISO(task.dueDate), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-1">
                  <button
                    onClick={() => openTaskModal(task)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => openDeleteModal('task', task.id)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-primary opacity-50" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No tasks found</h3>
          <p className="text-muted-foreground mb-6">
            {taskFilter !== 'all'
              ? `No ${taskFilter} tasks at the moment`
              : 'Start organizing your work and goals'}
          </p>
          <button onClick={() => openTaskModal()} className="btn-primary">
            <Plus className="w-4 h-4" />
            Create Task
          </button>
        </div>
      )}
    </div>
  );
};
