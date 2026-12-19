import { createElement, useEffect, useId, useState, useSyncExternalStore } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { getTheme, subscribeToTheme } from '../../theme.js';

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
  const theme = useSyncExternalStore(subscribeToTheme, getTheme);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mermaid = (await import('mermaid')).default;
        if (cancelled) return;

        const styles = getComputedStyle(document.documentElement);
        const color = (token) => styles.getPropertyValue(token).trim();
        const ink = color('--ink');
        const muted = color('--muted');
        const background = color('--diagram-background');
        const primary = color('--diagram-primary');
        const primaryBorder = color('--art-r');
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            darkMode: styles.colorScheme === 'dark',
            background,
            fontFamily: 'CursorGothic, Helvetica Neue, Helvetica, Arial, sans-serif',
            fontSize: '14px',
            primaryColor: primary,
            primaryTextColor: ink,
            primaryBorderColor: primaryBorder,
            secondaryColor: color('--diagram-secondary'),
            secondaryTextColor: ink,
            secondaryBorderColor: color('--art-a'),
            tertiaryColor: color('--diagram-tertiary'),
            tertiaryTextColor: ink,
            tertiaryBorderColor: color('--art-z'),
            lineColor: muted,
            textColor: ink,
            mainBkg: primary,
            nodeBorder: primaryBorder,
            clusterBkg: background,
            clusterBorder: color('--rule'),
            edgeLabelBackground: background,
            noteBkgColor: color('--diagram-note'),
            noteTextColor: ink,
            noteBorderColor: color('--art-v'),
            actorBkg: color('--diagram-actor'),
            actorBorder: color('--art-e'),
            actorTextColor: ink,
            signalColor: muted,
            signalTextColor: ink,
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
  }, [code, id, theme]);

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
