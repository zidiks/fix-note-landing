import { MDXComponents } from 'mdx/types';

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-4xl font-bold text-text-primary mb-6 mt-8">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-3xl font-semibold text-text-primary mb-4 mt-6">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-2xl font-semibold text-text-primary mb-3 mt-4">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-text-secondary mb-4 leading-relaxed">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside text-text-secondary mb-4 space-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside text-text-secondary mb-4 space-y-2">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-text-secondary">{children}</li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-accent underline hover:no-underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="bg-bg-secondary px-1.5 py-0.5 rounded text-accent font-mono text-sm">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-bg-secondary p-4 rounded-lg overflow-x-auto mb-4">
      {children}
    </pre>
  ),
};
