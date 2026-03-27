import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TeamMembers from '../components/TeamMembers';
import Toast from '../components/common/Toast';
import useToast from '../hooks/useToast';
import Spinner from '../components/common/Spinner';

export default function TeamDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, removeToast, success: showSuccess, error: showError } = useToast();

  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchTeam();
  }, [id, token, navigate]);

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/teams/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch team');
      const data = await res.json();
      setTeam(data);
    } catch (err) {
      showError(err.message);
      navigate('/teams');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  if (!team) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 flex items-center justify-center">
            <p className="text-gray-500">Team not found</p>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <button
                onClick={() => navigate('/teams')}
                className="text-blue-600 hover:text-blue-700 mb-4 text-sm"
              >
                ← Back to Teams
              </button>
              <h1 className="text-4xl font-bold text-gray-900">{team.name}</h1>
              <p className="text-gray-600 mt-2">{team.description || 'No description'}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <TeamMembers
                team={team}
                token={token}
                onUpdated={fetchTeam}
              />
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl font-bold text-blue-600">{team.members.length}</div>
                <div className="text-gray-600">Members</div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl font-bold text-green-600">{team.projects?.length || 0}</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-3xl font-bold text-purple-600">
                  {new Date(team.createdAt).toLocaleDateString()}
                </div>
                <div className="text-gray-600">Created</div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
