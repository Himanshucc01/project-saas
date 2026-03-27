import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Toast from '../components/common/Toast';
import useToast from '../hooks/useToast';
import Spinner from '../components/common/Spinner';

export default function Project() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, removeToast, error: showError, success: showSuccess } = useToast();

  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchProjectData();
  }, [id, token]);

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setProject(data);
        setFormData({
          name: data.name || '',
          description: data.description || '',
          status: data.status || 'active',
        });
        setMembers(data.members || []);
      } else if (res.status === 404) {
        showError('Project not found');
        navigate('/dashboard');
      }
      setLoading(false);
    } catch (error) {
      showError('Failed to load project');
      console.error(error);
      setLoading(false);
    }
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        showSuccess('Project updated successfully');
        setIsModalOpen(false);
        await fetchProjectData();
      } else {
        showError('Failed to update project');
      }
    } catch (error) {
      showError('Error updating project');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-dark-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" className="text-primary-500" />
          <p className="text-dark-text-muted">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="h-screen bg-dark-bg flex items-center justify-center">
        <Card className="text-center py-12">
          <p className="text-dark-text-muted mb-4">Project not found</p>
          <Button variant="primary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </Card>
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
      <Navbar user={{}} notifications={[]} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={true} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-dark-text mb-2">
                    {project.name}
                  </h1>
                  <p className="text-dark-text-muted max-w-2xl">
                    {project.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => navigate(`/project/${id}/tasks`)}>
                    View Tasks
                  </Button>
                  <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                    Edit Project
                  </Button>
                </div>
              </div>

              {/* Status & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <div>
                    <p className="text-sm text-dark-text-muted mb-1">Status</p>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-success" />
                      <p className="font-semibold text-dark-text">
                        {project.status?.replace('_', ' ').charAt(0).toUpperCase() + project.status?.replace('_', ' ').slice(1) || 'Active'}
                      </p>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-dark-text-muted mb-1">Members</p>
                    <p className="text-2xl font-bold text-primary-400">{members.length}</p>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-dark-text-muted mb-1">Tasks</p>
                    <p className="text-2xl font-bold text-secondary-400">{project.taskCount || 0}</p>
                  </div>
                </Card>
                <Card>
                  <div>
                    <p className="text-sm text-dark-text-muted mb-1">Progress</p>
                    <p className="text-2xl font-bold text-warning">{project.progress || 0}%</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Team Members Section */}
            {members.length > 0 && (
              <Card header="Team Members" className="mb-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {members.map((member, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-dark-bg">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-bold text-sm">
                        {member.name?.charAt(0) || 'M'}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-dark-text">{member.name}</p>
                        <p className="text-xs text-dark-text-muted">{member.role || 'Member'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Quick Actions */}
            <Card header="Quick Actions">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => navigate(`/project/${id}/tasks`)}
                  className="p-4 rounded-lg bg-dark-bg hover:bg-dark-border transition-colors text-left group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <svg className="w-6 h-6 text-primary-400 group-hover:text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-dark-text mb-1">View Tasks</h3>
                  <p className="text-xs text-dark-text-muted">See and manage all project tasks</p>
                </button>

                <button
                  onClick={() => showSuccess('Feature coming soon!')}
                  className="p-4 rounded-lg bg-dark-bg hover:bg-dark-border transition-colors text-left group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <svg className="w-6 h-6 text-secondary-400 group-hover:text-secondary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-dark-text mb-1">Invite Members</h3>
                  <p className="text-xs text-dark-text-muted">Add team members to this project</p>
                </button>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="p-4 rounded-lg bg-dark-bg hover:bg-dark-border transition-colors text-left group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <svg className="w-6 h-6 text-warning group-hover:text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-dark-text mb-1">Project Settings</h3>
                  <p className="text-xs text-dark-text-muted">Configure project details</p>
                </button>
              </div>
            </Card>
          </div>
        </main>
      </div>

      {/* Edit Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Project"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleUpdateProject}
              loading={submitting}
              disabled={submitting}
            >
              Save Changes
            </Button>
          </>
        }
      >
        <form onSubmit={handleUpdateProject} className="space-y-4">
          <Input
            label="Project Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={formErrors.name}
          />
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="4"
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="active">Active</option>
              <option value="on_hold">On Hold</option>
              <option value="completed">Completed</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
