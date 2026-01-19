import { useAppStore } from '@/store/appStore';
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  LogOut,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Page } from '@/types';

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className = '' }: SidebarProps) => {
  const { currentPage, setCurrentPage, logout, user } = useAppStore();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const navItems: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { page: 'diary', label: 'My Diary', icon: <BookOpen className="w-5 h-5" /> },
    { page: 'tasks', label: 'Tasks', icon: <CheckSquare className="w-5 h-5" /> },
  ];
  
  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMobileOpen(false);
  };
  
  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold text-gradient">ማስታወሻ</span>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.page}
            onClick={() => handleNavClick(item.page)}
            className={currentPage === item.page ? 'nav-link-active w-full' : 'nav-link w-full'}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
      
      {/* User section */}
      <div className="p-4 border-t border-border/30">
        <div className="flex items-center gap-3 px-4 py-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">{user?.fullName || 'User'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={logout} className="nav-link w-full text-destructive hover:bg-destructive/10">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </>
  );
  
  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-xl bg-card/80 backdrop-blur-lg border border-border/30"
      >
        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
      
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Mobile sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 sidebar-glass transform transition-transform duration-300 lg:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <SidebarContent />
        </div>
      </aside>
      
      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex w-72 sidebar-glass flex-col ${className}`}>
        <SidebarContent />
      </aside>
    </>
  );
};
