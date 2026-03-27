import { useState } from 'react';
import Button from './common/Button';
import Input from './common/Input';
import Modal from './common/Modal';
import Toast from './common/Toast';
import useToast from '../hooks/useToast';

export default function TeamMembers({ team, token, onUpdated }) {
  const { toasts, removeToast, success: showSuccess, error: showError } = useToast();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  const [inviteErrors, setInviteErrors] = useState({});
  const [inviting, setInviting] = useState(false);

  const handleSendInvite = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!inviteEmail.trim()) errors.email = 'Email is required';
    else if (!inviteEmail.includes('@')) errors.email = 'Invalid email format';

    setInviteErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      setInviting(true);
      const res = await fetch(`http://localhost:5000/api/invites/team/${team._id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ email: inviteEmail, role: inviteRole }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to send invite');
      }

      showSuccess('Invite sent successfully');
      setIsInviteModalOpen(false);
      setInviteEmail('');
      setInviteRole('member');
      if (onUpdated) onUpdated();
    } catch (err) {
      showError(err.message);
    } finally {
      setInviting(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Remove this member from the team?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/teams/${team._id}/members/${memberId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to remove member');
      showSuccess('Member removed');
      if (onUpdated) onUpdated();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleChangeRole = async (memberId, newRole) => {
    try {
      const res = await fetch(`http://localhost:5000/api/teams/${team._id}/members/${memberId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (!res.ok) throw new Error('Failed to update role');
      showSuccess('Role updated');
      if (onUpdated) onUpdated();
    } catch (err) {
      showError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">Team Members</h3>
        <Button
          onClick={() => setIsInviteModalOpen(true)}
          className="bg-blue-600 text-white text-sm"
        >
          Invite Member
        </Button>
      </div>

      <div className="space-y-3">
        {team.members && team.members.length > 0 ? (
          team.members.map((member) => (
            <div
              key={member.user._id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {member.user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{member.user.name}</p>
                  <p className="text-sm text-gray-500">{member.user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={member.role}
                  onChange={(e) => handleChangeRole(member.user._id, e.target.value)}
                  disabled={member.role === 'owner'}
                  className="text-sm px-3 py-1 border border-gray-300 rounded disabled:bg-gray-100"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>

                {member.role !== 'owner' && (
                  <Button
                    onClick={() => handleRemoveMember(member.user._id)}
                    className="bg-red-600 text-white text-sm"
                  >
                    Remove
                  </Button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">No members yet</p>
        )}
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite Team Member"
      >
        <form onSubmit={handleSendInvite} className="space-y-4">
          <Input
            label="Email"
            type="email"
            name="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            error={inviteErrors.email}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button
              onClick={() => setIsInviteModalOpen(false)}
              className="bg-gray-200 text-gray-900"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={inviting}
              className="bg-blue-600 text-white"
            >
              {inviting ? 'Sending...' : 'Send Invite'}
            </Button>
          </div>
        </form>
      </Modal>

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
