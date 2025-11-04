import React from 'react';

const Checkbox = ({
  checked = false,
  onChange,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseClasses = 'w-4 h-4 accent-[rgb(29, 160, 255)] border border-gray-300 rounded focus:ring-2 focus:ring-offset-2 focus:ring-[rgb(29, 160, 255)] dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600';

  const classes = `${baseClasses} ${className}`;

  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className={classes}
      {...props}
    />
  );
};

export default Checkbox;
