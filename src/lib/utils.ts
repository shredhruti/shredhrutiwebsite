export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}
