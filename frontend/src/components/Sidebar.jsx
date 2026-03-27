import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Sidebar = ({ isOpen = true }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState({
    projects: true,
    team: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isActive = (path) => location.pathname.startsWith(path);

  const menuItems = [
    {
      label: 'Dashboard',
      icon: 'chart',
      path: '/dashboard',
      badge: null,
    },
    {
      label: 'My Projects',
      icon: 'folder',
      path: '/projects',
      badge: '3',
    },
    {
      label: 'Tasks',
      icon: 'check',
      path: '/tasks',
      badge: '12',
    },
    {
      label: 'Teams',
      icon: 'users',
      path: '/teams',
      badge: null,
    },
  ];

  const recentProjects = [
    { id: 1, name: 'Website Redesign', color: 'from-primary-500' },
    { id: 2, name: 'Mobile App', color: 'from-secondary-500' },
    { id: 3, name: 'API Integration', color: 'from-blue-500' },
  ];

  const renderIcon = (iconName) => {
    const iconMap = {
      chart: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      folder: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>,
      check: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      users: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 8.646 4 4 0 010-8.646M3 20.394c0-1.546.565-2.958 1.495-4.038A6 6 0 0112 16a6 6 0 017.505 4.356" /></svg>,
    };
    return iconMap[iconName];
  };

  if (!isOpen) {
    return null;
  }

  return (
    <aside className="w-64 bg-dark-surface border-r border-dark-border h-screen overflow-y-auto hidden md:flex flex-col">
      {/* Main Navigation */}
      <nav className="flex-1 p-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive(item.path)
                ? 'bg-primary-600 text-white'
                : 'text-dark-text hover:bg-dark-bg'
            }`}
          >
            <div className="flex items-center gap-3">
              {renderIcon(item.icon)}
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge && (
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                isActive(item.path)
                  ? 'bg-white/20'
                  : 'bg-primary-500/20 text-primary-400'
              }`}>
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Divider */}
      <div className="border-t border-dark-border mx-6" />

      {/* Recent Projects */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-dark-text-muted uppercase tracking-wider">
            Recent Projects
          </h3>
          <button
            onClick={() => navigate('/projects')}
            className="text-primary-400 hover:text-primary-300 transition-colors"
            aria-label="View all projects"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="space-y-2">
          {recentProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => navigate(`/project/${project.id}`)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-dark-bg transition-colors group"
            >
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.color} to-transparent`} />
              <span className="text-sm text-dark-text group-hover:text-white transition-colors text-left flex-1 truncate">
                {project.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-dark-border mx-6" />

      {/* Help & Support */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-lg p-4">
          <h4 className="text-sm font-bold text-dark-text mb-1">Need Help?</h4>
          <p className="text-xs text-dark-text-muted mb-3">
            Check our documentation or contact support
          </p>
          <button className="w-full text-xs bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition-colors font-medium">
            Get Help
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
