// generators/edition.js (kildefilen er edition/edition.js)
// Gjør verktøyene fra UrticaOpenDrawing om til rene tegninger etter gamle bilder: bare de sporede valgene er med.

const never = () => false;

/** g: verktøyet. rule: { key, keep, fixed } fra edition/config.mjs. */
export function onlyTraced(g, rule = {}) {
  const { key, keep, fixed = [] } = rule;
  const meta = { ...g.meta };
  const main = key && meta.params.find((d) => d.key === key);
  const kept = main ? main.options.filter((o) => keep.test(o)) : null;
  const fallback = main && (kept.includes(main.default) ? main.default : kept[0]);
  const lock = fixed.filter((k) => meta.params.some((d) => d.key === k));
  meta.params = meta.params.map((d) => {
    if (d === main) {
      const { legacy, ...rest } = d;
      return { ...rest, options: kept, default: fallback };
    }
    if (!lock.includes(d.key)) return d;
    return { ...d, options: [d.default], showIf: never, noRandom: true };
  });
  if (lock.includes('source')) {
    meta.usesImage = false;
    meta.readsRawImage = false;
  }
  // Utgangspunktene som bruker et valg som ikke er med, tas bort
  const fits = (v) => (!main || kept.includes(v[key] ?? fallback)) && lock.every((k) => v[k] === undefined || v[k] === meta.params.find((d) => d.key === k).default);
  meta.starts = meta.starts?.filter((s) => (!main || s.params[key] !== undefined || main.default === fallback) && fits(s.params));
  if (meta.starts && !meta.starts.length) delete meta.starts;
  return { ...g, meta };
}

/** Terningens oppskrifter: bare dem som gjelder valg som er med. */
export function fitRecipes(recipes, tools, rules) {
  for (const g of tools) {
    const r = recipes[g.meta.id];
    const rule = rules[g.meta.id];
    if (!r || !rule) continue;
    const ok = (set) =>
      Object.entries({ ...set, ...set.when }).every(([k, v]) => {
        const d = g.meta.params.find((p) => p.key === k);
        if (!d?.options || (k !== rule.key && !rule.fixed?.includes(k))) return true;
        const list = v?.of ?? [v];
        const left = list.filter((x) => d.options.includes(x));
        if (left.length && left.length < list.length) v.of = left;
        return left.length > 0;
      });
    r.sets = r.sets.filter((s) => (!rule.key || s[rule.key] !== undefined || s.when?.[rule.key] !== undefined || r.base?.[rule.key] !== undefined) && ok(s));
    if (!r.sets.length) r.sets = [{}];
  }
}
