const ENTERPRISE_LONG_SLUG =
  'deploying-claude-enterprise-with-confidence-the-five-decisions-that-shape-your-rollout';
const ENTERPRISE_SHORT_SLUG = 'deploying-claude-enterprise-with-confidence';

function registerSlugAlias(map, slug, id) {
  if (!map.has(slug)) map.set(slug, []);
  const arr = map.get(slug);
  if (!arr.includes(id)) arr.push(id);
}

export function buildTaxonomyLookup(rawTaxonomy) {
  const courseCertsBySlug = new Map();
  const courseRolesBySlug = new Map();

  for (const cert of rawTaxonomy.certifications || []) {
    for (const ref of cert.courses || []) {
      registerSlugAlias(courseCertsBySlug, ref.slug, cert.id);
      if (ref.slug === ENTERPRISE_LONG_SLUG) {
        registerSlugAlias(courseCertsBySlug, ENTERPRISE_SHORT_SLUG, cert.id);
      }
    }
  }

  for (const role of rawTaxonomy.roles || []) {
    for (const ref of role.courses || []) {
      registerSlugAlias(courseRolesBySlug, ref.slug, role.id);
      if (ref.slug === ENTERPRISE_LONG_SLUG) {
        registerSlugAlias(courseRolesBySlug, ENTERPRISE_SHORT_SLUG, role.id);
      }
    }
  }

  return { courseCertsBySlug, courseRolesBySlug };
}

export function buildTaxonomyOutput(rawTaxonomy, catalogCourses) {
  const courseBySlug = new Map(catalogCourses.map((c) => [c.slug, c]));
  if (courseBySlug.has(ENTERPRISE_SHORT_SLUG)) {
    courseBySlug.set(ENTERPRISE_LONG_SLUG, courseBySlug.get(ENTERPRISE_SHORT_SLUG));
  }

  const resolveTrackCourses = (refs) =>
    (refs || [])
      .map((ref) => {
        const c = courseBySlug.get(ref.slug);
        if (!c) return null;
        return {
          courseId: c.id,
          code: c.code,
          slug: c.slug,
          title: c.title,
          titleVi: c.titleVi || '',
          isPartner: Boolean(c.isPartner),
        };
      })
      .filter(Boolean);

  const cleanTaxonomyDesc = (desc) => (desc && desc !== 'Header Navigation' ? desc : '');

  const certifications = (rawTaxonomy.certifications || []).map((cert) => {
    const courses = resolveTrackCourses(cert.courses);
    return {
      id: cert.id,
      title: cert.title,
      titleVi: cert.title_vi || cert.title,
      role: cert.role,
      level: cert.level,
      url: cert.url,
      examUrl: cert.exam_url || null,
      description: cleanTaxonomyDesc(cert.description),
      descriptionVi: cert.description_vi || '',
      courseCount: courses.length,
      courses,
    };
  });

  const roles = (rawTaxonomy.roles || []).map((role) => {
    const courses = resolveTrackCourses(role.courses);
    return {
      id: role.id,
      title: role.title,
      titleVi: role.title_vi || role.title,
      url: role.url,
      description: cleanTaxonomyDesc(role.description),
      descriptionVi: role.description_vi || '',
      targetCertifications: Array.isArray(role.target_certifications)
        ? role.target_certifications
        : [],
      courseCount: courses.length,
      courses,
    };
  });

  const roleGuides = (rawTaxonomy.role_guides || []).map((g) => ({
    id: g.id,
    title: g.title,
    titleVi: g.title_vi || g.title,
    url: g.url,
    recommendedRole: g.recommended_role,
    descriptionVi: g.description_vi || '',
  }));

  return { certifications, roles, roleGuides };
}
