import React, { useState, useEffect, useRef } from "react";
import { Bell, Sun, Moon, Menu, Settings, LogOut, ChevronDown, ChevronUp } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleDarkMode } from "../../store/action/theme";
import { logout } from "../../store/action/authActions";
import SearchInput from "../molecules/SearchInput";
import IconButton from "../atoms/IconButton";
import Avatar from "../atoms/Avatar";
import NotificationButton from "../molecules/NotificationButton";

const Header = ({toggleSidebar}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isDarkMode = useSelector(state => state.theme.isDarkMode);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleToggleDarkMode = () => {
    dispatch(toggleDarkMode());
  };



  const handleSettings = () => {
    navigate('/settings');
    setIsDropdownOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-dark-bg shadow-sm border-b border-slate/20 dark:border-gray-700 flex items-center justify-between px-4 py-2">
        <IconButton
          icon={<Menu className="h-6 w-6 text-slate dark:text-gray-300" />}
          variant="ghost"
          size="medium"
          className="md:hidden"
          onClick={toggleSidebar}
        />

      {/* Search */}
      <div className="hidden md:flex items-center w-full max-w-md">
        <SearchInput placeholder="Search [CTRL + K]" />
      </div>

      {/* Right icons */}
      <div className="flex items-center space-x-4 ml-4">
        <IconButton
          icon={isDarkMode ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-slate dark:text-gray-400" />}
          variant="ghost"
          size="medium"
          onClick={handleToggleDarkMode}
        />
        <NotificationButton
          icon={<Bell className="h-5 w-5 text-slate dark:text-gray-400" />}
          variant="ghost"
          size="medium"
        />
        {/* Avatar with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Avatar
              src="https://i.pravatar.cc/40"
              alt="User"
              size="medium"
            />
            {isDropdownOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            )}
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-50">
              <button
                onClick={handleSettings}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
