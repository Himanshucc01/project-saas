import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Project from './pages/Project';
import TaskBoard from './pages/TaskBoard';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
import NotificationCenter from './components/NotificationCenter';

function App() {
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);
  const token = localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard onNotificationsClick={() => setIsNotificationCenterOpen(true)} />} />
        <Route path="/project/:id" element={<Project />} />
        <Route path="/project/:id/tasks" element={<TaskBoard />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/team/:id" element={<TeamDetail />} />
      </Routes>

      {/* Global Notification Center */}
      <NotificationCenter
        token={token}
        isOpen={isNotificationCenterOpen}
        onClose={() => setIsNotificationCenterOpen(false)}
      />
    </BrowserRouter>
  );
}

export default App;
