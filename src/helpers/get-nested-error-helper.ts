import { FieldErrors } from "react-hook-form";

export default function getNestedError(errors: FieldErrors, path: string) {
  const parts = path.split(".");
  let current: any = errors;

  for (const part of parts) {
    if (!current) return undefined;
    current = current[part];
  }
  return current;
}
