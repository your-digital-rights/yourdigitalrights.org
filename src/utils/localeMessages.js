import path from 'node:path';
import {promises as fs} from 'node:fs';
// Written by scripts/build-page-messages.mjs at build time: the message ids
// each page's code can show.
import pageMessages from '../data/pageMessages.json';

const DEFAULT_LOCALE = 'en';
const messageCache = new Map();

function normalizeLocale(locale) {
  if (typeof locale !== 'string' || !locale.trim()) {
    return DEFAULT_LOCALE;
  }
  return locale.toLowerCase();
}

async function readMessagesFromDisk(locale) {
  const filePath = path.join(process.cwd(), 'compiled-lang', `${locale}.json`);
  const fileContent = await fs.readFile(filePath, 'utf8');
  return JSON.parse(fileContent);
}

// A page's translations: only the messages its code can show, never the whole
// catalogue. Page data is stored for every ISR page in every locale, so the
// catalogue's size (about 150 kB) was paid on each rebuild. `page` is the
// page's path under src/pages without its extension, such as "d/[domain]".
export async function getLocaleMessages(locale, page) {
  const ids = pageMessages[page];
  if (!ids) {
    throw new Error(`No message list for page "${page}". Run scripts/build-page-messages.mjs.`);
  }
  const all = await getCatalogue(locale);
  const messages = {};
  for (const id of ids) {
    if (id in all) messages[id] = all[id];
  }
  return messages;
}

async function getCatalogue(locale) {
  const activeLocale = normalizeLocale(locale);

  if (activeLocale === DEFAULT_LOCALE) {
    return {};
  }

  if (messageCache.has(activeLocale)) {
    return messageCache.get(activeLocale);
  }

  try {
    const messages = await readMessagesFromDisk(activeLocale);
    messageCache.set(activeLocale, messages);
    return messages;
  } catch (error) {
    if (activeLocale !== DEFAULT_LOCALE) {
      return getCatalogue(DEFAULT_LOCALE);
    }
    console.error('Failed to load locale messages', error);
    return {};
  }
}
