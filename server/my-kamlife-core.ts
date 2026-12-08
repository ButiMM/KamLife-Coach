// Pure pieces of a client's own link: which codes exist, how a week is summed up, how a photo read is checked.
export function codesFromClientsJs(src: string): Set<string> {
  const out = new Set<string>();
  for (const m of src.matchAll(/"?([a-z0-9]{6,12})"?\s*:\s*\{/g)) out.add(m[1]);
  return out;
}

export type LogRow = { day: string; kind: string; num: number | null; info: any };

export function weekSummary(rows: LogRow[], today: string) {
  const days: string[] = [];
  const t = Date.parse(today + "T00:00:00Z");
  for (let i = 6; i >= 0; i--) days.push(new Date(t - i * 86_400_000).toISOString().slice(0, 10));
  const consent = rows.some(r => r.kind === "consent");
  const byDay = days.map(day => {
    const r = rows.filter(x => x.day === day);
    const steps = r.filter(x => x.kind === "steps").map(x => Number(x.num)).filter(n => n > 0);
    const weights = r.filter(x => x.kind === "weight").map(x => Number(x.num)).filter(n => n > 0);
    return {
      day,
      steps: steps.length ? Math.max(...steps) : null,
      weight: weights.length ? weights[weights.length - 1] : null,
      trained: r.some(x => x.kind === "trained"),
      meals: r.filter(x => x.kind === "meal").map(x => x.info),
    };
  });
  const stepDays = byDay.filter(d => d.steps != null);
  const avgSteps = stepDays.length ? Math.round(stepDays.reduce((s, d) => s + (d.steps as number), 0) / stepDays.length) : null;
  const weights = rows.filter(r => r.kind === "weight" && Number(r.num) > 0).map(r => ({ day: r.day, kg: Number(r.num) }));
  const meals = byDay.flatMap(d => d.meals);
  const noProtein = meals.filter(m => m && m.protein === false).length;
  const noVeg = meals.filter(m => m && m.veg === false).length;
  const tips: string[] = [];
  if (meals.length >= 3 && noProtein / meals.length >= 0.4) tips.push(`${noProtein} of your ${meals.length} meals had no protein. Add eggs, chicken, tuna, beef, beans or maas.`);
  if (meals.length >= 3 && noVeg / meals.length >= 0.5) tips.push(`${noVeg} of your ${meals.length} meals had no veg. Half the plate veg: spinach, cabbage, chakalaka, salad.`);
  return { consent, days: byDay, avgSteps, sessions: byDay.filter(d => d.trained).length, weights: weights.slice(-6), meals: meals.length, tips };
}

export function cleanPhotoRead(x: any) {
  const type = ["food", "steps", "scale"].includes(x?.type) ? x.type : "other";
  const steps = Number(x?.steps), weight = Number(x?.weight);
  return {
    type,
    steps: type === "steps" && steps > 0 && steps < 100_000 ? Math.round(steps) : null,
    weight: type === "scale" && weight > 25 && weight < 300 ? Math.round(weight * 10) / 10 : null,
    food: type === "food" ? String(x?.food || "").slice(0, 160) : "",
    protein: type === "food" ? x?.protein === true : null,
    veg: type === "food" ? x?.veg === true : null,
    tip: type === "food" ? String(x?.tip || "").slice(0, 160) : "",
  };
}
