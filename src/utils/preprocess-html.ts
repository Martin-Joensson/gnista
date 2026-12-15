// Return an array of all elements within the <main> element, stripping out all tags, except <img .../> tags.
export function preprocessHtml(htmlData: string): string[] {
  const mainRe = /<main.*<\/main>/s;
  const tagRe = /<.*?>/s;
  const imgRe = /<img.*?\/?>/gs;

  const characterMap = [
    { char: "å", re: /&#xe5;/gi },
    { char: "ä", re: /&#xe4;/gi },
    { char: "ö", re: /&#xf6;/gi },
    { char: "Å", re: /&#xc5;/gi },
    { char: "Ä", re: /&#xc4;/gi },
    { char: "Ö", re: /&#xd6;/gi },
  ];

  let arr: RegExpExecArray;
  if ((arr = mainRe.exec(htmlData)) === null) {
    // data has no <main> element
    return [];
  }

  let main = arr[0];
  for (const map of characterMap) {
    main = main.replaceAll(map.re, map.char);
  }

  const contents: string[] = main
    .split(tagRe)
    .map((el) => el.trim())
    .filter((v) => v !== "");

  const images = main.match(imgRe);
  if (images !== null) {
    contents.push(...images);
  }
  return contents;
}
