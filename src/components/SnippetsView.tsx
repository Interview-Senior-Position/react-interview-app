import { useState } from 'react'
import { snippetTopics, type SnippetTopic, type CodeSnippet } from '../data/snippets'
import './SnippetsView.css'

function SnippetBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <article className="snippet-block">
      <div className="snippet-header">
        <h4>{snippet.title}</h4>
        <button
          type="button"
          onClick={handleCopy}
          className="copy-btn"
          aria-label="Copy code"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {snippet.description && (
        <p className="snippet-desc">{snippet.description}</p>
      )}
      <pre className="snippet-code">
        <code>{snippet.code}</code>
      </pre>
    </article>
  )
}

function TopicSection({ topic }: { topic: SnippetTopic }) {
  const [expanded, setExpanded] = useState(true)

  return (
    <section className="topic-section">
      <button
        type="button"
        className="topic-header"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <h2>{topic.title}</h2>
        <span className="expand-icon">{expanded ? '▼' : '▶'}</span>
      </button>
      <p className="topic-desc">{topic.description}</p>
      {expanded && (
        <div className="snippets-grid">
          {topic.snippets.map((snippet) => (
            <SnippetBlock key={snippet.id} snippet={snippet} />
          ))}
        </div>
      )}
    </section>
  )
}

export default function SnippetsView() {
  return (
    <div className="snippets-view">
      <header className="snippets-header">
        <h1>React Interview Code Snippets</h1>
        <p>
          All code examples from the study docs. Click Copy to clipboard.
        </p>
      </header>
      <div className="snippets-content">
        {snippetTopics.map((topic) => (
          <TopicSection key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  )
}
