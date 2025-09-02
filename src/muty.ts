export function mutate(code: string): string {
  // Naive mutation: change '+' to '-'
  return code.replace('+', '-');
}
