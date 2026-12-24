import {DOMAIN} from "./domain";
import config from "../../ydr-config.json";

const ALT_LANGUAGES = config.altLanguages;


function generateCanonical(base_url, locale) {
	return (locale === 'en') ? 'https://' + DOMAIN + base_url : 'https://' + DOMAIN + '/' + locale + base_url
}


// Every language version, plus x-default: the English page for visitors whose
// language has no version of its own.
function generateLangLinks(base_url) {
	return Object.keys(ALT_LANGUAGES).map(locale => (
		{'hrefLang': locale, 'href': generateCanonical(base_url, locale)})
	).concat([{'hrefLang': 'x-default', 'href': generateCanonical(base_url, 'en')}])
}


export {generateCanonical, generateLangLinks, ALT_LANGUAGES};