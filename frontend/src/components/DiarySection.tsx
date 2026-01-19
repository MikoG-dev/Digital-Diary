import { useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { Search, Calendar, Plus, Edit3, Trash2, Grid, List } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export const DiarySection = () => {
  const { diaryEntries, openDiaryModal, openDeleteModal } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filter entries
  const filteredEntries = diaryEntries.filter((entry) => {
    const matchesSearch =
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDate = dateFilter ? entry.date === dateFilter : true;
    return matchesSearch && matchesDate;
  });
  
  return (
    <div className="page-enter space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Diary</h1>
          <p className="text-muted-foreground mt-1">Capture your thoughts and memories</p>
        </div>
        <button onClick={() => openDiaryModal()} className="btn-primary">
          <Plus className="w-4 h-4" />
          New Entry
        </button>
      </div>
      
      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-glass w-full pl-12"
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="input-glass pl-12 pr-4 min-w-[200px]"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : 'bg-secondary/50 text-muted-foreground hover:text-foreground'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-primary/10 text-primary' : 'bg-secondary/50 text-muted-foreground hover:text-foreground'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Entries */}
      {filteredEntries.length > 0 ? (
        <div className={viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-5' : 'space-y-4'}>
          {filteredEntries.map((entry, index) => (
            <div
              key={entry.id}
              className="diary-card p-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-foreground truncate">{entry.title}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Calendar className="w-4 h-4" />
                    {format(parseISO(entry.date), 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              
              <p className={`text-muted-foreground ${viewMode === 'grid' ? 'line-clamp-4' : 'line-clamp-2'}`}>
                {entry.content}
              </p>
              
              <div className="flex gap-2 mt-6 pt-4 border-t border-border/30">
                <button
                  onClick={() => openDiaryModal(entry)}
                  className="btn-ghost flex-1"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => openDeleteModal('diary', entry.id)}
                  className="btn-ghost flex-1 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-primary opacity-50" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No entries found</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery || dateFilter
              ? 'Try adjusting your search or filter criteria'
              : 'Start capturing your thoughts and memories'}
          </p>
          <button onClick={() => openDiaryModal()} className="btn-primary">
            <Plus className="w-4 h-4" />
            Create Entry
          </button>
        </div>
      )}
    </div>
  );
};
