import React, { useEffect } from 'react'
import ProgressCard from '../components/molecules/ProgressCard'
import Card from '../components/atoms/Card'
import Button from '../components/atoms/Button'
import Table from '../components/atoms/Table'
import { Video, ShoppingCart, Trophy } from 'lucide-react'
import useNotificationHandlers from '../hooks/useNotificationHandlers'

function QuestPage() {
  const { handleSendTopic } = useNotificationHandlers()

  // Quest data
  const quests = [
    {
      id: 'videos_weekly',
      title: 'Progress 2 videos per week',
      current: 2,
      target: 2,
      unit: 'videos',
      icon: <Video size={20} />,
      color: 'blue'
    },
    {
      id: 'purchases_3months',
      title: 'Progress 100 tutorial video purchases over 3 months',
      current: 45,
      target: 100,
      unit: 'purchases',
      icon: <ShoppingCart size={20} />,
      color: 'green'
    },
    {
      id: 'quests_achieved',
      title: 'Progress quests achieved',
      current: 1,
      target: 2,
      unit: 'quests',
      icon: <Trophy size={20} />,
      color: 'yellow'
    }
  ]

  // Handle quest completion notification
  const handleQuestComplete = (questId, questTitle) => {
    const completedKey = `quest_completed_${questId}`
    const isAlreadyCompleted = localStorage.getItem(completedKey)

    if (!isAlreadyCompleted) {
      // Send notification to 'quests' topic
      handleSendTopic('quests', 'Quest Completed!', `Congratulations! You have completed the quest: ${questTitle}`)
      // Mark as completed
      localStorage.setItem(completedKey, 'true')
    }
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sidebar-text dark:text-dark-text">Quest</h1>
      </div>



      {/* Containers side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Container 1: Progress Cards */}
        <div className="grid grid-cols-1 gap-6">
          {quests.map((quest) => (
            <ProgressCard
              key={quest.id}
              title={quest.title}
              current={quest.current}
              target={quest.target}
              unit={quest.unit}
              icon={quest.icon}
              color={quest.color}
              onComplete={() => handleQuestComplete(quest.id, quest.title)}
            />
          ))}
        </div>

        {/* Container 2 */}
        <div className="space-y-6">
          {/* Total Credit Quest */}
          <Card>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-sidebar-text dark:text-dark-text mb-2">
                Total Quest Credits
              </h3>
              <p className="text-3xl font-bold text-primary">1,250</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Credits earned</p>
              {/* Action Buttons */}
              <div className="space-y-3">
                <Button variant="primary" className="w-full">
                  Ambil Point Kredit
                </Button>
                <Button variant="primary" styleType="outline" className="w-full">
                  Lihat Riwayat Quest
                </Button>
              </div>
            </div>
          </Card>

          {/* Credit Points Table */}
          <Card>
            <h3 className="text-lg font-semibold text-sidebar-text dark:text-dark-text mb-4">
              Credit Points List
            </h3>
            <Table
              data={[
                { id: 1, date: '2024-01-15', description: 'Upload 2 videos', points: 50 },
                { id: 2, date: '2024-01-20', description: 'Purchase tutorial video', points: 25 },
                { id: 3, date: '2024-01-25', description: 'Complete quest achievement', points: 100 },
                { id: 4, date: '2024-02-01', description: 'Upload 2 videos', points: 50 },
                { id: 5, date: '2024-02-05', description: 'Purchase tutorial video', points: 25 },
              ]}
              columns={[
                { key: 'date', label: 'Date' },
                { key: 'description', label: 'Description' },
                { key: 'points', label: 'Points' },
              ]}
              pagination={false}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}

export default QuestPage
