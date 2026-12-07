import fs from 'node:fs';

export function normalizeCourseCheatSheet(cheatSheetPath, courseId, lessonBySlug, lessonKeywordsMap) {
  if (!fs.existsSync(cheatSheetPath)) {
    return { cheatSheet: null, cheatSheetTerms: [], totalItems: 0 };
  }

  const rawCs = JSON.parse(fs.readFileSync(cheatSheetPath, 'utf8'));
  const summaryVi = typeof rawCs.summaryVi === 'string' ? rawCs.summaryVi.trim() : '';
  const highlights = Array.isArray(rawCs.highlights)
    ? rawCs.highlights
        .map((h) => (typeof h === 'string' ? h.trim() : ''))
        .filter(Boolean)
        .slice(0, 5)
    : [];
  const termSet = new Set();
  const groups = [];
  let totalItems = 0;

  for (const grp of Array.isArray(rawCs.groups) ? rawCs.groups : []) {
    const titleVi = typeof grp.titleVi === 'string' ? grp.titleVi.trim() : '';
    const titleEn = typeof grp.titleEn === 'string' ? grp.titleEn.trim() : '';
    const items = [];
    for (const it of Array.isArray(grp.items) ? grp.items : []) {
      const term = typeof it.term === 'string' ? it.term.trim() : '';
      const itemSummaryVi = typeof it.summaryVi === 'string' ? it.summaryVi.trim() : '';
      if (!term || !itemSummaryVi) continue;
      const termVi = typeof it.termVi === 'string' ? it.termVi.trim() : '';
      let lessonSlug = typeof it.lessonSlug === 'string' ? it.lessonSlug.trim() : '';
      let lessonMeta = null;
      if (lessonSlug) {
        if (lessonBySlug.has(lessonSlug)) {
          lessonMeta = lessonBySlug.get(lessonSlug);
          if (!lessonKeywordsMap.has(lessonSlug)) {
            lessonKeywordsMap.set(lessonSlug, new Set());
          }
          const kwSet = lessonKeywordsMap.get(lessonSlug);
          kwSet.add(term);
          if (termVi && termVi !== term) kwSet.add(termVi);
        } else {
          console.warn(
            `[build-data] Warning: invalid lessonSlug "${lessonSlug}" in ${courseId}/cheatsheet.json`
          );
          lessonSlug = '';
        }
      }
      termSet.add(term);
      if (termVi && termVi !== term) termSet.add(termVi);
      totalItems++;
      items.push({
        term,
        ...(termVi ? { termVi } : {}),
        summaryVi: itemSummaryVi,
        ...(lessonSlug && lessonMeta
          ? {
              lessonSlug,
              lessonTitle: lessonMeta.title,
              lessonTitleVi: lessonMeta.titleVi,
              sectionIndex: lessonMeta.sectionIndex,
              lessonIndex: lessonMeta.lessonIndex,
            }
          : {}),
      });
    }
    if (items.length > 0) {
      groups.push({
        titleVi: titleVi || titleEn || 'Từ khóa chính',
        ...(titleEn ? { titleEn } : {}),
        items,
      });
    }
  }

  if (totalItems === 0) {
    return { cheatSheet: null, cheatSheetTerms: [], totalItems: 0 };
  }

  return {
    cheatSheet: { summaryVi, highlights, totalItems, groups },
    cheatSheetTerms: Array.from(termSet),
    totalItems,
  };
}
