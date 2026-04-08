({
  onWillParseMarkdown: async function(markdown) {
    // rewrites for reveal.js
    if (/^---\npresentation:\n/.test(markdown) && /\n---\n/.test(markdown) ) {
      const bg0 = markdown.replace(
        /^---\npresentation:\n(.*?)\n[^ \n]+.*$/s, "$1").replace(
        /^ *(background-.*) *: *(.*?) *$/gm, "data-$1=$2").match(
        /^data-background-.*$/gm);
      const bg = (bg0 == null) ? "" : bg0.join(" ");

      const sentinel = "\n_-_-_-_\n"; // non-existing string in file
      markdown = markdown.replace("\n---\n", sentinel); // end of front matter
      markdown = markdown.replace(
        /\n---(?: *{([^}]*)})?\n/g,
        "\n<!-- slide " + bg + " $1 -->\n");
      markdown = markdown.replace(
        /\n--(?: *{([^}]*)})?\n/g,
        "\n<!-- slide vertical=true " + bg + " $1 -->\n");
      markdown = markdown.replace(sentinel, "\n---\n");

      // DIV
      markdown = markdown.replace( // ::::
        /^::::(?: *\{([^\n]+?)\})?\n(.*?)^::::\n/gms, (s0, s1, s2) => {
          s1 = (s1 == null) ?
            "" : s1.replace(/(?:^|\s)[.](.+?)\b/g, " class=\"$1\"");
          return `\n<DIV ${s1}>\n\n${s2}</DIV>\n\n`;
        });
      // div
      markdown = markdown.replace( // :::
        /^:::(?: *\{([^\n]+?)\})?\n(.*?)^:::\n/gms, (s0, s1, s2) => {
          s1 = (s1 == null) ?
            "" : s1.replace(/(?:^|\s)[.](.+?)\b/g, " class=\"$1\"");
          return `\n<div ${s1}>\n\n${s2}</div>\n\n`;
        });
    }
    // rewrite links fot GitHub Pages (.md to .html)
    markdown = markdown.replace(
      /\[([^\]]+)\]\(([^)]+).md(#.*)?\)/g, "[$1]($2.html$3)");
    return markdown;
  },

  onDidParseMarkdown: async function(html) {
    return html;
  },
})