'use client';
export default function CaseStudyError({reset}:{reset:()=>void}) {
  return <main style={{minHeight:'60vh',padding:'120px 5%'}}><h1>Case Studies are temporarily unavailable</h1><p>Please retry. Unavailable content has not been replaced with an older version.</p><button onClick={reset}>Try again</button></main>;
}
