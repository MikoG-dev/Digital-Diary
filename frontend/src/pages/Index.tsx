import { useAppStore } from '@/store/appStore';
import { AuthPage } from '@/components/AuthPage';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { DiarySection } from '@/components/DiarySection';
import { TaskSection } from '@/components/TaskSection';
import { DiaryModal } from '@/components/DiaryModal';
import { TaskModal } from '@/components/TaskModal';
import { DeleteModal } from '@/components/DeleteModal';

const Index = () => {
  const { isAuthenticated, currentPage } = useAppStore();
  
  if (!isAuthenticated) {
    return <AuthPage />;
  }
  
  const renderPage = () => {
    switch (currentPage) {
      case 'diary':
        return <DiarySection />;
      case 'tasks':
        return <TaskSection />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-20 lg:pt-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
      
      {/* Modals */}
      <DiaryModal />
      <TaskModal />
      <DeleteModal />
    </div>
  );
};

export default Index;
