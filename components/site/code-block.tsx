export function CodeBlock() {
  return (
    <figure className="overflow-hidden rounded-3xl border-2 border-teal/60 bg-card text-left shadow-[0_32px_80px_-32px_rgb(13_74_70/0.9)]">
      <figcaption className="flex items-center justify-between border-b border-border bg-secondary px-5 py-2.5 font-mono text-xs text-muted-foreground">
        <span>studio.ts</span>
        <span aria-hidden="true">TypeScript</span>
      </figcaption>
      <pre className="m-0 overflow-x-auto p-5 font-mono text-sm leading-relaxed break-words whitespace-pre-wrap sm:p-6 sm:text-base">
        <code>
          <span className="text-teal">const</span> <span className="text-foreground">studio</span>{' '}
          <span className="text-muted-foreground">=</span> {'{ '}
          <span className="text-foreground">code</span>: <span className="text-teal-soft">&quot;clean&quot;</span>,{' '}
          <span className="text-foreground">moves</span>: <span className="text-teal-soft">&quot;sharp&quot;</span>,{' '}
          <span className="text-foreground">rhythm</span>: <span className="text-teal-soft">&quot;good&quot;</span>
          {' }'};
        </code>
      </pre>
    </figure>
  )
}
