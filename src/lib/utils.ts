/** Tiny className joiner — avoids pulling clsx for this scope. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
