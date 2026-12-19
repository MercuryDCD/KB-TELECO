import { describe, expect, it } from "vitest";
import { DEFAULT_GRAPH_SETTINGS } from "../../../store/useGraphSettings";
import {
  drawGraphFrame,
  resolveAreaLabelPlacements,
  shouldIncludeSecondaryInHulls,
  wrapLabelLines,
  type AreaLabelInput,
} from "../graphDraw";
import {
  applyAreaOverrides,
  buildSegmentationCommunities,
  computeAncestralPrereqSubgraph,
  computeAreaAnchors,
  computeEgocentricGraphInfo,
  computeFitTransform,
  computeLinkDistance,
  computeLinkStrength,
  computeLocalSubgraph,
  computeNodeTargetAnchor,
  computeSubareaOffsets,
  countGroupRuleMatches,
  createClusterReturnForce,
  getEgocentricRingRadius,
  getNodeCommunityIds,
  matchesGraphQuery,
  reconcileSimNodes,
  resolveNodeGroupMatch,
  seedEgocentricNodes,
  stepTransformLerp,
  UNMAPPED_SUBJECT_ID,
  zoomTransformAround,
  type SimNode,
} from "../graphLayout";

function makeRectHull(cx: number, cy: number, rx: number, ry: number) {
  return [
    { x: cx - rx, y: cy - ry },
    { x: cx + rx, y: cy - ry },
    { x: cx + rx, y: cy + ry },
    { x: cx - rx, y: cy + ry },
  ];
}

function boxesTouchOrOverlap(
  a: { x1: number; y1: number; x2: number; y2: number },
  b: { x1: number; y1: number; x2: number; y2: number },
  minGapX = 0,
  minGapY = 0
): boolean {
  const ox = Math.min(a.x2 + minGapX / 2, b.x2 + minGapX / 2) - Math.max(a.x1 - minGapX / 2, b.x1 - minGapX / 2);
  const oy = Math.min(a.y2 + minGapY / 2, b.y2 + minGapY / 2) - Math.max(a.y1 - minGapY / 2, b.y1 - minGapY / 2);
  return ox > 0 && oy > 0;
}

describe("resolveAreaLabelPlacements", () => {
  it("places a single hull label cleanly above its hull", () => {
    const items: AreaLabelInput[] = [
      {
        id: "math-stats",
        hullScreen: makeRectHull(200, 200, 80, 60),
        centroidScreen: { x: 200, y: 200 },
        width: 120,
        height: 16,
      },
    ];
    const [placed] = resolveAreaLabelPlacements(items);
    expect(placed.cx).toBeCloseTo(200, 1);
    expect(placed.cy).toBeLessThan(140);
  });

  it("separates labels cleanly when two subareas overlap heavily or share the same center", () => {
    const items: AreaLabelInput[] = [
      {
        id: "logic-kr",
        hullScreen: makeRectHull(300, 260, 110, 80),
        centroidScreen: { x: 300, y: 260 },
        width: 185,
        height: 16,
      },
      {
        id: "ml-dl",
        hullScreen: makeRectHull(305, 265, 105, 78),
        centroidScreen: { x: 305, y: 265 },
        width: 135,
        height: 16,
      },
    ];

    const placed = resolveAreaLabelPlacements(items, 18, 12);
    expect(placed).toHaveLength(2);
    expect(boxesTouchOrOverlap(placed[0].box, placed[1].box, 16, 10)).toBe(false);
  });

  it("prevents crowding across 4 closely overlapping subareas", () => {
    const items: AreaLabelInput[] = [
      {
        id: "math-stats",
        hullScreen: makeRectHull(280, 220, 95, 75),
        centroidScreen: { x: 280, y: 220 },
        width: 120,
        height: 16,
      },
      {
        id: "ml-dl",
        hullScreen: makeRectHull(320, 235, 95, 75),
        centroidScreen: { x: 320, y: 235 },
        width: 130,
        height: 16,
      },
      {
        id: "logic-kr",
        hullScreen: makeRectHull(295, 255, 100, 75),
        centroidScreen: { x: 295, y: 255 },
        width: 185,
        height: 16,
      },
      {
        id: "systems",
        hullScreen: makeRectHull(310, 210, 90, 70),
        centroidScreen: { x: 310, y: 210 },
        width: 155,
        height: 16,
      },
    ];

    const placed = resolveAreaLabelPlacements(items, 18, 12);
    expect(placed).toHaveLength(4);
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        expect(boxesTouchOrOverlap(placed[i].box, placed[j].box, 16, 10)).toBe(false);
      }
    }
  });
});

