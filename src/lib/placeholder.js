const escapeXml = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Dark tactical graphic with the item's name, used wherever no picture is available. */
export function placeholderImage(label = '') {
  const text = escapeXml(String(label).slice(0, 34).toUpperCase());
  const size = Math.min(26, Math.round(520 / Math.max(text.length, 12)));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#15181f"/><stop offset="1" stop-color="#060607"/></linearGradient><pattern id="p" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" stroke-opacity=".045"/></pattern></defs><rect width="480" height="270" fill="url(#g)"/><rect width="480" height="270" fill="url(#p)"/><g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"><circle cx="240" cy="108" r="30"/><path d="M240 66v24M240 126v24M198 108h24M258 108h24"/></g><text x="240" y="196" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-style="italic" font-size="${size}" fill="#fff" fill-opacity=".62">${text}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
