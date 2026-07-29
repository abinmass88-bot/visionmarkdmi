import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import FormInput from '../components/common/FormInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { mockApiService } from '../services/api';
import { ThumbsUp, MessageSquare, Plus, Share2, Users, Send } from 'lucide-react';

const CommunityPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // New post modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');

  useEffect(() => {
    mockApiService.getCommunityPosts().then(res => {
      setPosts(res);
      setLoading(false);
    });
  }, []);

  const handleLike = (postId) => {
    setPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    );
    toast.success('Post upvoted!');
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const created = await mockApiService.createCommunityPost({
      author: user?.name || 'Alex Rivera',
      authorAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      authorRole: 'Gold Volunteer',
      content: newPostContent,
      tags: ['#Community', '#Volunteering']
    });

    setPosts(prev => [created, ...prev]);
    toast.success('Story published to community feed!');
    setNewPostContent('');
    setCreateModalOpen(false);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Community Social Feed 💬</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Connect with fellow change-makers, share impact stories, and discuss upcoming events.
            </p>
          </div>
          <Button variant="primary" icon={Plus} onClick={() => setCreateModalOpen(true)}>
            Share Your Story
          </Button>
        </div>

        {/* Posts feed */}
        <div className="space-y-6">
          {posts.map((p) => (
            <Card key={p.id} className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={p.authorAvatar} alt={p.author} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-slate-900 dark:text-white text-base">{p.author}</h4>
                      <Badge variant="primary" size="sm">{p.authorRole}</Badge>
                    </div>
                    <p className="text-[10px] text-slate-400">{p.timestamp}</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{p.content}</p>

              {p.image && (
                <div className="rounded-2xl overflow-hidden max-h-96">
                  <img src={p.image} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 pt-2">
                {p.tags?.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                <button
                  onClick={() => handleLike(p.id)}
                  className="flex items-center space-x-1.5 text-slate-500 hover:text-indigo-600 font-semibold"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{p.likes} Upvotes</span>
                </button>
                <div className="flex items-center space-x-1.5 text-slate-500 font-semibold">
                  <MessageSquare className="w-4 h-4" />
                  <span>{p.comments?.length || 0} Comments</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal for creating new post */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Share Your Impact Story"
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <FormInput
            label="What would you like to share?"
            type="textarea"
            rows={4}
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="Share event highlights, learnings, or call for volunteers..."
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" icon={Send}>Publish</Button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
};

export default CommunityPage;