describe("applyAreaOverrides and computeAreaAnchors", () => {
  it("applies custom labels, colors, and hull visibility overrides", () => {
    const base = [
      { area: "math-stats", label: "Math & Statistics", color: "#38bdf8", orderedSlugs: [], secondarySlugs: [] },
      { area: "ml-dl", label: "ML & Deep Learning", color: "#34d399", orderedSlugs: [], secondarySlugs: [] },
    ];
    const effective = applyAreaOverrides(base, {
      "math-stats": { label: "Math", color: "#f59e0b", showHull: false },
    });

    expect(effective[0]).toMatchObject({ label: "Math", color: "#f59e0b", showHull: false });
    expect(effective[1]).toMatchObject({ label: "ML & Deep Learning", color: "#34d399", showHull: true });
    expect(base[0].label).toBe("Math & Statistics");
  });

  it("scales anchor ring radius with custom spread", () => {
    const base = [
      { area: "a", label: "A", color: "#111111", orderedSlugs: [], secondarySlugs: [] },
      { area: "b", label: "B", color: "#222222", orderedSlugs: [], secondarySlugs: [] },
    ];
    const nodes = [
      { slug: "n1", title: "N1", area: "a", areas: ["a"], status: "seed" as const, degree: 1 },
      { slug: "n2", title: "N2", area: "b", areas: ["b"], status: "seed" as const, degree: 1 },
    ];

    const tight = computeAreaAnchors(base, nodes, false, 80);
    const wide = computeAreaAnchors(base, nodes, false, 240);

    const tightDist = Math.hypot(
      tight.get("a")!.x - tight.get("b")!.x,
      tight.get("a")!.y - tight.get("b")!.y
    );
    const wideDist = Math.hypot(
      wide.get("a")!.x - wide.get("b")!.x,
      wide.get("a")!.y - wide.get("b")!.y
    );
    expect(wideDist).toBeCloseTo(tightDist * 3, 2);
  });

  it("places heterogeneous communities organically rather than on a uniform regular polygon", () => {
    const sixAreas = ["a", "b", "c", "d", "e", "f"].map((area) => ({
      area,
      label: area.toUpperCase(),
      color: "#38bdf8",
      orderedSlugs: [],
      secondarySlugs: [],
    }));
    const unevenNodes = [
      ...Array.from({ length: 12 }, (_, i) => ({
        slug: `a-${i}`,
        title: `A${i}`,
        area: "a",
        subarea: i < 6 ? "sub-1" : "sub-2",
        areas: ["a"],
        status: "seed" as const,
        degree: 3,
      })),
      ...["b", "c", "d", "e", "f"].map((area) => ({
        slug: `${area}-0`,
        title: area.toUpperCase(),
        area,
        subarea: "only",
        areas: [area],
        status: "seed" as const,
        degree: 2,
      })),
    ];

    const anchors = computeAreaAnchors(sixAreas, unevenNodes, false, 280, "area");
    const radii = sixAreas.map((g) => Math.hypot(anchors.get(g.area)!.x, anchors.get(g.area)!.y));
    const minR = Math.min(...radii);
    const maxR = Math.max(...radii);
    expect(maxR - minR).toBeGreaterThan(20);

    const subOffsets = computeSubareaOffsets(unevenNodes, anchors, 280, "area");
    const t1 = computeNodeTargetAnchor(unevenNodes[0], anchors, "area", subOffsets);
    const t2 = computeNodeTargetAnchor(unevenNodes[7], anchors, "area", subOffsets);
    expect(Math.hypot(t1.x - t2.x, t1.y - t2.y)).toBeGreaterThan(80);
  });

  it("scales link distances and strengths across subareas, areas, and cross-area bridges", () => {
    const aSub1 = { area: "ml-dl", subarea: "neural", areas: ["ml-dl"], status: "seed" as const, degree: 4 };
    const bSub1 = { area: "ml-dl", subarea: "neural", areas: ["ml-dl"], status: "seed" as const, degree: 4 };
    const cSub2 = { area: "ml-dl", subarea: "foundations", areas: ["ml-dl"], status: "seed" as const, degree: 4 };
    const dBridge = { area: "math-stats", subarea: "opt", areas: ["math-stats", "ml-dl"], status: "seed" as const, degree: 4 };
    const eOther = { area: "logic-kr", subarea: "fol", areas: ["logic-kr"], status: "seed" as const, degree: 4 };

    const dSameSub = computeLinkDistance(aSub1, bSub1, 140, false, "area");
    const dSameArea = computeLinkDistance(aSub1, cSub2, 140, false, "area");
    const dBridgeDist = computeLinkDistance(aSub1, dBridge, 140, false, "area");
    const dCross = computeLinkDistance(aSub1, eOther, 140, false, "area");

    expect(dSameSub).toBeLessThan(dSameArea);
    expect(dSameArea).toBeLessThan(dBridgeDist);
    expect(dBridgeDist).toBeLessThan(dCross);

    const sSameSub = computeLinkStrength(aSub1, bSub1, "link", 0.6, false, "area");
    const sCross = computeLinkStrength(aSub1, eOther, "link", 0.6, false, "area");
    expect(sSameSub).toBeGreaterThan(sCross);
  });
});

