import type { Metric } from "./schemas";

export const metrics = [
  {
    id: "women-placed",
    value: 10821,
    display: "10,821",
    unit: "count",
    label: "Women placed in last-mile logistics and supply chain roles across India.",
    theme: "headline",
    measures: "employed",
  },
  {
    id: "family-income-growth",
    value: 89,
    display: "89%",
    unit: "percent",
    label: "Average family income growth among deployed women.",
    theme: "headline",
    measures: "surveyed",
  },
  {
    id: "retention",
    value: 85,
    display: "85%",
    unit: "percent",
    label: "Retention rate.",
    theme: "headline",
    measures: "employed",
  },
  {
    id: "cities",
    value: 18,
    display: "18",
    unit: "count",
    label: "Our employment footprint across India.",
    theme: "headline",
    measures: "footprint",
  },
  {
    id: "no-vehicle",
    value: 88,
    display: "88%",
    unit: "percent",
    label: "of women did not own a vehicle before joining Even Cargo.",
    theme: "mobility",
    measures: "surveyed",
  },
  {
    id: "licence-facilitated",
    value: 93,
    display: "93%",
    unit: "percent",
    label: "had their driving licences facilitated by Even Cargo.",
    theme: "mobility",
    measures: "surveyed",
  },
  {
    id: "no-digital-training",
    value: 90,
    display: "90%",
    unit: "percent",
    label: "had never received formal digital literacy training.",
    theme: "mobility",
    measures: "surveyed",
  },
  {
    id: "phone-without-data",
    value: 72,
    display: "72%",
    unit: "percent",
    label:
      "owned an Android smartphone but did not have an active internet/data plan before employment.",
    theme: "mobility",
    measures: "surveyed",
  },
  {
    id: "loss-reduction",
    value: 18,
    display: "18%",
    unit: "percent",
    label: "reduction in losses at stations where women entered the workforce.",
    theme: "workplace",
    measures: "operations",
  },
  {
    id: "delivery-success",
    value: 95,
    display: "95%+",
    unit: "percent",
    label: "delivery success rate among women delivery executives.",
    theme: "workplace",
    measures: "operations",
  },
  {
    id: "customer-preference",
    value: 0.9,
    display: "9 in 10",
    unit: "ratio",
    label:
      "customers preferred the delivery experience when a woman delivered to their door.",
    theme: "workplace",
    measures: "surveyed",
  },
  {
    id: "earnings-growth",
    value: 89,
    display: "89%",
    unit: "percent",
    label: "average family earnings growth among deployed women.",
    theme: "agency",
    measures: "surveyed",
  },
  {
    id: "household-influence",
    value: 78,
    display: "78%",
    unit: "percent",
    label: "reported greater influence in household decision-making.",
    theme: "agency",
    measures: "surveyed",
  },
  {
    id: "mans-job",
    value: 91,
    display: "91%",
    unit: "percent",
    label: "initially believed logistics was a man’s job.",
    theme: "agency",
    measures: "surveyed",
  },
] as const satisfies readonly Metric[];

export type MetricId = (typeof metrics)[number]["id"];

export function metric(id: MetricId): Metric {
  return metrics.find((m) => m.id === id)!;
}

export function metricsByTheme(theme: Metric["theme"]): Metric[] {
  return metrics.filter((m) => m.theme === theme);
}
