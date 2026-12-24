export function tag(name: string): string {
  return `[${name}]`;
}

export function count(n: number, unit = "chars"): string {
  return `${n} ${unit}`;
}

export function line(name: string, detail: string): string {
  return `${tag(name)} ${detail}`;
}
