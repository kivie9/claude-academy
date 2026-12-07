import type { CheatSheetItem, CourseCheatSheet } from '../types/academy';

export function isCodeLikeTerm(term: string): boolean {
  return (
    term.startsWith('/') ||
    term.includes('.md') ||
    term.includes('.json') ||
    term.includes('()') ||
    /^[a-z0-9_.-]+$/.test(term)
  );
}

export function formatCheatSheetMarkdown(
  courseCode: string,
  courseTitle: string,
  cheatSheet: CourseCheatSheet
): string {
  const lines: string[] = [
    `# Cheat Sheet · ${courseCode} ${courseTitle}`,
    '',
    cheatSheet.summaryVi,
    '',
  ];
  for (const grp of cheatSheet.groups) {
    lines.push(`## ${grp.titleVi}${grp.titleEn ? ` (${grp.titleEn})` : ''}`);
    lines.push('');
    for (const it of grp.items) {
      const viPart = it.termVi && it.termVi !== it.term ? ` — *${it.termVi}*` : '';
      const lessonPart =
        it.sectionIndex != null && it.lessonIndex != null
          ? ` (Bài ${it.sectionIndex}.${it.lessonIndex})`
          : '';
      lines.push(`- **${it.term}**${viPart}: ${it.summaryVi}${lessonPart}`);
    }
    lines.push('');
  }
  return lines.join('\n').trim();
}

export function matchesCheatSheetItem(item: CheatSheetItem, q: string): boolean {
  if (!q) return true;
  const hay = `${item.term} ${item.termVi || ''} ${item.summaryVi} ${item.lessonTitle || ''} ${item.lessonTitleVi || ''}`.toLowerCase();
  return hay.includes(q);
}
