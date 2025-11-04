import {useState, useEffect, Suspense} from 'react'
import { useSelector } from 'react-redux';
import Sidebar from "../organisms/Sidebar";
import Header from "../organisms/Header";
import Snackbar from "../organisms/Snackbar";
import { Outlet } from "react-router-dom";
import ErrorBoundary from "../../pages/ErrorBoundary";
import Spinner from "../atoms/Spinner";

export default function MainTemplate() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isDarkMode = useSelector(state => state.theme.isDarkMode);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={`flex h-screen ${isDarkMode ? 'dark bg-dark-bg' : 'bg-gray-100'}`}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Floating Header */}
        <div className="sticky top-0 z-20 bg-white dark:bg-dark-bg shadow-md mx-6 my-4 rounded-xl">
          <Header toggleSidebar={toggleSidebar}/>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto px-6 pb-6">
          <ErrorBoundary>
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <Spinner size="large" />
              </div>
            }>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      {/* Global Snackbar */}
      <Snackbar />
    </div>
  );
}
