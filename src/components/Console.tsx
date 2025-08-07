import React, { useEffect, useRef } from 'react';
import { Terminal, Trash2, AlertCircle, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import type { ConsoleMessage } from '../types';

interface ConsoleProps {
  messages: ConsoleMessage[];
}

export const Console: React.FC<ConsoleProps> = ({ messages }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getMessageIcon = (type: ConsoleMessage['type']) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'warn':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-400" />;
      default:
        return <Terminal className="w-4 h-4 text-gray-400" />;
    }
  };

  const getMessageColor = (type: ConsoleMessage['type']) => {
    switch (type) {
      case 'error':
        return 'text-red-300';
      case 'warn':
        return 'text-yellow-300';
      case 'success':
        return 'text-green-300';
      case 'info':
        return 'text-blue-300';
      default:
        return 'text-gray-300';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-700 border-b border-gray-600 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-gray-300" />
          <span className="text-sm font-medium text-gray-200">Console</span>
          {messages.length > 0 && (
            <span className="text-xs text-gray-400">({messages.length})</span>
          )}
        </div>
        <button
          className="p-1 hover:bg-gray-600 rounded text-gray-400 hover:text-white"
          title="Clear Console"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-2 bg-gray-900 font-mono text-sm"
      >
        {messages.length === 0 ? (
          <div className="text-gray-500 text-center py-8">
            <Terminal className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>Console output will appear here</p>
          </div>
        ) : (
          <div className="space-y-1">
            {messages.map((message) => (
              <div
                key={message.id}
                className="flex items-start gap-2 py-1 px-2 hover:bg-gray-800 rounded"
              >
                {getMessageIcon(message.type)}
                <div className="flex-1 min-w-0">
                  <div className={`${getMessageColor(message.type)} break-words`}>
                    {message.message}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};