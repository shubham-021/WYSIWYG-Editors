'use client';

import dynamic from 'next/dynamic';

// Dynamically import to avoid SSR issues
const NotionEditor = dynamic(() => import('@/components/notionLike/NotionEditor'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4 w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-2 w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded mb-4 w-4/6"></div>
        </div>
      </div>
    </div>
  ),
});

export default function NotionEditorPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Notion-Style Editor
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A clean, distraction-free writing experience with floating menus and markdown shortcuts. 
            Just like the editor on TipTap's landing page.
          </p>
        </div>

        {/* Editor */}
        <NotionEditor />

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 font-bold text-xl">🖊️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Bubble Menu</h3>
            <p className="text-gray-600">Select text to see formatting options appear instantly</p>
          </div>
          
          <div className="p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 font-bold text-xl">➕</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Floating Menu</h3>
            <p className="text-gray-600">Click on empty lines to access block-level formatting</p>
          </div>
          
          <div className="p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-purple-600 font-bold text-xl">⌨️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Markdown Shortcuts</h3>
            <p className="text-gray-600">Use familiar markdown syntax for quick formatting</p>
          </div>
        </div>
      </div>
    </div>
  );
}
