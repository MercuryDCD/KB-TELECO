export function buildGraphAndBacklinks(concepts, maps = {}, mapOrder = Object.keys(maps)) {
  const edges = [];
  const edgeKeys = new Set();

  const mapsByConcept = new Map();
  const orderedMapSlugs = mapOrder.length > 0 ? mapOrder : Object.keys(maps);
  for (const mapSlug of orderedMapSlugs) {
    const mapEntry = maps[mapSlug];
    if (!mapEntry || !Array.isArray(mapEntry.orderedSlugs)) continue;
    for (const conceptSlug of mapEntry.orderedSlugs) {
      if (!mapsByConcept.has(conceptSlug)) mapsByConcept.set(conceptSlug, []);
      const list = mapsByConcept.get(conceptSlug);
      if (!list.includes(mapSlug)) list.push(mapSlug);
    }
  }

  for (const concept of Object.values(concepts)) {
    for (const prereq of concept.prerequisites) {
      const key = `${prereq}->${concept.slug}`;
      edgeKeys.add(key);
      edges.push({ source: prereq, target: concept.slug, type: "prerequisite" });
      if (concepts[prereq]) {
        concepts[prereq].backlinks.push({
          slug: concept.slug,
          title: concept.title,
          area: concept.area,
          subarea: concept.subarea || "",
          areas: concept.areas,
          relation: "prerequisite",
        });
      }
    }
  }

  for (const concept of Object.values(concepts)) {
    for (const target of concept.outgoingLinks) {
      if (!concepts[target]) continue;
      const forwardKey = `${concept.slug}->${target}`;
      const prereqReverseKey = `${target}->${concept.slug}`;
      if (!edgeKeys.has(forwardKey) && !edgeKeys.has(prereqReverseKey)) {
        edgeKeys.add(forwardKey);
        edges.push({ source: concept.slug, target, type: "link" });
      }
      const alreadyBacklinked = concepts[target].backlinks.some((b) => b.slug === concept.slug);
      if (!alreadyBacklinked) {
        concepts[target].backlinks.push({
          slug: concept.slug,
          title: concept.title,
          area: concept.area,
          subarea: concept.subarea || "",
          areas: concept.areas,
          relation: "link",
        });
      }
    }
  }

  for (const concept of Object.values(concepts)) {
    concept.backlinks.sort((a, b) => {
      if (a.relation !== b.relation) return a.relation === "prerequisite" ? -1 : 1;
      return a.title.localeCompare(b.title);
    });
  }

  const degreeMap = new Map(Object.keys(concepts).map((s) => [s, 0]));
  for (const edge of edges) {
    degreeMap.set(edge.source, (degreeMap.get(edge.source) || 0) + 1);
    degreeMap.set(edge.target, (degreeMap.get(edge.target) || 0) + 1);
  }

  const nodes = Object.values(concepts)
    .map((c) => ({
      slug: c.slug,
      title: c.title,
      area: c.area,
      subarea: c.subarea || "",
      areas: c.areas,
      status: c.status,
      sources: Array.isArray(c.sources) ? c.sources : [],
      maps: mapsByConcept.get(c.slug) || [],
      degree: degreeMap.get(c.slug) || 0,
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  return { nodes, edges };
}
