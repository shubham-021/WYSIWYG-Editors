'use client'
import dynamic from 'next/dynamic';

const Editor = dynamic(() => import('@/components/editor'), {
  ssr: false,
  loading: () => <p>Loading editor...</p>
});

export default function Home(){
  return(
    <div className="w-screen h-screen flex justify-center items-center bg-neutral-800">
      <Editor/>
    </div>
  )
}