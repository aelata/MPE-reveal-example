# MPE-reveal-example

Example settings for presentation slides with [reveal.js](https://revealjs.com) of [Markdown Preview Enhanced (MPE)](https://github.com/shd101wyy/vscode-markdown-preview-enhanced), an extension for [Visual Studio Code (VS Code)](https://code.visualstudio.com).

## Settings

* Refer to `.crossnote/parser.js` in this repository and rewrite `onWillParseMarkdown()` in `parser.js` using the `Extend Parser` command of VS Code.
* Copy `style.less` in this repository to your working directory and edit it as needed.

## Usage

* Write front-matter at the beginning of a Markdown file, then import the "style.less" file to the Markdown file.
    ```yaml
    --- 
    presentation:
      center: false # turn off vertical centering [true]
    --- 
    @import "style.less"
    ```

## See also

* See [ja/README.md](ja/README.md) for the Japanese documentation.

## Copyright and license

(c) 2026 aelata

This software is licensed under the MIT No attribution (MIT-0) License. However, this License does not apply to any files with the .html extension.
[https://opensource.org/license/mit-0](https://opensource.org/license/mit-0)

---
