import { Editor } from '@tiptap/react';

export interface MenuBarProps {
  editor: Editor | null;
}

export interface TipTapEditorProps {
  initialContent?: string;
  onUpdate?: (content: string) => void;
  editable?: boolean;
  placeholder?: string;
}

export interface EditorDocument {
  title: string;
  content: string;
  wordCount: number;
  createdAt: string;
}
