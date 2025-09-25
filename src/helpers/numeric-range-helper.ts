import { RangeNumberField } from "../features/search/searchTypes";

export default function numericRange(field: string, range?: RangeNumberField) {
  if (!range || range.type === undefined) return "";

  switch (range.type) {
    case "equal":
      return range.value != null ? ` ${field}:${range.value}` : "";
    case "greaterThan":
      return range.value != null ? ` ${field}:>${range.value}` : "";
    case "lessThan":
      return range.value != null ? ` ${field}:<${range.value}` : "";
    case "between":
      return range.min != null && range.max != null ? ` ${field}:${range.min}..${range.max}` : "";
    default:
      return "";
  }
}
