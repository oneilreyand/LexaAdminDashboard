import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import IconButton from '../atoms/IconButton';
import Badge from '../atoms/Badge';
import NotificationDropdown from '../organisms/NotificationDropdown';

const NotificationButton = ({
  icon,
  variant = 'ghost',
  size = 'medium',
  className = '',
  ...props
}) => {
  const { unreadCount } = useSelector(state => state.notifications);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleCloseDropdown = () => {
    setIsDropdownOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <IconButton
        icon={icon}
        variant={variant}
        size={size}
        onClick={handleClick}
        {...props}
      />
      {unreadCount > 0 && (
        <Badge
          count={unreadCount}
          variant="danger"
          size="small"
          className="absolute -top-1 -right-1"
        />
      )}
      <NotificationDropdown
        isOpen={isDropdownOpen}
        onClose={handleCloseDropdown}
      />
    </div>
  );
};

export default NotificationButton;
