import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple state to track copied code blocks
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopy = (text: string, indexStr: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(indexStr);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  // Helper to parse inline styles (bold ** and inline code `)
  const renderFormattedText = (text: string) => {
    if (!text) return '';
    
    // Convert escaping or HTML-safe entities if needed
    let parts: React.ReactNode[] = [];
    let currentText = text;

    // Regex matching bold and inline codes
    // We do a simple structural regex split to maintain order
    const regex = /(\*\*.*?\*\*|`.*?`)/g;
    const pieces = currentText.split(regex);

    pieces.forEach((piece, idx) => {
      if (piece.startsWith('**') && piece.endsWith('**')) {
        parts.push(
          <strong key={idx} className="font-bold text-white selection:bg-violet-500/30">
            {piece.slice(2, -2)}
          </strong>
        );
      } else if (piece.startsWith('`') && piece.endsWith('`')) {
        parts.push(
          <code key={idx} className="font-mono text-xs text-pink-400 bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-800">
            {piece.slice(1, -1)}
          </code>
        );
      } else {
        parts.push(piece);
      }
    });

    return parts.length > 0 ? parts : text;
  };

  // Highly premium custom syntax highlighting mockup for web developers
  const tokenizeLine = (line: string, lang: string) => {
    if (!line) return <span>&nbsp;</span>;
    
    // Quick keyword tokenizer for presentation polish
    const keywords = [
      'import', 'export', 'default', 'function', 'const', 'let', 'class', 'extends',
      'interface', 'public', 'private', 'return', 'package', 'new', 'void', 'string',
      'number', 'boolean', 'any', 'async', 'await', 'from', 'as', 'implements', 'readonly'
    ];

    const stringRegex = /(["'`])(.*?)\1/g;
    const commentRegex = /(\/\/.*|#.*)/g;

    // Split line into words and delimiters to inject color spans
    let elements: React.ReactNode[] = [];
    let processedText = line;

    // If it's a comment, color it grey completely
    if (line.trim().startsWith('//') || line.trim().startsWith('#') || line.trim().startsWith('/*') || line.trim().startsWith('*')) {
      return <span className="text-slate-500 font-mono italic">{line}</span>;
    }

    // A lightweight heuristic splitting approach
    const tokens = line.split(/(\s+|[{}()\[\];.,+\-*\/=<>?:!&%|])/g);

    tokens.forEach((token, idx) => {
      const trimmed = token.trim();
      if (keywords.includes(trimmed)) {
        elements.push(<span key={idx} className="text-violet-400 font-mono font-medium">{token}</span>);
      } else if (/^[0-9]+$/.test(trimmed)) {
        elements.push(<span key={idx} className="text-amber-400 font-mono">{token}</span>);
      } else if (token.startsWith('"') && token.endsWith('"') || token.startsWith("'") && token.endsWith("'")) {
        elements.push(<span key={idx} className="text-emerald-400 font-mono">{token}</span>);
      } else if (trimmed.startsWith('@')) {
        elements.push(<span key={idx} className="text-yellow-400 font-mono font-semibold">{token}</span>);
      } else {
        elements.push(<span key={idx} className="text-slate-200 font-mono">{token}</span>);
      }
    });

    return <>{elements}</>;
  };

  // Pre-process markdown into structured sections
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  
  let keyCounter = 0;
  let inCodeBlock = false;
  let codeSnippet: string[] = [];
  let codeLang = '';
  
  let inTable = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];

  let inList = false;
  let listItems: string[] = [];
  let listType: 'ul' | 'ol' = 'ul';

  const flushList = () => {
    if (listItems.length === 0) return;
    const currentItems = [...listItems];
    const type = listType;
    elements.push(
      type === 'ol' ? (
        <ol key={`ol-${keyCounter++}`} className="list-decimal pl-6 my-4 space-y-2 text-slate-300 font-sans leading-relaxed">
          {currentItems.map((item, idx) => (
            <li key={idx} className="pl-1 text-slate-300">
              {renderFormattedText(item)}
            </li>
          ))}
        </ol>
      ) : (
        <ul key={`ul-${keyCounter++}`} className="list-none my-4 space-y-2 text-slate-300 font-sans leading-relaxed">
          {currentItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-500 mt-2.5 flex-shrink-0" />
              <span className="text-slate-300">{renderFormattedText(item)}</span>
            </li>
          ))}
        </ul>
      )
    );
    listItems = [];
    inList = false;
  };

  const flushTable = () => {
    if (tableHeaders.length === 0 && tableRows.length === 0) return;
    const headers = [...tableHeaders];
    const rows = [...tableRows];
    elements.push(
      <div key={`table-${keyCounter++}`} className="overflow-x-auto my-6 rounded-xl border border-slate-800 shadow-xl bg-slate-950/40">
        <table className="w-full text-left border-collapse font-sans text-sm">
          <thead>
            <tr className="border-b border-indigo-950/80 bg-indigo-950/20">
              {headers.map((h, i) => (
                <th key={i} className="p-4 font-semibold text-violet-300 tracking-wider">
                  {h.trim()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-900/30 transition-colors">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="p-4 text-slate-300 font-normal">
                    {renderFormattedText(cell.trim())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableHeaders = [];
    tableRows = [];
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Handle code blocks
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        // Close code block
        inCodeBlock = false;
        const finalCode = codeSnippet.join('\n');
        const indexStr = `code-${keyCounter++}`;
        const currentLang = codeLang || 'code';
        
        elements.push(
          <div key={indexStr} className="group relative my-6 rounded-xl border border-slate-800 bg-[#0B0F19] text-xs font-mono overflow-hidden shadow-2xl">
            {/* Header / Bar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 bg-slate-900/40 text-slate-400 select-none">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-violet-400" />
                <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-300">{currentLang}</span>
              </div>
              <button
                id={`copy-btn-${indexStr}`}
                onClick={() => handleCopy(finalCode, indexStr)}
                className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 transition-all border border-slate-800 hover:border-slate-700 cursor-pointer active:scale-95"
              >
                {copiedIndex === indexStr ? (
                  <>
                    <Check size={12} className="text-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span className="text-[10px]">Copy</span>
                  </>
                )}
              </button>
            </div>
            {/* Output Lines */}
            <div className="p-4 overflow-x-auto leading-relaxed max-h-[500px]">
              <pre className="text-slate-300 font-mono text-xs">
                <code>
                  {codeSnippet.map((codeLine, lineIdx) => (
                    <div key={lineIdx} className="hover:bg-slate-900/40 px-1 py-0.5 rounded transition-colors flex">
                      <span className="text-slate-600 mr-4 select-none w-5 text-right font-mono">{lineIdx + 1}</span>
                      <span className="flex-1">{tokenizeLine(codeLine, currentLang)}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        );
        codeSnippet = [];
        codeLang = '';
      } else {
        // Open code block
        inCodeBlock = true;
        codeLang = line.trim().slice(3).trim();
        // Flush lists or tables if in them
        flushList();
        flushTable();
      }
      continue;
    }

    if (inCodeBlock) {
      codeSnippet.push(line);
      continue;
    }

    // Handle tables (lines starting with | and contains |)
    if (line.trim().startsWith('|')) {
      if (!inTable) {
        inTable = true;
        flushList();
        // Parse headers
        const cols = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        tableHeaders = cols;
      } else {
        // Check if it is a separator line (e.g. | :--- | ---: |)
        if (line.includes('---')) {
          continue; // skip separator row
        }
        const cols = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
        if (cols.length > 0) {
          tableRows.push(cols);
        }
      }
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Handle unordered and ordered lists
    const isUnordered = line.trim().startsWith('- ') || line.trim().startsWith('* ');
    const isOrdered = /^\d+\.\s+/.test(line.trim());
    
    if (isUnordered || isOrdered) {
      flushTable();
      const currentType = isOrdered ? 'ol' : 'ul';
      if (!inList) {
        inList = true;
        listType = currentType;
      } else if (listType !== currentType) {
        flushList();
        inList = true;
        listType = currentType;
      }
      
      const cleanLine = isOrdered 
        ? line.trim().replace(/^\d+\.\s+/, '')
        : line.trim().slice(2);
        
      listItems.push(cleanLine);
      continue;
    } else if (inList) {
      flushList();
    }

    // Blockquotes
    if (line.trim().startsWith('>')) {
      flushList();
      flushTable();
      const text = line.trim().slice(1).trim();
      elements.push(
        <div key={`quote-${keyCounter++}`} className="my-6 border-l-4 border-violet-500 bg-slate-900/30 p-5 rounded-r-xl relative overflow-hidden backdrop-blur-sm shadow-md">
          <div className="absolute top-2 right-4 text-violet-500/10 font-serif text-8xl leading-none pointer-events-none select-none">“</div>
          <p className="text-slate-200 italic font-medium leading-relaxed relative z-10 text-sm md:text-base">
            {renderFormattedText(text)}
          </p>
        </div>
      );
      continue;
    }

    // H1 Headings (#)
    if (line.trim().startsWith('# ')) {
      const headingText = line.trim().slice(2);
      elements.push(
        <h1 key={`h1-${keyCounter++}`} className="text-2xl md:text-3.5xl font-extrabold text-white mt-10 mb-4 tracking-tight leading-tight selection:bg-violet-500/30">
          {renderFormattedText(headingText)}
        </h1>
      );
      continue;
    }

    // H2 Headings (##)
    if (line.trim().startsWith('## ')) {
      const headingText = line.trim().slice(3);
      elements.push(
        <h2 key={`h2-${keyCounter++}`} className="text-xl md:text-2xl font-bold text-slate-100 mt-8 mb-3 tracking-tight border-b border-indigo-950/40 pb-2 selection:bg-violet-500/30">
          {renderFormattedText(headingText)}
        </h2>
      );
      continue;
    }

    // H3 Headings (###)
    if (line.trim().startsWith('### ')) {
      const headingText = line.trim().slice(4);
      elements.push(
        <h3 key={`h3-${keyCounter++}`} className="text-lg md:text-xl font-bold text-violet-300 mt-6 mb-2 tracking-tight selection:bg-violet-500/30">
          {renderFormattedText(headingText)}
        </h3>
      );
      continue;
    }

    // Horizontal Rule (---)
    if (line.trim() === '---') {
      elements.push(
        <hr key={`hr-${keyCounter++}`} className="my-8 border-indigo-950/50" />
      );
      continue;
    }

    // Standard Paragraph
    if (line.trim() !== '') {
      elements.push(
        <p key={`p-${keyCounter++}`} className="text-slate-300 text-sm md:text-base leading-relaxed md:leading-loose mb-5 font-sans break-words selection:bg-violet-500/30">
          {renderFormattedText(line)}
        </p>
      );
    }
  }

  // Final flush to catch hanging elements at file terminate
  flushList();
  flushTable();

  return <div className="space-y-1">{elements}</div>;
}
