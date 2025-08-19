// import { useEffect } from "react";

// export function useEditorToolbarSync(editorRef: React.MutableRefObject<any>) {
//   useEffect(() => {
//     if (!editorRef.current) return;

//     // Target the Editor.js main holder
//     const holder = document.getElementById("editorHolder");
//     if (!holder) return;

//     // Create ResizeObserver to watch for block size changes
//     const observer = new ResizeObserver(() => {
//       try {
//         editorRef.current.toolbar.close();
//         editorRef.current.toolbar.open();
//       } catch (err) {
//         // editor might not be focused
//       }
//     });

//     observer.observe(holder);

//     return () => observer.disconnect();
//   }, [editorRef]);
// }

import { useEffect } from "react";

export function useEditorToolbarSync(editorRef: React.MutableRefObject<any>) {
  useEffect(() => {
    if (!editorRef.current) return;

    const holder = document.getElementById("editorHolder");
    if (!holder) return;

    const observer = new ResizeObserver(() => {
      try {
        editorRef.current.toolbar.close();
        editorRef.current.toolbar.open();
      } catch {
        // ignore if toolbar not open
      }
    });

    // Observe all blocks inside the editor
    const blocks = holder.querySelectorAll(".ce-block");
    blocks.forEach(block => observer.observe(block));

    return () => observer.disconnect();
  }, [editorRef]);
}