describe("camera fit, lerp, and node reconciliation", () => {
  it("computes a centered fit transform within zoom bounds", () => {
    const fit = computeFitTransform(
      [
        { x: -100, y: -50, r: 10 },
        { x: 300, y: 150, r: 10 },
      ],
      800,
      600,
      { padding: 40, minScale: 0.25, maxScale: 1.5 }
    );
    const centerScreenX = 100 * fit.k + fit.x;
    const centerScreenY = 50 * fit.k + fit.y;
    expect(centerScreenX).toBeCloseTo(400, 1);
    expect(centerScreenY).toBeCloseTo(300, 1);
    expect(fit.k).toBeGreaterThanOrEqual(0.25);
    expect(fit.k).toBeLessThanOrEqual(1.5);
  });

  it("interpolates transform and snaps once within threshold", () => {
    const start = { x: 0, y: 0, k: 1 };
    const target = { x: 100, y: -50, k: 1.5 };
    const mid = stepTransformLerp(start, target, 0.25);
    expect(mid.done).toBe(false);
    expect(mid.next.x).toBeCloseTo(25, 2);
    expect(mid.next.k).toBeCloseTo(1.125, 4);

    const near = stepTransformLerp({ x: 99.9, y: -50.1, k: 1.5005 }, target, 0.25);
    expect(near.done).toBe(true);
    expect(near.next).toEqual(target);
  });

  it("keeps screen focal point stationary when zooming around pointer", () => {
    const base = { x: 200, y: 150, k: 1 };
    const sx = 320;
    const sy = 210;
    const worldXBefore = (sx - base.x) / base.k;
    const worldYBefore = (sy - base.y) / base.k;

    const next = zoomTransformAround(base, sx, sy, 1.8);
    expect((sx - next.x) / next.k).toBeCloseTo(worldXBefore, 5);
    expect((sy - next.y) / next.k).toBeCloseTo(worldYBefore, 5);
  });

  it("preserves existing node coordinates and spawns new neighbors nearby", () => {
    const existing = new Map<string, SimNode>([
      [
        "a",
        {
          slug: "a",
          title: "A",
          area: "math-stats",
          areas: ["math-stats"],
          status: "consolidated",
          degree: 2,
          x: 120,
          y: -80,
          vx: 0.5,
          vy: -0.25,
        },
      ],
    ]);
    const posCache = new Map<string, { x: number; y: number }>();
    const anchors = new Map([["math-stats", { x: -300, y: 300 }]]);

    const nodes = [
      { slug: "a", title: "A", area: "math-stats", areas: ["math-stats"], status: "consolidated" as const, degree: 2 },
      { slug: "b", title: "B", area: "math-stats", areas: ["math-stats"], status: "seed" as const, degree: 1 },
    ];
    const result = reconcileSimNodes(nodes, existing, posCache, anchors, [
      { source: "a", target: "b" },
    ]);

    expect(result[0].x).toBe(120);
    expect(result[0].y).toBe(-80);
    expect(result[0].vx).toBe(0.5);
    expect(Math.hypot((result[1].x ?? 0) - 120, (result[1].y ?? 0) + 80)).toBeLessThan(80);
  });

  it("spawns new nodes near their own anchor when neighbors belong to another community", () => {
    const existing = new Map<string, SimNode>([
      [
        "a",
        {
          slug: "a",
          title: "A",
          area: "ml-dl",
          areas: ["ml-dl"],
          status: "consolidated",
          degree: 2,
          x: 240,
          y: -180,
        },
      ],
    ]);
    const anchors = new Map([
      ["ml-dl", { x: 240, y: -180 }],
      ["math-stats", { x: -300, y: 300 }],
    ]);
    const nodes = [
      { slug: "a", title: "A", area: "ml-dl", areas: ["ml-dl"], status: "consolidated" as const, degree: 2 },
      { slug: "b", title: "B", area: "math-stats", areas: ["math-stats"], status: "seed" as const, degree: 1 },
    ];
    const result = reconcileSimNodes(nodes, existing, new Map(), anchors, [
      { source: "a", target: "b" },
    ]);
    expect(Math.hypot((result[1].x ?? 0) + 300, (result[1].y ?? 0) - 300)).toBeLessThan(80);
  });

  it("ramps cluster return force beyond homeRadius to recover stray nodes", () => {
    const nearNode: SimNode = {
      slug: "near",
      title: "Near",
      area: "a",
      areas: ["a"],
      status: "seed",
      degree: 1,
      x: 20,
      y: 0,
      vx: 0,
      vy: 0,
    };
    const farNode: SimNode = {
      slug: "far",
      title: "Far",
      area: "a",
      areas: ["a"],
      status: "seed",
      degree: 1,
      x: 200,
      y: 0,
      vx: 0,
      vy: 0,
    };
    const force = createClusterReturnForce(
      () => ({ x: 0, y: 0 }),
      () => 0.2,
      36
    );
    force.initialize([nearNode, farNode]);
    force(1);

    // Distance 20 is inside homeRadius (base 0.2 * 20 = 4), whereas 200 gets elastic boost (> 0.2 * 200)
    expect(nearNode.vx).toBeCloseTo(-4, 5);
    expect(-(farNode.vx ?? 0)).toBeGreaterThan(200 * 0.2 * 2);

    const disabledNode: SimNode = { ...farNode, vx: 0, vy: 0 };
    const zeroForce = createClusterReturnForce(() => ({ x: 0, y: 0 }), () => 0, 36);
    zeroForce.initialize([disabledNode]);
    zeroForce(1);
    expect(disabledNode.vx).toBe(0);
  });
});

