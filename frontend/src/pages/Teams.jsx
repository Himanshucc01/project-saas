import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Toast from '../components/common/Toast';
import useToast from '../hooks/useToast';
import Spinner from '../components/common/Spinner';

export default function Teams() {
  const navigate = useNavigate();
  const { toasts, removeToast, success: showSuccess, error: showError } = useToast();

  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isTeamDetailsOpen, setIsTeamDetailsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchTeams();
  }, [token, navigate]);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/teams', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch teams');
      const data = await res.json();
      setTeams(data);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.name.trim()) errors.name = 'Team name is required';

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      setSubmitting(true);
      const res = await fetch('http://localhost:5000/api/teams', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to create team');
      const newTeam = await res.json();
      setTeams([newTeam, ...teams]);
      showSuccess('Team created successfully');
      setIsCreateModalOpen(false);
      setFormData({ name: '', description: '' });
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTeam = async (teamId) => {
    if (!window.confirm('Are you sure you want to delete this team?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/teams/${teamId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to delete team');
      setTeams(teams.filter((t) => t._id !== teamId));
      showSuccess('Team deleted successfully');
      setIsTeamDetailsOpen(false);
      setSelectedTeam(null);
    } catch (err) {
      showError(err.message);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900">Teams</h1>
              <Button
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-blue-600 text-white"
              >
                Create Team
              </Button>
            </div>

            {teams.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-gray-600 mb-4">No teams yet. Create one to get started!</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                  <Card
                    key={team._id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => {
                      setSelectedTeam(team);
                      setIsTeamDetailsOpen(true);
                    }}
                  >
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{team.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{team.description || 'No description'}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{team.members.length} members</span>
                        <span>{team.projects?.length || 0} projects</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Create Team Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Team"
      >
        <form onSubmit={handleCreateTeam} className="space-y-4">
          <Input
            label="Team Name"
            name="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={formErrors.name}
            required
          />
          <Input
            label="Description"
            name="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            type="textarea"
          />
          <div className="flex gap-3 justify-end pt-4">
            <Button
              onClick={() => setIsCreateModalOpen(false)}
              className="bg-gray-200 text-gray-900"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white"
            >
              {submitting ? 'Creating...' : 'Create Team'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Team Details Modal */}
      {selectedTeam && (
        <Modal
          isOpen={isTeamDetailsOpen}
          onClose={() => setIsTeamDetailsOpen(false)}
          title={selectedTeam.name}
        >
          <div className="space-y-6">
            <div>
              <p className="text-gray-600">{selectedTeam.description || 'No description'}</p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Members ({selectedTeam.members.length})</h4>
              <div className="space-y-2">
                {selectedTeam.members.map((member) => (
                  <div key={member.user._id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-gray-900">{member.user.name}</p>
                      <p className="text-sm text-gray-500">{member.user.email}</p>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 uppercase bg-gray-200 px-3 py-1 rounded">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button
                onClick={() => {
                  setIsTeamDetailsOpen(false);
                  navigate(`/team/${selectedTeam._id}`);
                }}
                className="bg-blue-600 text-white"
              >
                Manage Team
              </Button>
              <Button
                onClick={() => handleDeleteTeam(selectedTeam._id)}
                className="bg-red-600 text-white"
              >
                Delete Team
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Toast Notifications */}
      <Toast
        toasts={toasts}
        onRemove={removeToast}
      />
    </div>
  );
}
