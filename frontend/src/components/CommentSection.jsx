import { useState } from 'react';
import Card from './common/Card';
import Input from './common/Input';
import Button from './common/Button';

export const CommentSection = ({ taskId, comments = [], onAddComment }) => {
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    await onAddComment?.(newComment);
    setNewComment('');
    setSubmitting(false);
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Card header="Comments">
      <div className="space-y-6">
        {/* Comments List */}
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {comments && comments.length > 0 ? (
            comments.map((comment, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                  {comment.author?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-semibold text-dark-text">
                      {comment.author || 'Unknown'}
                    </span>
                    <span className="text-xs text-dark-text-muted">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-dark-text-muted break-words">
                    {comment.text}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-dark-text-muted py-8">
              No comments yet. Be the first to comment!
            </p>
          )}
        </div>

        {/* Add Comment Form */}
        <div className="border-t border-dark-border pt-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="3"
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setNewComment('')}
              >
                Clear
              </Button>
              <Button
                variant="primary"
                size="sm"
                type="submit"
                loading={submitting}
                disabled={submitting || !newComment.trim()}
              >
                Comment
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Card>
  );
};

export default CommentSection;
