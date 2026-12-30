import React from 'react';

type TokenKind =
  | 'plain'
  | 'comment'
  | 'string'
  | 'keyword'
  | 'number'
  | 'key'
  | 'func'
  | 'punct';

interface Token {
  kind: TokenKind;
  text: string;
}

const TOKEN_COLOR_VAR: Record<TokenKind, string | undefined> = {
  plain: undefined,
  comment: 'var(--syn-comment)',
  string: 'var(--syn-string)',
  keyword: 'var(--syn-keyword)',
  number: 'var(--syn-number)',
  key: 'var(--syn-key)',
  func: 'var(--syn-func)',
  punct: 'var(--ink-muted)',
};

const KEYWORDS_BY_LANG: Record<string, Set<string>> = {
  python: new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
    'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
    'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
    'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
  ]),
  typescript: new Set([
    'as', 'async', 'await', 'boolean', 'break', 'case', 'catch', 'class',
    'const', 'continue', 'default', 'do', 'else', 'enum', 'export', 'extends',
    'false', 'finally', 'for', 'from', 'function', 'if', 'implements', 'import',
    'in', 'instanceof', 'interface', 'let', 'new', 'null', 'number', 'of',
    'private', 'public', 'readonly', 'return', 'static', 'string', 'switch',
    'throw', 'true', 'try', 'type', 'typeof', 'undefined', 'var', 'void', 'while',
  ]),
  bash: new Set([
    'if', 'then', 'else', 'elif', 'fi', 'for', 'in', 'do', 'done', 'case',
    'esac', 'while', 'until', 'function', 'return', 'exit', 'export', 'local',
    'true', 'false', 'echo', 'printf', 'cat', 'grep', 'sed', 'awk', 'jq', 'git',
  ]),
  json: new Set(['true', 'false', 'null']),
  yaml: new Set(['true', 'false', 'null', 'on', 'off']),
};

export function normalizeLanguage(lang?: string, code?: string): string {
  const raw = (lang || '').trim().toLowerCase();
  if (raw === 'py') return 'python';
  if (raw === 'ts' || raw === 'tsx' || raw === 'js' || raw === 'jsx' || raw === 'javascript') {
    return 'typescript';
  }
  if (raw === 'sh' || raw === 'shell' || raw === 'zsh') return 'bash';
  if (raw === 'yml') return 'yaml';
  if (raw === 'md') return 'markdown';
  if (raw) return raw;

  const sample = (code || '').trim();
  if (!sample) return '';
  if ((sample.startsWith('{') || sample.startsWith('[')) && /"[^"]+"\s*:/.test(sample)) {
    return 'json';
  }
  if (sample.startsWith('#!/bin/bash') || sample.startsWith('#!/usr/bin/env bash')) {
    return 'bash';
  }
  if (/^(import |from |def |class |with |for .+ in )/m.test(sample)) {
    return 'python';
  }
  if (/^(const |let |interface |type |export |async function )/m.test(sample)) {
    return 'typescript';
  }
  if (/^[a-zA-Z0-9_-]+:\s+/m.test(sample) && !sample.startsWith('{')) {
    return 'yaml';
  }
  return '';
}

function tokenizeLine(line: string, lang: string): Token[] {
  if (!line) return [{ kind: 'plain', text: '' }];

  // Markdown headings / bullets
  if (lang === 'markdown') {
    if (/^#{1,6}\s/.test(line)) return [{ kind: 'keyword', text: line }];
    if (/^\s*[-*]\s/.test(line)) {
      const m = line.match(/^(\s*[-*]\s)(.*)$/);
      if (m) {
        return [
          { kind: 'punct', text: m[1] },
          { kind: 'plain', text: m[2] },
        ];
      }
    }
    return [{ kind: 'plain', text: line }];
  }

  // YAML key: value lines
  if (lang === 'yaml') {
    const commentIdx = line.indexOf('#');
    const main = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const comment = commentIdx >= 0 ? line.slice(commentIdx) : '';
    const tokens: Token[] = [];
    const kv = main.match(/^(\s*(?:-\s+)?)([A-Za-z0-9_.-]+)(:)(\s*)(.*)$/);
    if (kv) {
      if (kv[1]) tokens.push({ kind: 'punct', text: kv[1] });
      tokens.push({ kind: 'key', text: kv[2] });
      tokens.push({ kind: 'punct', text: kv[3] });
      if (kv[4]) tokens.push({ kind: 'plain', text: kv[4] });
      if (kv[5]) {
        const val = kv[5];
        if (KEYWORDS_BY_LANG.yaml.has(val)) tokens.push({ kind: 'keyword', text: val });
        else if (/^-?\d+(?:\.\d+)?$/.test(val)) tokens.push({ kind: 'number', text: val });
        else tokens.push({ kind: 'string', text: val });
      }
    } else if (main) {
      tokens.push({ kind: 'plain', text: main });
    }
    if (comment) tokens.push({ kind: 'comment', text: comment });
    return tokens;
  }

  const keywords = KEYWORDS_BY_LANG[lang] || new Set<string>();
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Comments
    if ((lang === 'python' || lang === 'bash') && ch === '#') {
      tokens.push({ kind: 'comment', text: line.slice(i) });
      break;
    }
    if (lang === 'typescript' && ch === '/' && line[i + 1] === '/') {
      tokens.push({ kind: 'comment', text: line.slice(i) });
      break;
    }

    // Strings ('...' or "..." or `...`)
    if (ch === '"' || ch === "'" || (lang === 'typescript' && ch === '`')) {
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      const strText = line.slice(i, j);
      // JSON property key detection
      const after = line.slice(j).trimStart();
      if (lang === 'json' && quote === '"' && after.startsWith(':')) {
        tokens.push({ kind: 'key', text: strText });
      } else {
        tokens.push({ kind: 'string', text: strText });
      }
      i = j;
      continue;
    }

    // Numbers
    if (/\d/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[\d._]/.test(line[j])) j++;
      tokens.push({ kind: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords / function calls
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_$-]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (keywords.has(word)) {
        tokens.push({ kind: 'keyword', text: word });
      } else if (line[j] === '(') {
        tokens.push({ kind: 'func', text: word });
      } else {
        tokens.push({ kind: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Punctuation
    if (/[{}[\]().,:;+-=<>!&|*/]/.test(ch)) {
      tokens.push({ kind: 'punct', text: ch });
      i++;
      continue;
    }

    // Whitespace / other
    let j = i;
    while (j < line.length && !/["'`#\dA-Za-z_${}[\]().,:;+-=<>!&|*/]/.test(line[j])) {
      j++;
    }
    if (j === i) j = i + 1;
    tokens.push({ kind: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

export const SyntaxHighlightedCode: React.FC<{ code: string; language?: string }> = React.memo(
  ({ code, language }) => {
    const norm = normalizeLanguage(language, code);
    if (!norm || norm === 'text' || norm === 'txt') {
      return <code>{code}</code>;
    }

    const lines = code.split('\n');
    return (
      <code>
        {lines.map((ln, lineIdx) => {
          const toks = tokenizeLine(ln, norm);
          return (
            <React.Fragment key={lineIdx}>
              {toks.map((tok, tokIdx) => {
                const color = TOKEN_COLOR_VAR[tok.kind];
                return color ? (
                  <span key={tokIdx} style={{ color }}>
                    {tok.text}
                  </span>
                ) : (
                  <React.Fragment key={tokIdx}>{tok.text}</React.Fragment>
                );
              })}
              {lineIdx < lines.length - 1 ? '\n' : null}
            </React.Fragment>
          );
        })}
      </code>
    );
  }
);
