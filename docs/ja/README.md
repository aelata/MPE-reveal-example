# MPE-reveal-example

[Visual Studio Code (VS Code)](https://code.visualstudio.com) の拡張機能である [Markdown Preview Enhanced (MPE)](https://github.com/shd101wyy/vscode-markdown-preview-enhanced) の [reveal.js](https://revealjs.com) を用いた発表資料の作成例

## 設定
* このリポジトリの .crossnote/parser.js を参考に、VS Code の Extend Parser コマンドで parser.js の onWillParseMarkdown() を書き換えます。
* このリポジトリの style.less を作業ディレクトリにコピーし、必要に応じて編集します。

## 使用法
* マークダウンの先頭にフロントマターを書き、次に style.less を読み込みます。
    ```yaml
    --- 
    presentation:
      center: false # turn off vertical centering [true]
    --- 
    @import "style.less"
    ```

## 使用例

* [マークダウンによる簡素な発表資料の作成](plain_slides.md)
* [マークダウンによる簡素な発表資料の作成 作図編](plain_slides_fig.md)

## 著作権と利用許諾

(c) 2026 aelata

このリポジトリのファイルは MIT No Attribution (MIT-0) で利用許諾されます。ただし、この許諾は拡張子が .html のファイルには適用されないものとします。
[https://opensource.org/license/mit-0](https://opensource.org/license/mit-0)

---
