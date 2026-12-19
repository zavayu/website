import { createElement, useEffect, useId, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';

const markdownFiles = import.meta.glob('../../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const projectMarkdownBySlug = Object.fromEntries(
  Object.entries(markdownFiles).map(([filePath, content]) => {
    const fileName = filePath.split(/[\\/]/).pop() || '';
    const slug = fileName.replace(/\.md$/, '');
    return [slug, content];
  }),
);

function MermaidBlock({ code }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            darkMode: false,
            background: '#f7f5ef',
            fontFamily: 'CursorGothic, Helvetica Neue, Helvetica, Arial, sans-serif',
            fontSize: '14px',
            primaryColor: '#eceafb',
            primaryTextColor: '#26251e',
            primaryBorderColor: '#8C89E7',
            secondaryColor: '#e6f2e5',
            secondaryTextColor: '#26251e',
            secondaryBorderColor: '#2C9F28',
            tertiaryColor: '#fde8d8',
            tertiaryTextColor: '#26251e',
            tertiaryBorderColor: '#F76D18',
            lineColor: '#6d6a61',
            textColor: '#26251e',
            mainBkg: '#eceafb',
            nodeBorder: '#8C89E7',
            clusterBkg: '#f7f5ef',
            clusterBorder: '#d1cfc7',
            edgeLabelBackground: '#f7f5ef',
            noteBkgColor: '#fff6d6',
            noteTextColor: '#26251e',
            noteBorderColor: '#A88D02',
            actorBkg: '#eef3ff',
            actorBorder: '#2268FF',
            actorTextColor: '#26251e',
            signalColor: '#6d6a61',
            signalTextColor: '#26251e',
          },
        });
        const { svg: rendered } = await mermaid.render(`mermaid-${id}`, code);
        if (!cancelled) {
          setSvg(rendered);
          setError('');
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not render diagram.');
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (error) {
    return (
      <pre className="markdown-code-block">
        <code>{code}</code>
      </pre>
    );
  }

  if (!svg) {
    return <p className="markdown-diagram-status">Rendering diagram…</p>;
  }

  return <div className="markdown-diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
}

function CodeBlock({ className, children, ...props }) {
  const text = String(children ?? '').replace(/\n$/, '');
  const match = /language-([\w-]+)/.exec(className || '');
  const language = match?.[1];
  const isBlock = Boolean(match) || String(children ?? '').includes('\n');

  if (isBlock && language === 'mermaid') {
    return <MermaidBlock code={text} />;
  }

  if (isBlock) {
    return (
      <pre className="markdown-code-block">
        <code className={className} {...props}>
          {children}
        </code>
      </pre>
    );
  }

  return (
    <code className="markdown-inline-code" {...props}>
      {children}
    </code>
  );
}

function MarkdownImage({ src = '', alt = '', ...props }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" {...props} />;
}

function slugify(text) {
  const value = Array.isArray(text) ? text.join('') : String(text ?? '');
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

function flattenText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join('');
  if (node.props?.children) return flattenText(node.props.children);
  return '';
}

function heading(tag) {
  return function Heading({ children, ...props }) {
    const id = slugify(flattenText(children)) || undefined;
    return createElement(tag, { id, ...props }, children);
  };
}

function MarkdownTable({ children, ...props }) {
  return (
    <div className="markdown-table-wrap">
      <table {...props}>{children}</table>
    </div>
  );
}

const components = {
  code: CodeBlock,
  img: MarkdownImage,
  table: MarkdownTable,
  h2: heading('h2'),
  h3: heading('h3'),
};

export function MarkdownArticle({ content }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
