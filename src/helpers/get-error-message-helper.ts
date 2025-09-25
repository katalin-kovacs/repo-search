export const getErrorMessage = (error: any): string | undefined =>
  typeof error?.message === "string" ? error.message : undefined;
