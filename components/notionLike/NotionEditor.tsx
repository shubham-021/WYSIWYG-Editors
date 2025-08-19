'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import { BubbleMenu, FloatingMenu } from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Highlight } from '@tiptap/extension-highlight';
import { Underline } from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import Typography from '@tiptap/extension-typography';
import { 
  Bold, 
  Italic, 
  Strikethrough, 
  Code, 
  Link as LinkIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Type
} from 'lucide-react';

const MenuButton = ({ 
  onClick, 
  isActive = false, 
  children,
  title 
}: {
  onClick: () => void;
  isActive?: boolean;
  children: React.ReactNode;
  title: string;
}) => (
  <button
    onClick={onClick}
    title={title}
    className={`
      p-2 rounded-md transition-all duration-200 hover:bg-gray-100
      ${isActive ? 'bg-gray-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}
    `}
  >
    {children}
  </button>
);

export default function NotionEditor() {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'max-w-full h-auto rounded-lg',
        },
      }),
      TextStyle,
      Color,
      Highlight.configure({
        multicolor: true,
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === 'heading') {
            return 'What\'s the title?';
          }
          return 'Press \'/\' for commands, or start writing...';
        },
      }),
      Typography,
    ],
    content: `
      <h1>Welcome to our editor</h1>
      <p>This is a <strong>Notion-style editor</strong> built with TipTap. Try selecting some text to see the bubble menu, or click on an empty line to see the floating menu.</p>
      <p>You can use <code>markdown shortcuts</code> like:</p>
      <ul>
        <li><strong>**bold text**</strong></li>
        <li><em>*italic text*</em></li>
        <li><code>\`inline code\`</code></li>
      </ul>
      <p>Start a new line with <code>#</code> for headings, <code>-</code> for bullet lists, or <code>1.</code> for numbered lists.</p>
      <blockquote>
        <p>This is a quote block. Perfect for highlighting important information.</p>
      </blockquote>
      <p>Keep writing to experience the smooth, distraction-free editing experience!</p>
    `,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[500px] p-8',
      },
    },
  });

  const addLink = () => {
    const url = window.prompt('Enter the URL:');
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Bubble Menu - Simplified with only required props */}
        <BubbleMenu editor={editor}>
          <div className="bg-gray-900 text-white rounded-lg shadow-lg border border-gray-700 flex items-center p-1">
            <MenuButton
              onClick={() => editor.chain().focus().toggleBold().run()}
              isActive={editor.isActive('bold')}
              title="Bold"
            >
              <Bold size={16} className="text-white" />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleItalic().run()}
              isActive={editor.isActive('italic')}
              title="Italic"
            >
              <Italic size={16} className="text-white" />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              isActive={editor.isActive('underline')}
              title="Underline"
            >
              <Type size={16} className="text-white" />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleStrike().run()}
              isActive={editor.isActive('strike')}
              title="Strikethrough"
            >
              <Strikethrough size={16} className="text-white" />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleCode().run()}
              isActive={editor.isActive('code')}
              title="Code"
            >
              <Code size={16} className="text-white" />
            </MenuButton>
            <div className="w-px h-6 bg-gray-600 mx-1" />
            <MenuButton
              onClick={addLink}
              isActive={editor.isActive('link')}
              title="Add Link"
            >
              <LinkIcon size={16} className="text-white" />
            </MenuButton>
          </div>
        </BubbleMenu>

        {/* Floating Menu - Simplified with only required props */}
        <FloatingMenu editor={editor}>
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col p-1">
            <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              isActive={editor.isActive('heading', { level: 1 })}
              title="Heading 1"
            >
              <Heading1 size={18} />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              isActive={editor.isActive('heading', { level: 2 })}
              title="Heading 2"
            >
              <Heading2 size={18} />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              isActive={editor.isActive('heading', { level: 3 })}
              title="Heading 3"
            >
              <Heading3 size={18} />
            </MenuButton>
            <div className="w-full h-px bg-gray-200 my-1" />
            <MenuButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              isActive={editor.isActive('bulletList')}
              title="Bullet List"
            >
              <List size={18} />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              isActive={editor.isActive('orderedList')}
              title="Numbered List"
            >
              <ListOrdered size={18} />
            </MenuButton>
            <MenuButton
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              isActive={editor.isActive('blockquote')}
              title="Quote"
            >
              <Quote size={18} />
            </MenuButton>
          </div>
        </FloatingMenu>

        {/* Editor Content */}
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