describe("egocentric local subgraph, roles, and radial seeding", () => {
  const sampleNodes = [
    { slug: "p2", title: "P2", area: "math-stats", areas: ["math-stats"], status: "consolidated" as const, degree: 1 },
    { slug: "p1", title: "P1", area: "math-stats", areas: ["math-stats"], status: "consolidated" as const, degree: 2 },
    { slug: "center", title: "Center", area: "ml-dl", areas: ["ml-dl"], status: "consolidated" as const, degree: 3 },
    { slug: "d1", title: "D1", area: "ml-dl", areas: ["ml-dl"], status: "seed" as const, degree: 2 },
    { slug: "r1", title: "R1", area: "logic-kr", areas: ["logic-kr"], status: "seed" as const, degree: 2 },
    { slug: "r2", title: "R2", area: "systems", areas: ["systems"], status: "seed" as const, degree: 1 },
  ];
  const sampleEdges = [
    { source: "p2", target: "p1", type: "prerequisite" as const },
    { source: "p1", target: "center", type: "prerequisite" as const },
    { source: "center", target: "d1", type: "prerequisite" as const },
    { source: "center", target: "r1", type: "link" as const },
    { source: "r1", target: "r2", type: "link" as const },
  ];

  it("extracts 1-hop/2-hop subgraphs and isolates prerequisite chains cleanly", () => {
    const hop1All = computeLocalSubgraph(sampleNodes, sampleEdges, "center", 1, "all");
    expect(hop1All.nodes.map((n) => n.slug)).toEqual(["p1", "center", "d1", "r1"]);

    const hop2Prereqs = computeLocalSubgraph(sampleNodes, sampleEdges, "center", 2, "prereqs");
    expect(hop2Prereqs.nodes.map((n) => n.slug)).toEqual(["p2", "p1", "center", "d1"]);
    expect(hop2Prereqs.edges.every((e) => e.type === "prerequisite")).toBe(true);
  });

  it("classifies directional roles and seeds prereqs left, dependents right, and 2-hop outer", () => {
    const sub = computeLocalSubgraph(sampleNodes, sampleEdges, "center", 2, "all");
    const ego = computeEgocentricGraphInfo("center", sub.nodes, sub.edges);

    expect(ego.roleBySlug.get("center")).toBe("active");
    expect(ego.roleBySlug.get("p1")).toBe("prerequisite");
    expect(ego.roleBySlug.get("d1")).toBe("dependent");
    expect(ego.roleBySlug.get("r1")).toBe("related");
    expect(ego.roleBySlug.get("p2")).toBe("hop2");
    expect(ego.roleBySlug.get("r2")).toBe("hop2");
    expect(ego.hopBySlug.get("p2")).toBe(2);

    const seeded = seedEgocentricNodes(sub.nodes, sub.edges, "center", ego);
    const bySlug = new Map(seeded.map((n) => [n.slug, n]));

    expect(bySlug.get("center")?.x).toBe(0);
    expect(bySlug.get("center")?.y).toBe(0);
    expect(bySlug.get("p1")!.x!).toBeLessThan(0);
    expect(bySlug.get("d1")!.x!).toBeGreaterThan(0);

    const r1Expected = getEgocentricRingRadius(1, ego.hopCounts.get(1) ?? 0);
    const r2Expected = getEgocentricRingRadius(2, ego.hopCounts.get(1) ?? 0);
    expect(Math.hypot(bySlug.get("p1")!.x!, bySlug.get("p1")!.y!)).toBeCloseTo(r1Expected, 2);
    expect(Math.hypot(bySlug.get("p2")!.x!, bySlug.get("p2")!.y!)).toBeCloseTo(r2Expected, 2);
  });
});

