import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Toast from '../components/common/Toast';
import useToast from '../hooks/useToast';
import Spinner from '../components/common/Spinner';

export default function Dashboard() {
  const navigate = useNavigate();
  const { toasts, removeToast, success: showSuccess, error: showError } = useToast();

  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem('token');

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [token, navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [projectsRes, userRes] = await Promise.all([
        fetch('http://localhost:5000/api/projects', {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch('http://localhost:5000/api/auth/me', {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        setProjects(projectsData || []);
      }

      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);
      } else if (userRes.status === 401) {
        localStorage.removeItem('token');
        navigate('/');
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      showError('Failed to load dashboard');
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Project name is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          description: formData.description,
        }),
      });

      if (res.ok) {
        showSuccess('Project created successfully!');
        setFormData({ name: '', description: '' });
        setIsModalOpen(false);
        await fetchDashboardData();
      } else {
        const data = await res.json();
        showError(data.message || 'Failed to create project');
      }
    } catch (error) {
      showError('Error creating project');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (project) => {
    if (!window.confirm(`Are you sure you want to delete "${project.name}"?`)) return;

    try {
      const res = await fetch(`http://localhost:5000/api/projects/${project._id || project.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (res.ok) {
        showSuccess('Project deleted successfully');
        setProjects(projects.filter((p) => (p._id || p.id) !== (project._id || project.id)));
      } else {
        showError('Failed to delete project');
      }
    } catch (error) {
      showError('Error deleting project');
      console.error(error);
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="h-screen bg-dark-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" className="text-primary-500" />
          <p className="text-dark-text-muted">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-dark-bg">
      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Navbar */}
      <Navbar user={user} notifications={notifications} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={true} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-dark-text mb-2">
                Welcome back, {user?.name?.split(' ')[0]}!
              </h1>
              <p className="text-dark-text-muted">
                You have {projects.length} project{projects.length !== 1 ? 's' : ''} in progress
              </p>
            </div>

            {/* Quick Stats */}
            {projects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card className="bg-gradient-to-br from-primary-600/20 to-primary-600/10 border-primary-500/30">
                  <div className="text-center">
                    <p className="text-dark-text-muted text-sm mb-2">Total Projects</p>
                    <p className="text-3xl font-bold text-primary-400">{projects.length}</p>
                  </div>
                </Card>
                <Card className="bg-gradient-to-br from-success/20 to-success/10 border-success/30">
                  <div className="text-center">
                    <p className="text-dark-text-muted text-sm mb-2">Completed</p>
                    <p className="text-3xl font-bold text-success">{projects.filter((p) => p.status === 'completed').length}</p>
                  </div>
                </Card>
                <Card className="bg-gradient-to-br from-warning/20 to-warning/10 border-warning/30">
                  <div className="text-center">
                    <p className="text-dark-text-muted text-sm mb-2">In Progress</p>
                    <p className="text-3xl font-bold text-warning">{projects.filter((p) => p.status === 'active').length}</p>
                  </div>
                </Card>
                <Card className="bg-gradient-to-br from-secondary-600/20 to-secondary-600/10 border-secondary-500/30">
                  <div className="text-center">
                    <p className="text-dark-text-muted text-sm mb-2">Total Tasks</p>
                    <p className="text-3xl font-bold text-secondary-400">
                      {projects.reduce((sum, p) => sum + (p.taskCount || 0), 0)}
                    </p>
                  </div>
                </Card>
              </div>
            )}

            {/* Projects Section */}
            <div>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-dark-text">Projects</h2>
                <Button
                  variant="primary"
                  onClick={() => setIsModalOpen(true)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Project
                </Button>
              </div>

              {/* Search & Filter */}
              {projects.length > 0 && (
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Status</option>
                    <option value="active">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="on_hold">On Hold</option>
                  </select>
                </div>
              )}

              {/* Projects Grid */}
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project._id || project.id}
                      project={project}
                      onEdit={(p) => navigate(`/project/${p._id || p.id}`)}
                      onDelete={handleDeleteProject}
                      onOpenSettings={(p) => navigate(`/project/${p._id || p.id}/settings`)}
                    />
                  ))}
                </div>
              ) : projects.length === 0 ? (
                <Card className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-dark-text-muted mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-dark-text mb-2">No Projects Yet</h3>
                  <p className="text-dark-text-muted mb-4">Create your first project to get started</p>
                  <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                    Create Project
                  </Button>
                </Card>
              ) : (
                <Card className="text-center py-12">
                  <p className="text-dark-text-muted">No projects matching your filters</p>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateProject}
              loading={submitting}
              disabled={submitting}
            >
              Create Project
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            label="Project Name"
            type="text"
            placeholder="My Awesome Project"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={formErrors.name}
          />
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Description (Optional)</label>
            <textarea
              placeholder="Describe your project..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="4"
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}

