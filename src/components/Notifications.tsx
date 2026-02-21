'use client';

import { useEffect, useState } from 'react';
import { useCommunityStore } from '@/store/community';
import { cn } from '@/lib/utils';
import { BellIcon, XIcon, HeartIcon, MessageCircleIcon, UserPlusIcon } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, markNotificationRead, clearNotifications } = useCommunityStore();
  
  const unreadCount = notifications.filter(n => !n.read).length;

  // Close on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.notification-container')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <HeartIcon size={14} className="text-pink-vc" />;
      case 'comment': return <MessageCircleIcon size={14} className="text-blue-vc" />;
      case 'follow': return <UserPlusIcon size={14} className="text-lime" />;
      default: return <BellIcon size={14} />;
    }
  };

  return (
    <div className="notification-container relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-white/5 rounded-lg transition-colors"
      >
        <BellIcon size={20} className="text-muted" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-lime text-bg text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <span className="font-semibold text-sm">Notifications</span>
            {notifications.length > 0 && (
              <button 
                onClick={clearNotifications}
                className="text-xs text-muted hover:text-white"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-muted text-sm">
                No notifications yet
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => markNotificationRead(notification.id)}
                  className={cn(
                    "px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 last:border-0",
                    !notification.read && "bg-lime/5"
                  )}
                >
                  <div className="flex gap-3">
                    <div className="mt-0.5">{getIcon(notification.type)}</div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-semibold">{notification.fromUser.name}</span>
                        {' '}{notification.message}
                      </p>
                      <span className="text-xs text-muted">
                        {formatDistanceToNow(new Date(notification.timestamp))} ago
                      </span>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-lime rounded-full mt-1.5" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}