describe("segmentation modes and Obsidian-style group rules", () => {
  const areas = [
    { area: "math-stats", label: "Math & Statistics", color: "#38bdf8", orderedSlugs: [], secondarySlugs: [] },
    { area: "logic-kr", label: "Logic & KR", color: "#a78bfa", orderedSlugs: [], secondarySlugs: [] },
  ];
  const maps = {
    "map-fundamentals-m3": {
      slug: "map-fundamentals-m3",
      title: "Fundamentals M3",
      subject: "Fundamentals of AI & KR — Module 3",
      shortTitle: "Fundamentals · M3",
      subtitle: "Uncertainty",
      semester: "Semester 1",
      period: { year: null, term: 1, periodKey: "T01" },
      category: "period" as const,
      sourceLabel: "fundamentals-m3",
      status: "completed",
      updated: "2026-12-01",
      summary: "",
      blocks: [],
      orderedSlugs: ["bayes", "bridge"],
    },
    "map-languages-m2": {
      slug: "map-languages-m2",
      title: "Languages M2",
      subject: "Languages & Algorithms — Module 2",
      shortTitle: "Languages · M2",
      subtitle: "Prolog & CLP",
      semester: "Semester 1",
      period: { year: null, term: 1, periodKey: "T01" },
      category: "period" as const,
      sourceLabel: "languages-m2",
      status: "completed",
      updated: "2026-12-02",
      summary: "",
      blocks: [],
      orderedSlugs: ["prolog", "bridge"],
    },
  };
  const nodes = [
    {
      slug: "bayes",
      title: "Bayesian Networks",
      area: "logic-kr",
      areas: ["logic-kr"],
      status: "consolidated" as const,
      sources: ["Russell & Norvig", "fundamentals-m3"],
      maps: ["map-fundamentals-m3"],
      degree: 4,
    },
    {
      slug: "prolog",
      title: "SLD Resolution",
      area: "logic-kr",
      areas: ["logic-kr"],
      status: "seed" as const,
      sources: ["Bratko", "languages-m2"],
      maps: ["map-languages-m2"],
      degree: 3,
    },
    {
      slug: "bridge",
      title: "Probabilistic Logic",
      area: "math-stats",
      areas: ["math-stats", "logic-kr"],
      status: "seed" as const,
      sources: ["fundamentals-m3"],
      maps: ["map-fundamentals-m3", "map-languages-m2"],
      degree: 5,
    },
    {
      slug: "standalone",
      title: "Standalone Note",
      area: "math-stats",
      areas: ["math-stats"],
      status: "seed" as const,
      sources: [],
      maps: [],
      degree: 0,
    },
  ];
  const ctx = {
    concepts: {
      bayes: { aliases: ["BN", "Belief Network"] },
      prolog: { aliases: ["Prolog Search"] },
      bridge: { aliases: [] },
      standalone: { aliases: [] },
    },
    maps,
    areaLabels: { "math-stats": "Math & Statistics", "logic-kr": "Logic & KR" },
  };

  it("builds communities and anchors by area, subject (map), and status", () => {
    const subjectComms = buildSegmentationCommunities({
      mode: "subject",
      areas,
      maps,
      mapOrder: ["map-fundamentals-m3", "map-languages-m2"],
      nodes,
    });
    expect(subjectComms.map((c) => c.area)).toEqual([
      "map-fundamentals-m3",
      "map-languages-m2",
      UNMAPPED_SUBJECT_ID,
    ]);
    expect(getNodeCommunityIds(nodes[3], "subject")).toEqual([UNMAPPED_SUBJECT_ID]);
    expect(getNodeCommunityIds(nodes[2], "subject")).toEqual([
      "map-fundamentals-m3",
      "map-languages-m2",
    ]);

    const subjectAnchors = computeAreaAnchors(subjectComms, nodes, false, 150, "subject");
    const bridgeAnchor = computeNodeTargetAnchor(nodes[2], subjectAnchors, "subject");
    const m3Pos = subjectAnchors.get("map-fundamentals-m3")!;
    const m2Pos = subjectAnchors.get("map-languages-m2")!;
    expect(bridgeAnchor.x).not.toBeCloseTo(m3Pos.x, 1);
    expect(bridgeAnchor.x).not.toBeCloseTo(m2Pos.x, 1);

    const statusComms = buildSegmentationCommunities({ mode: "status", areas });
    expect(statusComms.map((c) => c.area)).toEqual(["consolidated", "seed"]);
    expect(getNodeCommunityIds(nodes[0], "status")).toEqual(["consolidated"]);
    expect(getNodeCommunityIds(nodes[1], "status")).toEqual(["seed"]);
  });

  it("matches Obsidian-style search queries across prefixes, negation, quotes, and OR", () => {
    expect(matchesGraphQuery(nodes[0], 'source:"Russell & Norvig"', ctx)).toBe(true);
    expect(matchesGraphQuery(nodes[0], "area:logic-kr status:consolidated", ctx)).toBe(true);
    expect(matchesGraphQuery(nodes[0], "area:logic-kr -status:consolidated", ctx)).toBe(false);
    expect(matchesGraphQuery(nodes[1], "map:languages", ctx)).toBe(true);
    expect(matchesGraphQuery(nodes[0], "belief network", ctx)).toBe(true);
    expect(matchesGraphQuery(nodes[1], "status:consolidated OR map:m2", ctx)).toBe(true);
    expect(matchesGraphQuery(nodes[3], "status:consolidated OR map:m2", ctx)).toBe(false);
  });

  it("applies first-matching-rule-wins semantics and ignores disabled or empty rules", () => {
    const rules = [
      { id: "r-empty", query: "   ", color: "#111111", enabled: true },
      { id: "r-disabled", query: "status:consolidated", color: "#222222", enabled: false },
      { id: "r-m3", query: "map:fundamentals", color: "#ec4899", enabled: true },
      { id: "r-seed", query: "status:seed", color: "#f59e0b", enabled: true },
    ];

    // bridge matches both r-m3 and r-seed; first enabled match (r-m3) must win
    expect(resolveNodeGroupMatch(nodes[2], rules, ctx)?.id).toBe("r-m3");
    // prolog and standalone only match r-seed
    expect(resolveNodeGroupMatch(nodes[1], rules, ctx)?.id).toBe("r-seed");
    // bayes matches r-m3 (r-disabled is skipped)
    expect(resolveNodeGroupMatch(nodes[0], rules, ctx)?.id).toBe("r-m3");

    const counts = countGroupRuleMatches(nodes, rules, ctx);
    expect(counts.get("r-empty")).toBe(0);
    expect(counts.get("r-disabled")).toBe(0);
    expect(counts.get("r-m3")).toBe(2);
    expect(counts.get("r-seed")).toBe(2);
  });

  it("includes bridge nodes by default in subject mode while keeping area mode off by default", () => {
    expect(DEFAULT_GRAPH_SETTINGS.areaHullBorder).toBe("none");
    expect(DEFAULT_GRAPH_SETTINGS.areaSpread).toBe(110);
    expect(DEFAULT_GRAPH_SETTINGS.areaHullPadding).toBe(28);
    expect(DEFAULT_GRAPH_SETTINGS.areaHullOpacity).toBe(0.06);
    expect(DEFAULT_GRAPH_SETTINGS.areaLabelSize).toBe(11);
    expect(DEFAULT_GRAPH_SETTINGS.textFadeThreshold).toBe(1.6);
    expect(DEFAULT_GRAPH_SETTINGS.maxLabelLength).toBe(36);
    expect(DEFAULT_GRAPH_SETTINGS.preventLabelOverlap).toBe(true);
    expect(DEFAULT_GRAPH_SETTINGS.nodeSizeScale).toBe(0.8);
    expect(DEFAULT_GRAPH_SETTINGS.linkThickness).toBe(0.8);
    expect(DEFAULT_GRAPH_SETTINGS.wikilinkOpacity).toBe(0.15);
    expect(DEFAULT_GRAPH_SETTINGS.areaClusterStrength).toBe(0.24);
    expect(DEFAULT_GRAPH_SETTINGS.centerStrength).toBe(0.02);
    expect(DEFAULT_GRAPH_SETTINGS.repelStrength).toBe(280);

    expect(shouldIncludeSecondaryInHulls(DEFAULT_GRAPH_SETTINGS, "area")).toBe(false);
    expect(shouldIncludeSecondaryInHulls(DEFAULT_GRAPH_SETTINGS, "subject")).toBe(true);
    expect(
      shouldIncludeSecondaryInHulls(
        { ...DEFAULT_GRAPH_SETTINGS, includeSecondaryInSubjectHulls: false },
        "subject"
      )
    ).toBe(false);
  });
});

