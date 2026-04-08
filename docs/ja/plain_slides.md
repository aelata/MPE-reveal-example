---
presentation:
  width: 960
  height: 660 # reduce height for printing to A4 landscape [700]
  center: false # turn off vertical centering [true]
  transition: none # turn off animation [slide]
  backgroundTransition: none # turn off animation [fade]
  # slideNumber: h.v # h.v, h/v, c, c/t [false]
  background-image: bg.svg
  background-size: "auto 1.6lh"
  background-position: "right 6px top 6px"
---
@import "style.less"

---
# {.h}
###### 機会や日付 {.r}
# マークダウンによる<br>簡素な発表資料の作成 {.c .r-stretch}
###### もしかしたら少し長い所属名 {.r}
##### 発表者名 {.r}

---
## はじめに

### 目的
簡素な（視覚効果を抑えた）発表資料の作成を簡単に
<br>

### 手段
[Visual Studio Code (VS Code)](https://code.visualstudio.com) の拡張機能である
[Markdown Preview Enhanced (MPE)](https://github.com/shd101wyy/vscode-markdown-preview-enhanced) の [reveal.js](https://revealjs.com) を用い
マークダウンで（できるだけ HTML タグを使わず）資料を作成
<br>

### 成果物
文字が巨大でなく、左上揃えされた発表資料（このファイル）

---
## 目次

### ・[フロントマター](#フロントマター)
### ・[よく使う設定の読み込み](#よく使う設定の読み込み)
### ・[スライド区切り](#スライド区切り)
### ・[文字の大きさ](#見出しの文字の大きさ)
### ・[クラス設定](#クラス設定)
### ・[配置](#テキストの配置) / [段組み](#段組み)
### ・[共通背景](#共通背景)
### ・[まとめ](#まとめ)

---
## フロントマター

スライドの[大きさ](https://revealjs.com/presentation-size/)、[上揃え](https://revealjs.com/presentation-size/#center)、[遷移時の効果](https://revealjs.com/transitions/)などを設定
[その他](https://shd101wyy.github.io/markdown-preview-enhanced/#/presentation?id=settings)に[スライドの番号表示](https://revealjs.com/slide-numbers/)なども設定可能
```yaml
--- 
presentation:
  width: 960
  height: 660 # reduce height for printing to A4 landscape [700]
  center: false # turn off vertical centering [true]
  transition: none # turn off animation [slide]
  backgroundTransition: none # turn off animation [fade]
  # slideNumber: h.v # h.v, h/v, c, c/t [false]
--- 
```
[テーマ](https://revealjs.com/themes/)は MPE のプレビューのショートカットメニューから<br>Reveal.js Theme を選択して設定
##### {.r-stretch}

#### 設定をファイル先頭に記述

---
## よく使う設定の読み込み

MPE では CSS を拡張した [less (Leaner CSS)](https://lesscss.org/) でスタイルを設定
style.less ファイルで文字の大きさを設定しクラスを定義
* 見出し（大きさ）：H1 〜 H6（`.f1` 〜 `.f6`）
* 配置：左揃え `.l` / 中揃え `.c` / 右揃え `.r`
* 色：赤 `.red` / 緑 `.green` / 青 `.blue` / 灰 `.gray` / 黒 `.black`
##### {.H}

フロントマターの後に @import "style.less" で読み込み
```yaml
--- 
presentation:
  ...
--- 
@import "style.less"
```
##### {.r-stretch}

#### よく使う設定は style.less に記述して読み込み

--
## style.less
@import "style.less.txt" {as=less code_block=true .C}
##### {.q}

* Customize CSS コマンドでの .crossnote/style.less の設定ではテーマに上書きされる可能性

---
## スライド区切り

### MPE の reveal.js の標準
横：`<!-- slide -->`&ensp;/&ensp;縦：`<!-- slide vertical=true -->`
##### {.H}

### MPE の parser.js で書き換え
横：`---`&ensp;/&ensp;縦：`--`
##### コードブロックで書き換えないためには空白を追加 {.l1 .gray}
##### {.h}

### VS Code の[スニペット](https://code.visualstudio.com/docs/editing/userdefinedsnippets#_create-your-own-snippets)で入力時に置換
横：`!slide` を `<!-- slide -->` に
縦：`!slide-vertical` を `<!-- slide vertical=true -->` に
##### {.r-stretch}

#### 横の区切りは `---` 縦の区切りは `--` が簡単

--
## スライド区切りの書き換え

```js
  onWillParseMarkdown: async function(markdown) {
    if (/^---\npresentation:\n/.test(markdown) && /\n---\n/.test(markdown) ) {
      const sentinel = "\n_-_-_-_\n"; // non-existing string in file
      markdown = markdown.replace("\n---\n", sentinel); // end of front matter
      markdown = markdown.replace(
        /\n---(?: *{([^}]*)})?\n/g, "\n<!-- slide $1 -->\n");
      markdown = markdown.replace(
        /\n--(?: *{([^}]*)})?\n/g, "\n<!-- slide vertical=true $1 -->\n");
      markdown = markdown.replace(sentinel, "\n---\n");
    }
    return markdown;
  },
```

* .crossnote/parser.js をコピー
* または MPE の Extend Parser コマンドで parser.js を編集
* `---` を `<!-- slide -->` に書き換え
* `--- { .class }` によるクラス設定に対応

--
## スニペットでの置換

```json
    "Insert reveal.js slide": {
        "prefix": "!slide",
        "body": [
            "<!-- slide -->", "$0",
        ],
    },
    "Insert reveal.js slide (vertical)": {
        "prefix": "!slide-vertical",
        "body": [
            "<!-- slide vertical=true -->", "$0",
        ],
    },
    "Insert HTML comment": {
        "prefix": "!comment",
        "body": [
            "<!-- $0 -->",
        ],
    },
```

* Configure Snippets コマンドで markdown.json を編集
* 横の区切りは !s で、縦の区切りは !v で候補表示
* HTML のコメント入力は !c で候補表示 <!-- .gray -->

---
## スライド区切りの例

<div class="columns">
<div style="width:25%;">

```markdown
--- 
## フロントマター
...

--- 
## よく使う設定の読み込み
...

-- 
## style.less
...

--- 
## スライド区切り
...

-- 
## parser.js での書き換え
...

-- 
## スニペットでの置換
...

```
</div>
<div style="width:75%;">

![](overview.svg){width=75% .C}
###### o キーでスライド、? キーでショートカットの一覧をトグル {.r .gray}
</div>
</div>

##### {.r-stretch}
#### この資料では「縦方向」は詳細

---
## 見出しの文字の大きさ
テーマの既定の設定では文字が大きいため、
フォントの大きさの基準 (font-size) を含め小さめに設定

##### # H1 [表紙](#/0)用 {.f1 .l1}
##### ## H2 表題用（下線含む） {.f2 .l1}
##### ### H3 の見出し {.f3 .l1}
##### #### H4 の見出し（H3 と同じで中央揃え） {.f4 .l1}
##### ##### H5 の見出し（本文と同じ） {.f5 .l1}
##### ###### H6 の見出し {.f6 .l1}
##### {.r-stretch}

#### これは H4 の見出し

--
## 見出しの文字の大きさの設定
```less
.reveal {
  font-size: 32px;

  .f1 { font-size: 2.0em; font-weight: bold; }
  .f2 { font-size: 1.5em; font-weight: bold; }
  .f3 { font-size: 1.2em; font-weight: bold; }
  .f4 { font-size: 1.2em; font-weight: bold; }
  .f5 { font-size: 1.0em; font-weight: normal; }
  .f6 { font-size: 0.8em; font-weight: normal; }

  h1 { .f1 }
  h2 { .f2 }
  h3 { .f3 }
  h4 { .f4 }
  h5 { .f5 }
  h6 { .f6 }
}
```

* `.f1` 〜 `.f6` は H1 〜 H6 に用いるフォント設定
* H1 〜 H4 の太字（font-weight: bold）は調和するよう設定

---
## クラス設定
### HTML タグ
* `<span class="class1 class2 ...">...</span>`
<br>

### マークダウンの拡張構文
* `# 見出 { .class1 .class2 ... }`
* `![](file.img){ .class1 .class2 ... }`
* ```` ```lang { .class1 .class2 ... }````
* `* 項目 <!-- .class1 .class2 ... -->`
##### {.r-stretch}

#### クラス設定は拡張構文が簡単

---
## スタイルの指定
##### 見出しの色 {style="color:red;"}
##### 見出しの<span style="color:blue;">一部の色</span>（span タグ）
* 項目の色 <!-- style="color:purple;" -->
##### 右揃えの見出しの色 {.r .red}
* 項目の色 <!-- .blue -->
##### {.h}

```markdown
##### 見出しの色 {style="color:red;"}
##### 見出しの<span style="color:blue;">一部の色</span>（span タグ）
* 項目の色 <!-- style="color:purple;" -->
##### 右揃えの見出しの色 {.r .red}
* 項目の色 <!-- .blue -->
```
##### {.r-stretch}

#### 拡張構文による要素のクラス設定が簡単

---
## テキストの配置

###### 左揃え（既定値） {.l}
###### 複数行の場合の<br>中央揃え {.c}
###### 複数行の場合の<br>右揃え {.r}
###### 中央揃えで<br>テキストは左揃え {.cl}
###### 右揃えで<br>テキストは左揃え {.rl}

```markdown
###### 左揃え（既定値） {.l}
###### 複数行の<br>中央揃え {.c}
###### 複数行の場合の<br>右揃え {.r}
###### 中央揃えで<br>テキストは左揃え {.cl}
###### 右揃えで<br>テキストは左揃え {.rl}
```
##### {.r-stretch}

#### 左揃え `.l` / 中央揃え `.c` / 右揃え `.r` でテキストを配置

--
## テキストの配置の設定

```less
.reveal {
  .l { text-align: left; }
  .c { text-align: center; }
  .r { text-align: right; }
  .cl { text-align: left; width: fit-content; margin-left: auto; margin-right: auto; }
  .rl { text-align: left; width: fit-content; margin-left: auto; }

  .l0 { margin-left:  0%!important; }     // 0 / 12
  .l1 { margin-left:  8.333%!important; } // 1 / 12
  .l2 { margin-left: 16.667%!important; } // 2 / 12
  .l3 { margin-left: 25%!important; }     // 3 / 12
  .l4 { margin-left: 33.333%!important; } // 4 / 12
  .l5 { margin-left: 41.667%!important; } // 5 / 12
  .l6 { margin-left: 50%!important; }     // 6 / 12
}
```

* `.l0` 〜 `.l6` で左半分（6 分割）に左マージンを設定

---
## ブロックの配置

![](bg.svg){.L} <!-- 後に空行がないと行間が空く -->

![](bg.svg){.C}

![](bg.svg){.R}

##### {.h}
```markdown
![](bg.svg){.L} <!-- 後に空行がないと行間が空く -->

![](bg.svg){.C}

![](bg.svg){.R}

```
##### {.r-stretch}

#### 左揃え `.L` / 中央揃え `.C` / 右揃え `.R` でブロックを配置

---
## 縦方向のブロックの配置
###### 上揃え ![](bg.svg){style="height:1.5lh;" .T} 左揃え
###### 中央揃え ![](bg.svg){style="height:1.5lh;" .M} 中央揃え {.c}
###### 下揃え ![](bg.svg){style="height:1.5lh;" .B} 右揃え {.r}

```markdown
###### 上揃え ![](bg.svg){style="height:1.5lh;" .T} 左揃え
###### 中央揃え ![](bg.svg){style="height:1.5lh;" .M} 中央揃え {.c}
###### 下揃え ![](bg.svg){style="height:1.5lh;" .B} 右揃え {.r}
```
##### {.r-stretch}

#### 上揃え `.T` / 中央揃え `.M` / 下揃え `.B` でブロックを配置

--
## ブロックの配置の設定

```css
  .L { display: block; margin-right: auto; }
  .C { display: block; margin: auto; }
  .R { display: block; margin-left: auto; }

  .T { display: inline-block; margin-top: 0; vertical-align: top; }
  .M { display: inline-block; margin-top: 0; margin-bottom: 0; vertical-align: middle; }
  .B { display: inline-block; margin-bottom: 0; vertical-align: bottom; }
```

* 横： 左揃え `.L`&ensp;/&ensp;中央揃え `.C`&ensp;/&ensp;右揃え `.R`
* 縦： 上揃え `.T`&ensp;/&ensp;中央揃え `.M`&ensp;/&ensp;下揃え `.B`

---
## 行間
### 伸びる行間
[`.r-stretch`](https://revealjs.com/layout/#stretch) は縦方向に伸びる行間（スライド直下に 1 つまで）
行間は空の見出しで設定可能&emsp;`##### {.r-stretch}`

```markdown
##### {.r-stretch}
#### `.r-stretch` は最下行に結論を書く際に便利
```
<br>

### 固定の行間
行高さの 1/2&ensp;`##### {.h}`&ensp;/&ensp;行高さの 1/4&ensp;`##### {.q}`
改行は HTML タグの `<br>`

##### {.r-stretch}
#### `.r-stretch` は最下行に結論を書く際に便利

---
## 段組み
:::: {.columns}
::: {style="width:40%;"}
### 左の列
* 項目 1
* 項目 2
* 項目 3
:::
::: {style="width:60%;"}
### 右の列
![](overview.svg){.C}
:::
::::

##### {.r-stretch}
#### 説明と画像を並べた配置などに使用

---
## 段組みの記述
```markdown
:::: {.columns} 
::: {style="width:40%;"} 
### 左の列
* 項目 1
* 項目 2
* 項目 3
::: 
::: {style="width:60%;"} 
### 右の列
![](overview.svg){.C}
::: 
:::: 
```
##### {.h}
* [Quarto](https://quarto.org/docs/presentations/revealjs/#multiple-columns) を参考に `:::` を `<div>` などに書き換える簡易実装 <!-- .gray -->
* コードブロックで書き換えないためには `:::` に空白を追加 <!-- .gray -->
##### {.r-stretch}

#### `::::` と `:::` を用いて段組みを記述

--
## 段組みの書き換え
```js
  onWillParseMarkdown: async function(markdown) {
    // rewrites for reveal.js
    if (/^---\npresentation:\n/.test(markdown) && /\n---\n/.test(markdown) ) {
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
    return markdown;
  },
```

* .crossnote/parser.js をコピー
* または MPE の Extend Parser コマンドで parser.js を編集
* MPE のテキストとプレビューの同期は、`:::` を書き換えた段組みでは 崩れるが、 直接 `<div>` で書いた段組みでは崩れない

---
## 共通背景
全スライドに共通の背景をフロントマターで設定
```yaml
--- 
presentation:
  ...
  background-image: bg.svg
  background-size: "auto 7.5%"
  background-position: "right 6px top 6px"
--- 
```

* 空白を含む値はクォートが必要
* 共通背景を用いないスライドは `<!-- slide -->` で区切る
* parser.js での --- と -- の書き換えによる簡易実装 <!-- .gray -->
* フロントマターの background- で始まるキーの前に data- を付加し、= と値を追加した文字列を --- と -- の書き換え時に付加 <!-- .gray -->
##### {.r-stretch}

#### 共通背景をフロントマターで設定

--
## 共通背景の書き換え
```js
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
    }
    return markdown;
  },
```
##### {.q}

* .crossnote/parser.js をコピー
* または MPE の Extend Parser コマンドで parser.js を編集

---
## まとめ

### ・フロントマターでスライドの上揃えなどを設定
### ・よく使う設定は style.less に記述して読み込み
##### @import "style.less" {.l1}
### ・スライド区切りは `---` と `--` が簡単
##### .crossnote/parser.js をコピー {.l1}
### ・要素のスタイル設定は拡張構文が簡単
### ・`::::` と `:::` による段組み
### ・共通背景はフロントマターで設定

--- {data-background-image="" data-background-color=lightgray  data-visibility="uncounted"}

--- {data-visibility="uncounted"}
## 雑記 (1/2)

* 背景画像（data-background-image）にはシンボリックリンクではなくファイルが必要
* スライドの最後がコードチャンクの場合は改行 `<br>` を追加
* 説明中の HTML タグは解釈されないようにクォート `` `<br>` ``
* ブラウザで URL の後に `?print-pdf` を追加すると印刷用設定
* スライドの初期設定の幅と高さはレターサイズの印刷用？
  そのまま A4 横に印刷するとページ毎に空白ページを出力
  → フロントマターで A4 横に合わせ高さを変更 (700 → 660)
* MPE の Live Update はオフ（保存時に更新）のほうが快適

--- {data-visibility="uncounted"}
## 雑記 (2/2)

* 行間は `# {.h}` のような浅い見出しでも指定できるが VS Code でのマークダウンの階層管理が崩れる
* data-visibility="hidden" は MPE のテキストとプレビューの同期を崩す
* data-visibility="hidden" で横スライドとその下の縦スライドを隠しても空白スライドが残る

--- {data-visibility="uncounted"}
## GitHub Pages

* マークダウンファイルは main ブランチで管理
* リポジトリの肥大化を避けるため<br>gh-pages ブランチには HTML ファイルの最新版だけを置く
* 画像や図形を HTML ファイルに埋め込めば<br>gh-pages ブランチには画像や図形のファイルが不要
  ```yaml
  --- 
  presentation:
    ...
  html:
    embed_local_images: true # base64 embedding [false]
    embed_svg: true # [true]
  --- 
  ```
* 背景画像は HTML ファイルに埋め込まれないため<br>gh-pages ブランチには背景画像のファイルが必要
