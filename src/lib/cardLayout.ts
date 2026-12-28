/**
 * Glass cards wrap their children in an inner layer above the sheen. Flex, grid, gap and
 * space classes have to sit on that layer, otherwise headings and lines stick together.
 */
const LAYOUT = /^(?:[a-z]+:)?(?:flex|inline-flex|grid|flex-(?:col|row|wrap)|grid-cols-\S+|gap-\S+|space-[xy]-\S+|items-\S+|justify-\S+)$/;

export function splitCardLayout(className = ''): { outer: string; inner: string } {
  const outer: string[] = [];
  const inner: string[] = [];
  for (const name of className.split(/\s+/).filter(Boolean)) (LAYOUT.test(name) ? inner : outer).push(name);
  return { outer: outer.join(' '), inner: inner.join(' ') };
}
