import { useEffect, useRef, useState } from "react";
import EditorJS, { ToolConstructable, InlineToolConstructable } from "@editorjs/editorjs";

// import all the tools
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Checklist from "@editorjs/checklist";
import Quote from "@editorjs/quote";
import Table from "@editorjs/table";
import CodeTool from "@editorjs/code";
import LinkTool from "@editorjs/link";
import Embed from "@editorjs/embed";
import ImageTool from "@editorjs/image";
import Delimiter from "@editorjs/delimiter";
import Marker from "@editorjs/marker";
import InlineCode from "@editorjs/inline-code";

export function useEditor(holderId: string) {
  const editorRef = useRef<EditorJS | null>(null);
  const mountedRef = useRef(false);
  const [editor, setEditor] = useState<EditorJS | null>(null);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    async function init_editor() {
      if (editorRef.current) return;

      const editorInstance = new EditorJS({
        holder: holderId,
        placeholder: "Start writing your content...",
        autofocus: true,
        tools: {
          header: {
            class: Header as unknown as InlineToolConstructable,
            inlineToolbar: true,
            config: { levels: [1, 2, 3, 4, 5, 6], defaultLevel: 2 },
          },
          list: { class: List as unknown as ToolConstructable, inlineToolbar: true },
          checklist: { class: Checklist as unknown as ToolConstructable, inlineToolbar: true },
          quote: {
            class: Quote as unknown as ToolConstructable,
            inlineToolbar: true,
            config: { quotePlaceholder: "Enter a quote", captionPlaceholder: "Quote author" },
          },
          table: { class: Table as unknown as ToolConstructable, inlineToolbar: true },
          code: { class: CodeTool as unknown as ToolConstructable },
          linkTool: {
            class: LinkTool as unknown as ToolConstructable,
            config: { endpoint: "/api/fetchUrl" },
          },
          embed: {
            class: Embed as unknown as ToolConstructable,
            config: { services: { youtube: true, twitter: true, instagram: true, codepen: true } },
          },
          image: {
            class: ImageTool as unknown as ToolConstructable,
            config: {
              endpoints: { byFile: "/api/uploadFile", byUrl: "/api/fetchImage" },
            },
          },
          delimiter: { class: Delimiter as unknown as ToolConstructable },
          marker: { class: Marker as unknown as ToolConstructable, shortcut: "CMD+SHIFT+M" },
          inlineCode: { class: InlineCode as unknown as ToolConstructable, shortcut: "CMD+SHIFT+C" },
        },
      });

      try {
        await editorInstance.isReady;
        editorRef.current = editorInstance;
        setEditor(editorInstance);
      } catch (error) {
        console.error("Error initializing editor:", error);
      }
    }

    init_editor();

    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
        setEditor(null);
      }
    };
  }, [holderId]);

  return editor;
}
