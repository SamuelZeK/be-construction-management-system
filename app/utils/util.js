const toTitleCase = (string) =>
  string.replaceAll(
    /\b\w+\b/g,
    (text) => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase(),
  );

export { toTitleCase };
