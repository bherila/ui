/** One line per element or text, with sorted attributes. ParityTest.php has the same function. */
export function normalized(node: Element, depth = 0): string {
  let out = '';
  for (const child of node.childNodes) {
    const indent = '  '.repeat(depth);
    if (child.nodeType === 1) {
      const element = child as Element;
      const attributes = Array.from(element.attributes, ({ name, value }) => ` ${name}=${JSON.stringify(value)}`).sort();
      out += `${indent}${element.localName}${attributes.join('')}\n${normalized(element, depth + 1)}`;
    } else if (child.nodeType === 3 && child.textContent?.trim()) {
      out += `${indent}"${child.textContent.trim()}"\n`;
    }
  }
  return out;
}
