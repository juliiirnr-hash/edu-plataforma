import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

interface TheoryPanelProps {
  content?: string
}

export default function TheoryPanel({ content }: TheoryPanelProps) {
  if (!content) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        <p>Selecciona una unidad para ver el contenido</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-6">
      <article className="prose prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
          {content}
        </ReactMarkdown>
      </article>
    </div>
  )
}
