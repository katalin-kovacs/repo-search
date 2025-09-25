import { RangeDateField } from "../features/search/searchTypes";

export default function dateRange(field: string, range?: RangeDateField) {
  if (!range || range.type === undefined) return "";
  switch (range.type) {
    case "before":
      return range.date ? ` ${field}:<${range.date}` : "";
    case "onOrBefore":
      return range.date ? ` ${field}:<=${range.date}` : "";
    case "after":
      return range.date ? ` ${field}:>${range.date}` : "";
    case "onOrAfter":
      return range.date ? ` ${field}:>=${range.date}` : "";
    case "between":
      return range.min && range.max ? ` ${field}:${range.min}..${range.max}` : "";
    default:
      return "";
  }
}
