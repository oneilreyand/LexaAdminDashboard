import React, { Suspense, lazy } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

const Dashboard = lazy(() => import('../pages/Dashboard'))
const Components = lazy(() => import('../pages/Components'))
const Calendar = lazy(() => import('../pages/Calendar'))
const Kanban = lazy(() => import('../pages/Kanban'))
const Settings = lazy(() => import('../pages/Settings'))
const CourseDetail = lazy(() => import('../pages/CourseDetail'))
const ListVideoPage = lazy(() => import('../pages/ListVideoPage'))
const BuddyListPage = lazy(() => import('../pages/BuddyListPage'))
const QuestPage = lazy(() => import('../pages/QuestPage'))
const NotificationPage = lazy(() => import('../pages/NotificationPage'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))
const NotFound = lazy(() => import('../pages/ErrorPage'))

import MainTemplate from '../components/templates/MainTemplate'
import ProtectedRoute from './ProtectedRoute'
import Spinner from '../components/atoms/Spinner'
// import { GlobalToast } from 'components';

function AppRouter() {
  return (
    <Router>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <Spinner size="large" />
        </div>
      }>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute />}>
            <Route path="/" element={<MainTemplate />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/components" element={<Components />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/kanban" element={<Kanban />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notifications" element={<NotificationPage />} />
                <Route path="/course-detail/:id" element={<CourseDetail />} />
                <Route path="/list-video" element={<ListVideoPage />} />
                <Route path="/buddy" element={<BuddyListPage />} />
                <Route path="/quest" element={<QuestPage />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default AppRouter
