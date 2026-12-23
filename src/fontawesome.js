export const FONT_AWESOME_STYLESHEET_ID = 'ww-fa-icon-fontawesome-7-classic';
export const FONT_AWESOME_STYLESHEET_HREF = '/files/fontawesome/css/fontawesome-classic.min.css';

const ICON_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VARIANTS = new Set(['solid', 'regular', 'light', 'thin']);

export function normalizeIconName(value) {
  if (typeof value !== 'string') return null;

  const input = value.trim();
  if (!input || /\s/.test(input)) return null;

  const name = input.startsWith('fa-') ? input.slice(3) : input;
  if (!name || name.startsWith('fa-') || !ICON_NAME_PATTERN.test(name)) return null;

  return name;
}

export function normalizeVariant(value) {
  return typeof value === 'string' && VARIANTS.has(value) ? value : null;
}

export function getIconClasses(iconName, variant) {
  const normalizedName = normalizeIconName(iconName);
  const normalizedVariant = normalizeVariant(variant);

  if (!normalizedName || !normalizedVariant) return null;

  return [`fa-${normalizedVariant}`, `fa-${normalizedName}`];
}

export function getRenderingDocument(element) {
  if (element?.ownerDocument) return element.ownerDocument;

  try {
    if (typeof wwLib !== 'undefined' && typeof wwLib.getFrontWindow === 'function') {
      const frontDocument = wwLib.getFrontWindow()?.document;
      if (frontDocument) return frontDocument;
    }
  } catch {
    // The front window may not be ready while the component is initialized.
  }

  if (typeof document !== 'undefined') return document;
  return null;
}

export function ensureFontAwesomeStylesheet(targetDocument) {
  const documentToUse = targetDocument || getRenderingDocument();
  if (!documentToUse?.createElement) return null;

  const existingLink = documentToUse.getElementById?.(FONT_AWESOME_STYLESHEET_ID);
  if (existingLink) {
    if (String(existingLink.tagName).toLowerCase() !== 'link') return null;

    existingLink.setAttribute('rel', 'stylesheet');
    existingLink.setAttribute('href', FONT_AWESOME_STYLESHEET_HREF);
    return existingLink;
  }

  const link = documentToUse.createElement('link');
  link.id = FONT_AWESOME_STYLESHEET_ID;
  link.setAttribute('rel', 'stylesheet');
  link.setAttribute('href', FONT_AWESOME_STYLESHEET_HREF);
  link.setAttribute('data-ww-fa-icon', 'fontawesome-7-classic');

  const parent = documentToUse.head || documentToUse.documentElement;
  if (!parent?.appendChild) return null;

  parent.appendChild(link);
  return link;
}