describe("active node full-title label wrapping", () => {
  const monoWidth = (s: string) => s.length * 7;

  it("wraps long titles across multiple lines without dropping words or adding ellipsis", () => {
    const title = "Expectation-Maximization (EM) Algorithm and Variational Lower Bound";
    const lines = wrapLabelLines(title, 200, monoWidth);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join(" ")).toBe(title);
    expect(lines.some((l) => l.includes("…"))).toBe(false);
    for (const line of lines) {
      expect(monoWidth(line)).toBeLessThanOrEqual(200);
    }
  });

  it("splits oversized single tokens only when a word exceeds maxWidth", () => {
    const lines = wrapLabelLines("Supercalifragilisticexpialidocious", 70, monoWidth);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join("")).toBe("Supercalifragilisticexpialidocious");
    for (const line of lines) {
      expect(monoWidth(line)).toBeLessThanOrEqual(70);
    }
  });

  it("renders the full active note title without truncation in both global and compact local graphs", () => {
    const longTitle = "Markov Decision Processes and Dynamic Programming Foundations";
    const neighborTitle = "Very Long Neighbor Concept Name That Should Still Truncate";

    const createMockCtx = () => {
      const drawnTexts: Array<{ text: string; x: number; y: number; maxWidth?: number }> = [];
      const ctx = {
        font: "",
        globalAlpha: 1,
        fillStyle: "",
        strokeStyle: "",
        lineWidth: 1,
        lineJoin: "round",
        miterLimit: 2,
        shadowColor: "",
        shadowBlur: 0,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        textAlign: "center",
        textBaseline: "top",
        save() {},
        restore() {},
        setTransform() {},
        clearRect() {},
        translate() {},
        scale() {},
        beginPath() {},
        arc() {},
        moveTo() {},
        lineTo() {},
        closePath() {},
        quadraticCurveTo() {},
        roundRect() {},
        fill() {},
        stroke() {},
        setLineDash() {},
        strokeText() {},
        measureText(text: string) {
          return { width: text.length * 7 };
        },
        fillText(text: string, x: number, y: number, maxWidth?: number) {
          drawnTexts.push({ text, x, y, maxWidth });
        },
      };
      return { ctx: ctx as unknown as CanvasRenderingContext2D, drawnTexts };
    };

    const makeSimNodes = (): SimNode[] => [
      {
        slug: "mdp-dp",
        title: longTitle,
        area: "search-planning",
        areas: ["search-planning"],
        status: "consolidated",
        degree: 2,
        x: 0,
        y: 0,
      },
      {
        slug: "neighbor",
        title: neighborTitle,
        area: "search-planning",
        areas: ["search-planning"],
        status: "consolidated",
        degree: 1,
        x: 0,
        y: 120,
      },
    ];

    const areaColor = new Map([["search-planning", "#38bdf8"]]);
    const neighbors = new Map([
      ["mdp-dp", new Set(["mdp-dp", "neighbor"])],
      ["neighbor", new Set(["mdp-dp", "neighbor"])],
    ]);

    // Global graph (wide, zoomed in past textFadeThreshold): full title on active node, truncated on neighbor
    const globalMock = createMockCtx();
    drawGraphFrame({
      ctx: globalMock.ctx,
      width: 900,
      height: 600,
      dpr: 1,
      transform: { x: 450, y: 200, k: 1.8 },
      simNodes: makeSimNodes(),
      simLinks: [],
      areas: [],
      areaColor,
      neighbors,
      hoveredSlug: null,
      activeSlug: "mdp-dp",
      compact: false,
      isDark: true,
      settings: DEFAULT_GRAPH_SETTINGS,
      nodeRadius: () => 7,
    });
    expect(globalMock.drawnTexts.map((d) => d.text)).toContain(longTitle);
    expect(
      globalMock.drawnTexts.some((d) => d.text.startsWith("Very Long Neighbor") && d.text.endsWith("…"))
    ).toBe(true);

    // Compact local graph (narrow): active title wraps into multiple lines with no ellipsis
    const localMock = createMockCtx();
    drawGraphFrame({
      ctx: localMock.ctx,
      width: 260,
      height: 240,
      dpr: 1,
      transform: { x: 130, y: 120, k: 1 },
      simNodes: makeSimNodes(),
      simLinks: [],
      areas: [],
      areaColor,
      neighbors,
      hoveredSlug: null,
      activeSlug: "mdp-dp",
      compact: true,
      isDark: true,
      settings: DEFAULT_GRAPH_SETTINGS,
      nodeRadius: () => 7,
    });
    const activeLines = localMock.drawnTexts.filter((d) => !d.text.endsWith("…")).map((d) => d.text);
    expect(activeLines.length).toBeGreaterThan(1);
    expect(activeLines.join(" ")).toBe(longTitle);
  });
});

