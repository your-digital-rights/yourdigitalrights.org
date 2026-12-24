function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// The name a page shows for an organization: the company's own name
// ("Spotify"), which is what people search for, or the capitalized domain when
// the record has no name.
export function displayName(organization) {
  const name = typeof organization.name === "string" ? organization.name.trim() : "";
  return name || capitalize(organization.url);
}
