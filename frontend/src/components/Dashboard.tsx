import { useAppStore } from '@/store/appStore';
import { BookOpen, CheckSquare, AlertCircle, CheckCircle, Clock, Plus, TrendingUp } from 'lucide-react';
import { format, isAfter, isBefore, isToday, parseISO } from 'date-fns';

export const Dashboard = () => {
  const { diaryEntries, tasks, setCurrentPage, openDiaryModal, openTaskModal } = useAppStore();
  
  // Calculate stats
  const totalEntries = diaryEntries.length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;
  const overdueTasks = tasks.filter(t => !t.completed && isBefore(parseISO(t.dueDate), new Date()) && !isToday(parseISO(t.dueDate))).length;
  
  // Get recent entries
  const recentEntries = diaryEntries.slice(0, 3);
  
  // Get upcoming tasks
  const upcomingTasks = tasks
    .filter(t => !t.completed && (isAfter(parseISO(t.dueDate), new Date()) || isToday(parseISO(t.dueDate))))
    .sort((a, b) => parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime())
    .slice(0, 3);
  
  const stats = [
    {
      label: 'Total Entries',
      value: totalEntries,
      icon: <BookOpen className="w-6 h-6" />,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Pending Tasks',
      value: pendingTasks,
      icon: <Clock className="w-6 h-6" />,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      label: 'Overdue Tasks',
      value: overdueTasks,
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
    },
    {
      label: 'Completed',
      value: completedTasks,
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];
  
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
  
  return (
    <div className="page-enter space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your overview.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => openDiaryModal()} className="btn-secondary">
            <Plus className="w-4 h-4" />
            New Entry
          </button>
          <button onClick={() => openTaskModal()} className="btn-primary">
            <Plus className="w-4 h-4" />
            New Task
          </button>
        </div>
      </div>
      
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="stat-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center mb-4`}>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
      
      {/* Recent activity & upcoming tasks */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent diary entries */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Recent Entries</h2>
            </div>
            <button
              onClick={() => setCurrentPage('diary')}
              className="text-sm text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-1"
            >
              View all
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
          
          {recentEntries.length > 0 ? (
            <div className="space-y-4">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                  onClick={() => setCurrentPage('diary')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate">{entry.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {entry.content}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {format(parseISO(entry.date), 'MMM d')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No diary entries yet</p>
              <button onClick={() => openDiaryModal()} className="text-primary mt-2 text-sm hover:underline">
                Write your first entry
              </button>
            </div>
          )}
        </div>
        
        {/* Upcoming tasks */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-warning" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Upcoming Tasks</h2>
            </div>
            <button
              onClick={() => setCurrentPage('tasks')}
              className="text-sm text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-1"
            >
              View all
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
          
          {upcomingTasks.length > 0 ? (
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                  onClick={() => setCurrentPage('tasks')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground truncate">{task.title}</h3>
                        <span className={getPriorityBadge(task.priority)}>
                          {getPriorityLabel(task.priority)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {task.description}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {isToday(parseISO(task.dueDate)) ? 'Today' : format(parseISO(task.dueDate), 'MMM d')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <CheckSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No upcoming tasks</p>
              <button onClick={() => openTaskModal()} className="text-primary mt-2 text-sm hover:underline">
                Create a new task
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
