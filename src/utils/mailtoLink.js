// Builds a mailto: URL. Drop-in replacement for the `mailto-link` package,
// producing byte-identical output (strict RFC 3986 encoding, alphabetical
// parameter order, empty fields omitted).

const strictEncode = (value) =>
  encodeURIComponent(value).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );

const addresses = (email) =>
  email ? [].concat(email).join(",") : undefined;

export default function mailtoLink(options) {
  if (!options) throw new Error("options are required");

  const to = addresses(options.to);
  const params = {
    bcc: addresses(options.bcc),
    body: options.body,
    cc: addresses(options.cc),
    subject: options.subject,
  };

  const query = Object.keys(params)
    .filter((key) => params[key])
    .map((key) => `${key}=${strictEncode(params[key])}`)
    .join("&");

  return `mailto:${to || ""}${query ? `?${query}` : ""}`;
}
