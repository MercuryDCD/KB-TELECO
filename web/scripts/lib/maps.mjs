import { normalizeWikilinkTarget, slugifyHeading } from "./utils.mjs";

export function parseMapBlocks(body, concepts) {
  const blocks = [];
  const orderedSlugs = [];
  const seenSlugs = new Set();

  const lines = body.split(/\r?\n/);
  let currentBlock = null;

  for (const line of lines) {
    const h2 = /^##\s+(.+)$/.exec(line.trim());
    if (h2) {
      currentBlock = {
        id: slugifyHeading(h2[1]),
        title: h2[1].trim(),
        description: "",
        items: [],
      };
      blocks.push(currentBlock);
      continue;
    }

    if (!currentBlock) continue;

    const itemMatch = /^-\s+\[\[([^\]]+)\]\](?:\s+[—-]\s+(.*))?$/.exec(line.trim());
    if (itemMatch) {
      const parsed = normalizeWikilinkTarget(itemMatch[1]);
      const concept = concepts[parsed.slug];
      if (concept) {
        currentBlock.items.push({
          slug: parsed.slug,
          title: concept.title,
          area: concept.area,
          subarea: concept.subarea || "",
          areas: concept.areas,
          description: (itemMatch[2] || concept.summary || "").trim(),
        });
        if (!seenSlugs.has(parsed.slug)) {
          seenSlugs.add(parsed.slug);
          orderedSlugs.push(parsed.slug);
        }
      }
      continue;
    }

    if (!currentBlock.description && line.trim() && !line.trim().startsWith("#")) {
      currentBlock.description = line
        .trim()
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1");
    }
  }

  return { blocks, orderedSlugs };
}

function topoSortGroup(list, concepts) {
  const inGroup = new Set(list.map((c) => c.slug));
  const inDegree = new Map(list.map((c) => [c.slug, 0]));
  const dependents = new Map(list.map((c) => [c.slug, []]));

  for (const c of list) {
    for (const prereq of c.prerequisites) {
      if (inGroup.has(prereq) && prereq !== c.slug) {
        inDegree.set(c.slug, (inDegree.get(c.slug) || 0) + 1);
        dependents.get(prereq).push(c.slug);
      }
    }
  }

  const ready = list
    .filter((c) => inDegree.get(c.slug) === 0)
    .sort((a, b) => a.title.localeCompare(b.title));
  const orderedSlugs = [];

  while (ready.length > 0) {
    const current = ready.shift();
    orderedSlugs.push(current.slug);
    for (const depSlug of dependents.get(current.slug) || []) {
      const nextDeg = (inDegree.get(depSlug) || 0) - 1;
      inDegree.set(depSlug, nextDeg);
      if (nextDeg === 0) {
        ready.push(concepts[depSlug]);
        ready.sort((a, b) => a.title.localeCompare(b.title));
      }
    }
  }

  if (orderedSlugs.length < list.length) {
    const remaining = list
      .filter((c) => !orderedSlugs.includes(c.slug))
      .sort((a, b) => a.title.localeCompare(b.title));
    for (const c of remaining) orderedSlugs.push(c.slug);
  }

  return orderedSlugs;
}

export function topologicalOrderByArea(concepts, areaMeta = {}) {
  const primaryByArea = new Map();
  const secondaryByArea = new Map();

  for (const c of Object.values(concepts)) {
    if (!primaryByArea.has(c.area)) primaryByArea.set(c.area, []);
    primaryByArea.get(c.area).push(c);

    for (const areaId of c.areas || [c.area]) {
      if (areaId === c.area) continue;
      if (!secondaryByArea.has(areaId)) secondaryByArea.set(areaId, []);
      secondaryByArea.get(areaId).push(c);
    }
  }

  const allAreaIds = new Set([...primaryByArea.keys(), ...secondaryByArea.keys()]);
  const orderedAreas = [];

  for (const area of allAreaIds) {
    const primaryList = primaryByArea.get(area) || [];
    const secondaryList = secondaryByArea.get(area) || [];
    const meta = areaMeta[area] || { label: area, color: "#94a3b8", order: 99 };

    orderedAreas.push({
      area,
      label: meta.label,
      color: meta.color,
      order: meta.order,
      orderedSlugs: topoSortGroup(primaryList, concepts),
      secondarySlugs: topoSortGroup(secondaryList, concepts),
    });
  }

  return orderedAreas
    .sort((a, b) => a.order - b.order || a.area.localeCompare(b.area))
    .map(({ order: _o, ...rest }) => rest);
}
