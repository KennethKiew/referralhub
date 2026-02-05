import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Info,
  X 
} from 'lucide-react';
import type { Notification } from '../types';

interface NotificationContainerProps {
  notifications: Notification[];
  onRemove: (id: string) => void;
}

export function NotificationContainer({ notifications, onRemove }: NotificationContainerProps) {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-[#10B981]" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-[#EF4444]" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />;
      case 'info':
        return <Info className="w-5 h-5 text-[#3F6EE6]" />;
      default:
        return <Info className="w-5 h-5 text-[#3F6EE6]" />;
    }
  };

  const getBorderColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'border-[#10B981]';
      case 'error':
        return 'border-[#EF4444]';
      case 'warning':
        return 'border-[#F59E0B]';
      case 'info':
        return 'border-[#3F6EE6]';
      default:
        return 'border-[#3F6EE6]';
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] space-y-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification-toast border-l-4 ${getBorderColor(notification.type)} animate-slide-in-right`}
        >
          <div className="flex items-start gap-3">
            {getIcon(notification.type)}
            <div className="flex-1">
              <p className="text-sm text-[#2B2B2B]">{notification.message}</p>
              <p className="text-xs text-[#999999] mt-1">
                {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <button
              onClick={() => onRemove(notification.id)}
              className="text-[#999999] hover:text-[#666666] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
