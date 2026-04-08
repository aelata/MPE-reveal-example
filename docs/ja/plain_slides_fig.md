---
presentation:
  width: 960
  height: 660 # reduce height for printing to A4 landscape [700]
  center: false # turn off vertical centering [true]
  transition: none # turn off animation [slide]
  backgroundTransition: none # turn off animation [fade]
  viewDistance: 20 # increase the number of slides to load for mermaid.js [3]
---
@import "style.less"

---
###### 機会や日付
# マークダウンによる<br>簡素な発表資料の作成<br>作図編 {.r-stretch}
###### もしかしたら少し長い所属名
##### 発表者名

---
## はじめに

### 目的
簡素な発表資料での図の作成と管理を簡単に
<br>

### 手段
[Visual Studio Code (VS Code)](https://code.visualstudio.com) の拡張機能である
[Markdown Preview Enhanced (MPE)](https://github.com/shd101wyy/vscode-markdown-preview-enhanced) の [reveal.js](https://revealjs.com) の環境で
コードブロックによる作図と
コードチャンクで出力した図の取り込み
<br>

### 成果物
コードで描かれた図を含む簡素な発表資料（このファイル）

---
## MPE + reveal.js での作図
### コードブロックによる作図
* MPE は [Mermaid](https://mermaid.ai/open-source/), [PlantUML](https://plantuml.com/ja/) など[様々な作図ツール](https://shd101wyy.github.io/markdown-preview-enhanced/#/ja-jp/diagrams)に対応
<br>

### コードチャンクで出力した図の取り込み
* MPE の reveal.js はコードチャンクの出力を直接取り込めない
* 外部ファイルを介せばコードチャンクの出力は取り込める
* コードチャンクで外部コマンドを実行しファイルに出力
* 標準出力だけに対応するコマンドはラッパーでファイル出力
##### {.r-stretch}

#### コードで図を描きマークダウンと一緒に管理

---
## Mermaid
[Mermaid](https://mermaid.ai/open-source/) は主に定型の[様々な種類の作図](https://mermaid.ai/open-source/syntax/examples.html)に対応

##### フローチャートの例 {.c}
```mermaid {style="width:40%;" .C}
%%{init: {'theme': 'neutral', 'themeVariables': {'fontSize': '24px'}}}%%
flowchart LR
A[コードブロック] --> Mermaid
A --> PlantUML
B[コードチャンク] --> gnuplot
B --> C[pikfit] --> pikchr
C --> dpic
```
##### {.r-stretch}

#### Mermaid は MPE での作図の第一選択

--
## Mermaid
````markdown
```mermaid {style="width:40%;" .C}
%%{init: {'theme': 'neutral', 'themeVariables': {'fontSize': '24px'}}}%%
flowchart LR
A[コードブロック] --> Mermaid
A --> PlantUML
B[コードチャンク] --> gnuplot
B --> C[pikfit] --> pikchr
C --> dpic
```
````
##### {.q}

* テキストが MPE のプレビューでは見切れ、ブラウザでは表示される <!-- .f6 -->
* Mermaid のコードチャンクを含む資料をブラウザで表示 (Open in Browser や Export > HTML) する場合、フロントマターの viewDistance を総スライド枚数以上に設定し、表示後は戻す（戻さないとプレビューの更新時間が長い） <!-- .f6 -->
  ```yaml
  --- 
  presentation:
    ...
    viewDistance: 20 # increase the number of slides to load for mermaid.js [3]
  --- 
  ```

---
## PlantUML
[PlantUML](https://plantuml.com/ja/) は主に定型の様々な種類の作図に対応 (Java が必要)

##### マインドマップの例 {.c}
 ```puml {.c}
@startmindmap
<style>
root { BackgroundColor transparent }
</style>
scale 1.2
* コードブロック
** Mermaid
** PlantUML
* コードチャンク
** gnuplot
**_ pikfit
*** pikchr
*** dpic
@endmindmap
```

##### {.r-stretch}
#### PlantUML では図の要素の細かな調整が可能

--
## PlantUML
````markdown
```puml {.c}
@startmindmap
<style>
root { BackgroundColor transparent }
</style>
scale 1.2
* コードブロック
** Mermaid
** PlantUML
* コードチャンク
** gnuplot
** pikfit
*** pikchr
*** dpic
@endmindmap
```
````

* MPE で Plantuml Jar Path / Plantuml Server の設定が必要
* 透明な背景色はテーマに合わせやすい
* 図の大きさは scale で調整、中央揃えは `.c` （`.C` ではない）

---
## gnuplot

[gnuplot](http://www.gnuplot.info) は関数とデータの重ね合わせや 3D プロットに対応

##### 関数 $\sin x$ のプロット例 {.c}
```tcl {cmd=gnuplot .hide}
set term svg size 600, 480 dynamic fontscale 2
set output "gnuplot.svg"
unset key
set tic out nomirror
plot sin(x)
```

![](gnuplot.svg){ style="width:50%;" .C }

##### {.r-stretch}
#### 外部ファイルを介しコードチャンクの結果を表示

--
## gnuplot

````markdown
```tcl {cmd=gnuplot}
set term svg size 600, 480 dynamic fontscale 2
set output "gnuplot.svg"
unset key
set tic out nomirror
plot sin(x)
```
````
* SVG 出力の size を dynamic にすると後で大きさの指定が可能
##### {.H}
```markdown
![](gnuplot.svg){ style="width:50%;" .C }
```
* 出力結果の SVG ファイルを読み込み、幅と中央揃えを指定

---
## pikchr
[pikchr](https://pikchr.org/) では非定型の作図が可能

##### 配置を指定した例 {.c .h}

```tcl {cmd=env args=[pikfit -A N -o pikchr] .hide}
box "コード" "ブロック"

L0: line 50%
arrow up 75% then right 50%
box rad 0.1 "Mermaid"
arrow from L0.e down 75% then right 50%
box rad 0.1 "PlantUML"

move from L0.e right 300%
box "コード" "チャンク"

L1: line 50%
arrow up 75% then right 50%
box rad 0.1 "gnuplot"
arrow from L1.e down then right
ellipse  "pikfit"

L2: line 50%
arrow up 75% then right 50%
box rad 0.1 "pikchr"
arrow from L2.e down 75% then right 50%
box rad 0.1 "dpic"
```

![](pikchr.svg){style="width:90%;" .C}

##### {.r-stretch}
#### ラッパーで標準出力をファイルに出力して取り込み

--
## Pikchr
````markdown
```tcl {cmd=env args=[pikfit -o pikchr] .hide}
B0: box "コード" "ブロック"

L0: line 50%
arrow up 75% then right 50%
box "Mermaid"
arrow from L0.e down 75% then right 50%
box "PlantUML"

move from B0.e right 400%
B1: box "コード" "チャンク"

L1: line from B1.e right 50%
arrow up 75% then right 50%
box "gnuplot"
arrow from L1.e down then right
box "pikfit"

L2: line 50%
arrow up 75% then right 50%
box "pikchr"
arrow from L2.e down 75% then right 50%
box "dpic"
```
````
* pikchr を [pikfit]() でラップし出力を SVG ファイルに保存
##### {.H}
```markdown
![](pikchr.svg){style="width:80%;" .C}
```
* 出力結果の SVG ファイルを読み込み、幅と中央揃えを指定

---
## まとめ

### ・コードで図を描きマークダウンと一緒に管理
### ・コードブロックによる様々な作図
  Mermaid ではフロントマターの viewDistance の設定が必要
### ・コードチャンクでは外部ファイルを介し図を取り込み
  標準出力だけに対応するコマンドではラッパーでファイルに出力

--- {data-background-image="" data-background-color=lightgray  data-visibility="uncounted"}

---
## 雑記
* コードチャンクは他の（reveal.js ではない）マークダウンファイルでの動作確認を推奨
  reveal.js ではエラーメッセージを確認できない
##### {.H}
* コードチャンクを .hide で隠せば Shift + Enter で実行可能
  [MPE の不具合](https://github.com/shd101wyy/vscode-markdown-preview-enhanced/issues/1893)のため `Run Code Chunk` では hide オプションを指定したコードチャンクを Shift + Enter で実行できない