describe("computeAncestralPrereqSubgraph", () => {
  const nodes = [
    { slug: "root-a", title: "Root A", area: "foundations", areas: ["foundations"], status: "consolidated" as const, degree: 1 },
    { slug: "mid-b", title: "Mid B", area: "foundations", areas: ["foundations"], status: "consolidated" as const, degree: 2 },
    { slug: "target-c", title: "Target C", area: "systems", areas: ["systems"], status: "consolidated" as const, degree: 2 },
    { slug: "child-d", title: "Child D", area: "systems", areas: ["systems"], status: "seed" as const, degree: 1 },
    { slug: "unrelated-e", title: "Unrelated E", area: "systems", areas: ["systems"], status: "seed" as const, degree: 1 },
  ];
  const edges = [
    { source: "root-a", target: "mid-b", type: "prerequisite" as const },
    { source: "mid-b", target: "target-c", type: "prerequisite" as const },
    { source: "target-c", target: "child-d", type: "prerequisite" as const },
    { source: "unrelated-e", target: "target-c", type: "link" as const },
  ];

  it("extracts only transitive prerequisite ancestors and orders them topologically", () => {
    const res = computeAncestralPrereqSubgraph(nodes, edges, "target-c");
    expect(res.nodes.map((n) => n.slug).sort()).toEqual(["mid-b", "root-a", "target-c"]);
    expect(res.edges).toHaveLength(2);
    expect(res.orderedPath).toEqual(["root-a", "mid-b", "target-c"]);
    expect(res.depthBySlug.get("root-a")).toBe(2);
    expect(res.depthBySlug.get("mid-b")).toBe(1);
    expect(res.depthBySlug.get("target-c")).toBe(0);

    const viaLocal = computeLocalSubgraph(nodes, edges, "target-c", 1, "ancestors");
    expect(viaLocal.nodes.map((n) => n.slug).sort()).toEqual(["mid-b", "root-a", "target-c"]);
  });
});
