'use client'
// import "@/styles/editor.css"
import EditorJS, { InlineToolConstructable, ToolConstructable } from '@editorjs/editorjs';
import Header from "@editorjs/header";
import Paragraph from "@editorjs/paragraph";
import { useEffect, useRef, useState } from 'react';
import { useEditorToolbarSync } from './hooks/useEditorToolbarSync';
import { useEditor } from './hooks/useEditor';

export default function Editor(){

  const editorRef = useRef<EditorJS | null>(null)
  const mountedRef = useRef(false);

  const editor = useEditor("editorHolder");
  useEditorToolbarSync(editorRef);

  return(
    <div className='max-w-7xl w-full h-screen flex flex-col items-center p-8 gap-8'>
      <h1 className='w-full text-white text-8xl font-bold flex justify-center rounded-lg'>Editor Goes Here</h1>
      <div className='h-full w-full overflow-y-auto border-2 border-neutral-400 bg-white rounded-lg'>
        <div id="editorHolder" className="text-black h-full p-2"></div>
      </div>
    </div>

  )
}