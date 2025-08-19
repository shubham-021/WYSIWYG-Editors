'use client';

import { useState, useCallback } from 'react';
import { Save, Download, FileText, Clock, Hash } from 'lucide-react';
import TipTapEditor from '@/components/tiptapEditor/TipTapEditor';
import { EditorDocument } from '@/components/tiptapEditor/types';

// Stats component
const StatCard = ({ 
  icon: Icon, 
  label, 
  value, 
  color = 'blue' 
}: { 
  icon: any;
  label: string;
  value: string | number;
  color?: 'blue' | 'green' | 'purple';
}) => {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-50 border-blue-200',
    green: 'text-green-600 bg-green-50 border-green-200',
    purple: 'text-purple-600 bg-purple-50 border-purple-200',
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[color]}`}>
      <div className="flex items-center space-x-3">
        <Icon size={24} />
        <div>
          <p className="font-semibold text-lg">{value}</p>
          <p className="text-sm opacity-75">{label}</p>
        </div>
      </div>
    </div>
  );
};

export default function EditorPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Calculate word count from HTML content
  const calculateWordCount = useCallback((html: string) => {
    const text = html.replace(/<[^>]*>/g, '').trim();
    const words = text.split(/\s+/).filter(word => word.length > 0);
    return words.length;
  }, []);

  const handleContentUpdate = useCallback((newContent: string) => {
    setContent(newContent);
    setWordCount(calculateWordCount(newContent));
  }, [calculateWordCount]);

  const handleSave = useCallback(() => {
    const document: EditorDocument = {
      title: title || 'Untitled Document',
      content,
      wordCount,
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage for demo
    localStorage.setItem('tiptap-document', JSON.stringify(document));
    setLastSaved(new Date());
    
    // Here you would typically send to your backend
    console.log('Document saved:', document);
    alert('Document saved successfully!');
  }, [title, content, wordCount]);

  const handleExport = useCallback(() => {
    const documentData: EditorDocument = {
      title: title || 'Untitled Document',
      content,
      wordCount,
      createdAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(document, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'document'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [title, content, wordCount]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                TipTap Rich Text Editor
              </h1>
              <p className="text-gray-600 text-lg">
                Modern WYSIWYG editor built for React 19 with Next.js
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleExport}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                <Download size={16} />
                <span>Export</span>
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                <Save size={16} />
                <span>Save Document</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-3">
            {/* Title Input */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Enter your document title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-3xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none focus:ring-0 bg-transparent px-2 py-3 border-b-2 border-gray-200 focus:border-blue-500 transition-colors"
              />
            </div>

            {/* TipTap Editor */}
            <TipTapEditor
              initialContent={content}
              onUpdate={handleContentUpdate}
              placeholder="Start writing your amazing content here..."
            />
          </div>

          {/* Sidebar with Stats */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="mr-2" size={20} />
                Document Stats
              </h3>
              
              <div className="space-y-4">
                <StatCard
                  icon={Hash}
                  label="Words"
                  value={wordCount}
                  color="blue"
                />
                <StatCard
                  icon={FileText}
                  label="Characters"
                  value={title.length}
                  color="green"
                />
                <StatCard
                  icon={Clock}
                  label="Last Saved"
                  value={lastSaved ? lastSaved.toLocaleTimeString() : 'Never'}
                  color="purple"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={handleSave}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Save size={16} />
                  <span>Save Document</span>
                </button>
                
                <button
                  onClick={handleExport}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  <Download size={16} />
                  <span>Export as JSON</span>
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                💡 Editor Tips
              </h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Use Ctrl+B for bold text</li>
                <li>• Use Ctrl+I for italic text</li>
                <li>• Use Ctrl+Z to undo changes</li>
                <li>• Click + drag to select text</li>
                <li>• Use # for headings</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
