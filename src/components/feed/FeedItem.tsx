'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useCommunityStore } from '@/store/community';
import { cn } from '@/lib/utils';
import { 
  HeartIcon, 
  MessageCircleIcon, 
  ShareIcon, 
  CheckCircle2Icon,
  CodeIcon,
  ExternalLinkIcon,
  MoreVerticalIcon,
  EditIcon,
  TrashIcon,
  ImageIcon,
  XIcon,
  CheckIcon
} from 'lucide-react';
import type { FeedItem as FeedItemType } from '@/store/community';

interface FeedItemProps {
  item: FeedItemType;
  isOwner?: boolean;
}

export function FeedItem({ item, isOwner }: FeedItemProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(item.content);
  const [editedTitle, setEditedTitle] = useState(item.title || '');
  const [showMenu, setShowMenu] = useState(false);
  const [imageExpanded, setImageExpanded] = useState(false);
  
  const { likePost, addComment, deletePost, editPost, deleteComment, currentUser } = useCommunityStore();
  
  const isPostOwner = isOwner || currentUser?.id === item.user.id;

  const handleLike = () => {
    if (!isLiked) {
      likePost(item.id);
      setIsLiked(true);
    }
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    addComment(item.id, commentText);
    setCommentText('');
  };

  const handleDelete = () => {
    if (confirm('Delete this post?')) {
      deletePost(item.id);
    }
  };

  const handleEdit = () => {
    editPost(item.id, { 
      content: editedContent,
      title: editedTitle || undefined 
    });
    setIsEditing(false);
  };

  const handleDeleteComment = (commentIndex: number) => {
    if (confirm('Delete this comment?')) {
      deleteComment(item.id, commentIndex);
    }
  };

  const typeConfig = {
    win: { icon: '🎉', label: 'Win', color: 'text-lime', bg: 'bg-lime/10' },
    question: { icon: '❓', label: 'Question', color: 'text-blue-vc', bg: 'bg-blue-vc/10' },
    build: { icon: '🚀', label: 'Build', color: 'text-pink-vc', bg: 'bg-pink-vc/10' },
    knowledge_share: { icon: '💡', label: 'Knowledge Share', color: 'text-amber-400', bg: 'bg-amber-400/10' },
    challenge: { icon: '🏆', label: 'Challenge', color: 'text-purple-400', bg: 'bg-purple-400/10' },
    milestone: { icon: '⭐', label: 'Milestone', color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  };

  const config = typeConfig[item.type];

  return (
    <article className="bg-surface rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all mb-4 relative">
      {/* Menu dropdown for owner */}
      {isPostOwner && !isEditing && (
        <div className="absolute top-4 right-4">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 hover:bg-white/5 rounded-lg text-muted transition-colors"
          >
            <MoreVerticalIcon size={16} />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-card border border-white/10 rounded-lg shadow-xl overflow-hidden min-w-[120px] z-10">
              <button 
                onClick={() => { setIsEditing(true); setShowMenu(false); }}
                className="w-full px-3 py-2 text-left text-sm text-muted hover:bg-white/5 flex items-center gap-2"
              >
                <EditIcon size={14} /> Edit
              </button>
              <button 
                onClick={() => { handleDelete(); setShowMenu(false); }}
                className="w-full px-3 py-2 text-left text-sm text-pink-vc hover:bg-white/5 flex items-center gap-2"
              >
                <TrashIcon size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-4 pr-8">
        <img 
          src={item.user.avatar || '/default-avatar.png'} 
          alt={item.user.name}
          className="w-10 h-10 rounded-full bg-white/10 object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-white">{item.user.name}</span>
            <span className="text-muted text-sm">{item.user.handle}</span>
            {item.user.role && item.user.role !== 'student' && (
              <span className="text-xs px-2 py-0.5 bg-lime/10 text-lime rounded-full capitalize">
                {item.user.role}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted">
            <span>{formatDistanceToNow(new Date(item.timestamp))} ago</span>
            {(item as any).edited && <span className="text-muted2">(edited)</span>}
            <span>•</span>
            <span className={cn('flex items-center gap-1', config.color)}>
              <span>{config.icon}</span>
              <span>{config.label}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Content - Edit Mode */}
      {isEditing ? (
        <div className="mb-4 space-y-3">
          {item.type !== 'win' && (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full bg-bg rounded-lg px-4 py-2 text-white font-semibold focus:outline-none focus:ring-1 focus:ring-lime"
            />
          )}
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            rows={4}
            className="w-full bg-bg rounded-lg px-4 py-2 text-white/90 focus:outline-none focus:ring-1 focus:ring-lime resize-none"
          />
          <div className="flex gap-2">
            <button 
              onClick={handleEdit}
              className="px-4 py-2 bg-lime text-bg rounded-lg text-sm font-semibold flex items-center gap-2"
            >
              <CheckIcon size={16} /> Save
            </button>
            <button 
              onClick={() => { setIsEditing(false); setEditedContent(item.content); setEditedTitle(item.title || ''); }}
              className="px-4 py-2 bg-white/5 text-muted rounded-lg text-sm font-semibold flex items-center gap-2"
            >
              <XIcon size={16} /> Cancel
            </button>
          </div>
        </div>
      ) : (
        /* Content - View Mode */
        <div className="mb-4">
          {item.title && (
            <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
          )}
          <p className="text-white/80 whitespace-pre-wrap">{item.content}</p>
          
          {/* Image attachment */}
          {item.imageUrl && (
            <div className="mt-3">
              <img 
                src={item.imageUrl} 
                alt="Post attachment"
                onClick={() => setImageExpanded(!imageExpanded)}
                className={cn(
                  "rounded-lg cursor-pointer transition-all",
                  imageExpanded ? "max-w-full" : "max-h-64 object-cover"
                )}
              />
            </div>
          )}
          
          {/* Code snippet */}
          {item.codeSnippet && (
            <div className="mt-3 bg-bg rounded-lg p-4 border border-white/5">
              <div className="flex items-center gap-2 text-muted text-sm mb-2">
                <CodeIcon size={14} />
                <span>Code</span>
              </div>
              <pre className="text-sm text-lime overflow-x-auto">
                <code>{item.codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Project link */}
          {item.type === 'build' && item.projectUrl && (
            <a 
              href={item.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-blue-vc hover:underline"
            >
              <ExternalLinkIcon size={16} />
              View Project
            </a>
          )}

          {/* Question metadata */}
          {item.type === 'question' && (
            <div className="mt-3 flex items-center gap-4 text-sm">
              <span className="text-muted">{item.language}</span>
              <span className="text-muted">{item.views} views</span>
              <span className={cn(
                item.solved ? 'text-green-400' : 'text-amber-400'
              )}>
                {item.solved ? (
                  <span className="flex items-center gap-1">
                    <CheckCircle2Icon size={14} />
                    Solved
                  </span>
                ) : (
                  `${item.comments?.length || 0} answers`
                )}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Tags */}
      {item.tags && item.tags.length > 0 && !isEditing && (
        <div className="flex gap-2 mb-4 flex-wrap">
          {item.tags.map(tag => (
            <span 
              key={tag} 
              className="text-xs px-3 py-1 bg-white/5 rounded-full text-muted hover:bg-white/10 cursor-pointer transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      {!isEditing && (
        <>
          <div className="flex items-center gap-6 pt-4 border-t border-white/5">
            <button 
              onClick={handleLike}
              className={cn(
                'flex items-center gap-2 transition-colors',
                isLiked ? 'text-pink-vc' : 'text-muted hover:text-pink-vc'
              )}
            >
              <HeartIcon size={18} className={cn(isLiked && 'fill-current')} />
              <span>{item.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button 
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-muted hover:text-blue-vc transition-colors"
            >
              <MessageCircleIcon size={18} />
              <span>{item.comments?.length || 0}</span>
            </button>
            
            <button className="flex items-center gap-2 text-muted hover:text-white transition-colors">
              <ShareIcon size={18} />
              <span>Share</span>
            </button>
          </div>

          {/* Comments Section */}
          {showComments && (
            <div className="mt-4 pt-4 border-t border-white/5">
              {item.comments?.map((comment, idx) => (
                <div key={idx} className="flex gap-3 mb-3 group">
                  <img 
                    src={comment.user.avatar || '/default-avatar.png'} 
                    className="w-8 h-8 rounded-full bg-white/10 object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{comment.user.name}</span>
                      <span className="text-muted text-xs">
                        {formatDistanceToNow(new Date(comment.timestamp))} ago
                      </span>
                      {(comment.user.id === currentUser?.id) && (
                        <button 
                          onClick={() => handleDeleteComment(idx)}
                          className="opacity-0 group-hover:opacity-100 text-pink-vc text-xs hover:underline"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-white/80 mt-1">{comment.content}</p>
                  </div>
                </div>
              ))}
              
              {/* Add Comment */}
              <div className="flex gap-3 mt-3">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 bg-bg rounded-lg px-4 py-2 text-sm placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-lime"
                  onKeyDown={(e) => e.key === 'Enter' && handleComment()}
                />
                <button
                  onClick={handleComment}
                  disabled={!commentText.trim()}
                  className="px-4 py-2 bg-lime text-bg rounded-lg text-sm font-semibold disabled:opacity-50"
                >
                  Reply
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
}