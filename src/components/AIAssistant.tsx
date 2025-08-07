import React, { useState } from 'react';
import { Bot, Send, Settings, Zap, Code, Palette, Bug } from 'lucide-react';

interface AIAssistantProps {
  onGenerate: (prompt: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('openrouter_api_key') || '');
  const [showSettings, setShowSettings] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await onGenerate(prompt.trim());
      setPrompt('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKey = () => {
    localStorage.setItem('openrouter_api_key', apiKey);
    setShowSettings(false);
  };

  const quickPrompts = [
    {
      icon: <Code className="w-4 h-4" />,
      text: "Create a responsive navbar",
      prompt: "Create a responsive navigation bar with logo, menu items, and mobile hamburger menu"
    },
    {
      icon: <Palette className="w-4 h-4" />,
      text: "Add modern styling",
      prompt: "Add modern CSS styling with gradients, shadows, and hover effects"
    },
    {
      icon: <Bug className="w-4 h-4" />,
      text: "Fix code issues",
      prompt: "Review the current code and fix any bugs or issues"
    },
    {
      icon: <Zap className="w-4 h-4" />,
      text: "Add interactivity",
      prompt: "Add JavaScript interactivity and animations to make the page more engaging"
    }
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-700 border-b border-gray-600 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-medium text-gray-200">AI Assistant</span>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-1 hover:bg-gray-600 rounded text-gray-400 hover:text-white"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {showSettings && (
        <div className="bg-gray-800 border-b border-gray-600 p-4">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                OpenRouter API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your OpenRouter API key"
                className="w-full px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSaveApiKey}
                className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-700 rounded text-white"
              >
                Save
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="px-3 py-1 text-xs bg-gray-600 hover:bg-gray-700 rounded text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col p-4">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-200 mb-2">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-2">
            {quickPrompts.map((item, index) => (
              <button
                key={index}
                onClick={() => setPrompt(item.prompt)}
                className="flex items-center gap-2 p-2 text-left bg-gray-700 hover:bg-gray-600 rounded text-sm text-gray-200 transition-colors"
              >
                {item.icon}
                <span>{item.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <form onSubmit={handleSubmit} className="mt-auto">
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to create or improve..."
                className="flex-1 px-3 py-2 text-sm bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!prompt.trim() || isLoading}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded text-white transition-colors"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>
        </div>

        {!apiKey && (
          <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-700 rounded">
            <p className="text-xs text-yellow-300">
              Configure your OpenRouter API key in settings to enable AI features.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};