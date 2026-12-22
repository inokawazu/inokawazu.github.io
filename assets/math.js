const delimiters = [
  { left: "$$", right: "$$", display: true },
  { left: "$", right: "$", display: false },
  { left: "\\(", right: "\\)", display: false },
  { left: "\\[", right: "\\]", display: true },
];
for (const env of ["equation", "align", "alignat", "gather", "CD"]) {
  delimiters.push({ left: `\\begin{${env}}`, right: `\\end{${env}}`, display: true });
}
renderMathInElement(document.querySelector("main"), { delimiters, throwOnError: false });
