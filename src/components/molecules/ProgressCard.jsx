import React from 'react'
import Card from '../atoms/Card'
import Progress from '../atoms/Progress'

const ProgressCard = ({ title, current, target, unit, icon, color = 'blue', onComplete }) => {
  const percentage = Math.min(100, (current / target) * 100)

  // Trigger onComplete callback when quest is completed
  React.useEffect(() => {
    if (percentage >= 100 && onComplete) {
      onComplete()
    }
  }, [percentage, onComplete])

  const getIconBg = () => {
    switch (color) {
      case 'blue':
        return 'bg-blue-500/30'
      case 'green':
        return 'bg-green-500/30'
      case 'purple':
        return 'bg-purple-500/30'
      case 'yellow':
        return 'bg-yellow-500/30'
      default:
        return 'bg-blue-500/30'
    }
  }

  const getIconColor = () => {
    switch (color) {
      case 'blue':
        return 'text-blue-500'
      case 'green':
        return 'text-green-500'
      case 'purple':
        return 'text-purple-500'
      case 'yellow':
        return 'text-yellow-500'
      default:
        return 'text-blue-500'
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 ${getIconBg()} rounded-lg`}>
          <span className={getIconColor()}>
            {icon}
          </span>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-lg font-semibold text-sidebar-text dark:text-dark-text">
            {current}/{target} {unit}
          </p>
        </div>
      </div>
      <Progress value={percentage} />
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        {percentage.toFixed(0)}% completed
      </p>
    </Card>
  )
}

export default ProgressCard
