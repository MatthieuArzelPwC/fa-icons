import assert from 'node:assert/strict';
import test from 'node:test';

import {
  FONT_AWESOME_STYLESHEET_HREF,
  FONT_AWESOME_STYLESHEET_ID,
  ensureFontAwesomeStylesheet,
  getIconClasses,
  getRenderingDocument,
  normalizeIconName,
  normalizeVariant,
} from '../src/fontawesome.js';

function createFakeDocument() {
  const elements = new Map();
  const children = [];

  return {
    children,
    head: {
      appendChild(element) {
        children.push(element);
        if (element.id) elements.set(element.id, element);
        return element;
      },
    },
    createElement(tagName) {
      const attributes = new Map();
      return {
        tagName: tagName.toUpperCase(),
        id: '',
        setAttribute(name, value) {
          attributes.set(name, String(value));
        },
        getAttribute(name) {
          return attributes.get(name) ?? null;
        },
      };
    },
    getElementById(id) {
      return elements.get(id) || null;
    },
  };
}

test('normalizes supported icon name formats', () => {
  assert.equal(normalizeIconName('envelope'), 'envelope');
  assert.equal(normalizeIconName(' fa-envelope '), 'envelope');
  assert.equal(normalizeIconName('360-degrees'), '360-degrees');
  assert.equal(normalizeIconName('0'), '0');
});

test('rejects malformed or class-based icon names', () => {
  for (const value of [
    '',
    '   ',
    'fa-light fa-envelope',
    'fas fa-envelope',
    'fa-fa-envelope',
    'fa-circle-',
    '-envelope',
    'Envelope',
    null,
    42,
  ]) {
    assert.equal(normalizeIconName(value), null);
  }
});

test('accepts only the four Classic variants', () => {
  for (const variant of ['solid', 'regular', 'light', 'thin']) {
    assert.equal(normalizeVariant(variant), variant);
  }

  for (const variant of ['brands', 'sharp', 'duotone', 'Solid', '', null]) {
    assert.equal(normalizeVariant(variant), null);
  }
});

test('builds safe Font Awesome classes', () => {
  assert.deepEqual(getIconClasses('fa-envelope', 'light'), ['fa-light', 'fa-envelope']);
  assert.equal(getIconClasses('fa-light fa-envelope', 'solid'), null);
  assert.equal(getIconClasses('envelope', 'brands'), null);
});

test('prefers the element owner document', () => {
  const ownerDocument = {};
  assert.equal(getRenderingDocument({ ownerDocument }), ownerDocument);
});

test('adds the shared stylesheet once', () => {
  const fakeDocument = createFakeDocument();

  const firstLink = ensureFontAwesomeStylesheet(fakeDocument);
  const secondLink = ensureFontAwesomeStylesheet(fakeDocument);

  assert.equal(firstLink, secondLink);
  assert.equal(fakeDocument.children.length, 1);
  assert.equal(firstLink.id, FONT_AWESOME_STYLESHEET_ID);
  assert.equal(firstLink.getAttribute('rel'), 'stylesheet');
  assert.equal(firstLink.getAttribute('href'), FONT_AWESOME_STYLESHEET_HREF);
  assert.equal(firstLink.getAttribute('data-ww-fa-icon'), 'fontawesome-7-classic');
});

test('does not create a duplicate ID when occupied by another element', () => {
  const fakeDocument = createFakeDocument();
  const collision = fakeDocument.createElement('div');
  collision.id = FONT_AWESOME_STYLESHEET_ID;
  fakeDocument.head.appendChild(collision);

  assert.equal(ensureFontAwesomeStylesheet(fakeDocument), null);
  assert.equal(fakeDocument.children.length, 1);
});

test('is safe without a browser document', () => {
  assert.equal(ensureFontAwesomeStylesheet(null), null);
});
