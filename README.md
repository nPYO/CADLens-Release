<h1 align="center"><picture><img src="images/cadlens.svg" width="100%" alt="CADLens｜STEP・3D CAD・ガーバービューア（Gerber Viewer）"></picture></h1>

<p align="center">
  <strong>部品を測る。配線を追う。</strong><br>
  日本語版　インストール不要
</p>

<p align="center">
  <a href="https://github.com/nPYO/CADLens-Release/releases/download/v1.0.0.12/CADLens.exe"><img src="images/download.svg" width="334" alt="CADLens.exe をダウンロード　1.0.0.12　Windows x64　234.8 MB"></a>
</p>

| [STEPの組立](https://npyo.github.io/CADLens-Release/#open) | [ガーバー](https://npyo.github.io/CADLens-Release/#esp32) |
|:---:|:---:|
| [![STEPで開いた歯車の組立と取付ベース](docs/img/open.png)](https://npyo.github.io/CADLens-Release/#open) | [![ガーバーとドリルを重ねたESP32用基板の表面](docs/img/esp32.png)](https://npyo.github.io/CADLens-Release/#esp32) |
| [断面](https://npyo.github.io/CADLens-Release/#cut-y)&ensp;[測長](https://npyo.github.io/CADLens-Release/#depth) | [配線](https://npyo.github.io/CADLens-Release/#esp32-stack)&ensp;[穴径](https://npyo.github.io/CADLens-Release/#drill) |

<p align="center">
  <strong><a href="https://npyo.github.io/CADLens-Release/">操作ガイド</a>　<a href="https://npyo.github.io/CADLens-Release/demo/CADLens-Roller.html">3Dを試す</a>　<a href="https://npyo.github.io/CADLens-Release/glossary.html">用語集</a></strong><br>
  <a href="対応形式.md">対応形式</a>　<a href="#コンバートマトリクス">変換表</a>　<a href="https://github.com/nPYO/CADLens-Release/releases/tag/v1.0.0.12">変更点</a>
</p>

## STEPの組立と寸法

STEPファイルを画面にドラッグして開きます。この歯車ユニットでは、断面を動かすとボルトが土台のどこまで入っているか分かります。［測長］で小さい歯車の穴の縁を選ぶと、原本の円から測った直径 **8.5 mm** が表示されます。

| [軸の断面](https://npyo.github.io/CADLens-Release/#cut-y) | [穴径8.5 mm](https://npyo.github.io/CADLens-Release/#diameter) |
|:---:|:---:|
| [![歯車ユニットを切断し、軸とボルトの位置を確認](docs/img/cut-y.png)](https://npyo.github.io/CADLens-Release/#cut-y) | [![オレンジ色の歯車の円を選び、原本から直径8.5000 mmを測った画面](docs/img/diameter.png)](https://npyo.github.io/CADLens-Release/#diameter) |

- **奥の部品を探す**　[部品ツリー](https://npyo.github.io/CADLens-Release/#part-tree)で名前を選ぶか、[分解表示](https://npyo.github.io/CADLens-Release/#explode100)で部品の間隔を広げます。測定値は組み付け時の位置が基準です。
- **加工寸法を確かめる**　[段付き穴の深さ](https://npyo.github.io/CADLens-Release/#depth)や[穴の中心間距離](https://npyo.github.io/CADLens-Release/#gaps)を確認できます。測定結果の「原本」「近似」と単位を確認してください。
- **重さを調べる**　[質量特性](https://npyo.github.io/CADLens-Release/#mass)で体積と表面積を確認し、部品ごとに密度を指定すると質量・重心・慣性モーメントも求められます。

<details>
<summary><strong>1,428部品のSTEPを開く時間</strong></summary>

約242 MBのSTEPを同じPC（Core i5-8500T）で開いた例です。表の時間は各版3回の中央値です。

| 操作 | 1.0.0.11 | 1.0.0.12 |
|---|---:|---:|
| 起動から表示が安定するまで | 31.651秒 | **24.845秒** |
| 表示中の同じSTEPを開き直す | 30.814秒 | **0.622秒** |

同じ形の部品を何度も計算する時間を減らしました。並列で読み込んだ非圧縮のSTEP（.step、.stp）を表示中に同じ場所から開き直すときは、原本を最後まで照合し、内容が同じ場合に計算結果を再利用します。時間は部品の構成やPCによって変わります。[再利用の条件](対応形式.md#読み込み)

</details>

## ガーバーの配線と穴

ガーバー（RS-274X）とExcellonドリルをまとめたZIPは、展開せずにそのまま開けます。まず[基板の表裏](https://npyo.github.io/CADLens-Release/#esp32)を見比べ、次に［製造層］で銅箔と穴だけを残すと、端子から伸びる配線を追えます。

| [層を重ねる](https://npyo.github.io/CADLens-Release/#layers) | [層を離す](https://npyo.github.io/CADLens-Release/#esp32-stack) |
|:---:|:---:|
| [![ESP32用基板の銅箔とドリルを選んだ平面表示](docs/img/esp32-isolate.png)](https://npyo.github.io/CADLens-Release/#layers) | [![表裏の銅箔やシルクを離したESP32用基板](docs/img/esp32-stack.png)](https://npyo.github.io/CADLens-Release/#esp32-stack) |

- **取付穴の位置を測る**　このESP32用I/O基板の外形は **140 × 90 mm** です。左右の穴の中心を選ぶと、[取付ピッチが130 mm](https://npyo.github.io/CADLens-Release/#board-unit)と分かります。[穴径](https://npyo.github.io/CADLens-Release/#drill)も測れます。表示単位は mm・mil・inch から選べます。
- **表裏の配線を見比べる**　[銅箔・レジスト・シルクを切り替え](https://npyo.github.io/CADLens-Release/#layers)、必要な層だけを重ねます。疑似3Dの層間隔は表示用で、測長には平面の原寸を使います。
- **筐体の図面と照合する**　[全層をDXFに保存](https://npyo.github.io/CADLens-Release/#board-export)できます。非表示の層も含みます。製造には元のガーバーとドリルデータを使ってください。

[ガーバーZIPの開き方と仕上がり色](https://npyo.github.io/CADLens-Release/#gerber)　[多層基板の表示例](https://npyo.github.io/CADLens-Release/#board-stack)　[基板の用語を図で見る](https://npyo.github.io/CADLens-Release/glossary.html#pcb)

## 注釈と3Dの共有

[文字や矢印を付けたり](https://npyo.github.io/CADLens-Release/#markup)、測定結果を［固定］したりできます。注釈は原本と同じフォルダーに自動保存されます（例 `部品.step.markup.json`）。相手に見せたい内容を確認してから、［ファイル］→［変換して保存］で[オフラインHTML](https://npyo.github.io/CADLens-Release/#offline-save)を選びます。CADLensが入っていないPCでも、HTMLファイルを1つ開くだけで確認できます。

[**卓上ローラーをブラウザーで動かす**](https://npyo.github.io/CADLens-Release/demo/CADLens-Roller.html)　[操作ガイドで試す・HTMLを保存](https://npyo.github.io/CADLens-Release/#demo)

[![卓上ローラーの回転と分解の操作例。選ぶと3Dサンプルが開きます](docs/img/roller.gif)](https://npyo.github.io/CADLens-Release/demo/CADLens-Roller.html)

この例は28部品の3MFから作ったHTMLです。ドラッグで回転し、スライダーで分解できます。［ゴムリング］のチェックを外すと、リングと赤い注釈が一緒に消えます。立体の表示にはWebGL 2が必要です。

## 目的別の操作ガイド

| 目的 | 実画面で手順を見る |
|---|---|
| 組立の内側を見る | [分解と復元](https://npyo.github.io/CADLens-Release/#explode100)　[部品を移動](https://npyo.github.io/CADLens-Release/#move)　[断面を比較](https://npyo.github.io/CADLens-Release/#cut-planes) |
| 基板を確認する | [表と裏を切り替える](https://npyo.github.io/CADLens-Release/#esp32)　[配線を層別に見る](https://npyo.github.io/CADLens-Release/#esp32-stack)　[取付ピッチを測る](https://npyo.github.io/CADLens-Release/#board-unit) |
| 寸法を確認する | [測長の始め方](https://npyo.github.io/CADLens-Release/#pick)　[交点と仮想交点](https://npyo.github.io/CADLens-Release/#intersection)　[原本と近似の違い](https://npyo.github.io/CADLens-Release/#mesh-measure) |
| 図面や別形式の立体を開く | [2D図面](https://npyo.github.io/CADLens-Release/#drawing)　[PDFに注釈](https://npyo.github.io/CADLens-Release/#markup-pages)　[Parasolid](https://npyo.github.io/CADLens-Release/#parasolid)　[3D PDF](https://npyo.github.io/CADLens-Release/#u3d) |
| 形状を渡す | [精密形状とメッシュ](https://npyo.github.io/CADLens-Release/#save-exact)　[図面の変換](https://npyo.github.io/CADLens-Release/#drawing-save)　[オフラインHTMLの見方](https://npyo.github.io/CADLens-Release/#offline) |

[図解用語集（137語・図37点）](https://npyo.github.io/CADLens-Release/glossary.html)で、[メッシュとソリッド](https://npyo.github.io/CADLens-Release/glossary.html#shape)、[穴と穴の距離](https://npyo.github.io/CADLens-Release/glossary.html#distance)、[重心と慣性モーメント](https://npyo.github.io/CADLens-Release/glossary.html#properties)を図で確認できます。

## 対応形式

| 届いたファイル | 確認できること |
|---|---|
| **STEP・STPZ・IGES・BREP** | 取得できた精密形状の測長と形式変換。STPZは圧縮したSTEP |
| **ガーバーZIP** | 基板の表裏、製造層の重なりと穴径。疑似3Dで層を離して確認 |
| **eDrawings・SOLIDWORKS** | 対応する部品・組立・保存図面。SLDPRT・SLDASMでは原本の立体を確認できる場合に精密測定も可能 |
| **DXF・DWG・PDF・CALS** | 平面図や印刷ページの確認。PDFは対応する3D形状も表示 |
| **U3D・PRC・3D PDF** | 対応する立体の配置、面の色、近似寸法。PDFは平面プレビューに対応 |
| STL・OBJ・PLY・GLB・3MF | 面や線の表示と近似測定。OBJ・PLY・GLBは対応する面色と線色も表示 |
| **Parasolid** | V38.0までの一部の立体。原本の面や辺を使った測定と条件付きの精密変換 |
| CATIA・Inventor・Solid Edge・Creo・NX・JTなど | 読み取れる形状と配置。元データと同じフォルダーに参照部品が必要な場合あり |

[拡張子ごとの対応範囲と制限](対応形式.md#読み込み)をご確認ください。保存世代や記録方法によって開けないファイルがあります。

## コンバートマトリクス

［ファイル］→［変換して保存］で出力形式を選ぶと、失われる情報を保存前に確認できます。

<picture><img align="texttop" src="images/convert-solid.svg" width="22" height="22" alt=""></picture>&nbsp;原本の精密形状　 <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt=""></picture>&nbsp;面や線を保存　 <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt=""></picture>&nbsp;条件付き　 <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt=""></picture>&nbsp;表示用　 <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt=""></picture>&nbsp;対象外

| 読み込んだ形状 | STEP・STPZ・IGES・BREP | DXF・DWG | OBJ・PLY・GLB | STL・3MF | PRC・3D PDF | HTML | PNG |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| STEP・STPZ・IGES・BREP | <picture><img align="texttop" src="images/convert-solid.svg" width="22" height="22" alt="原本の精密形状" title="原本の精密形状"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| Parasolid・SLDPRT・SLDASM | <picture><img align="texttop" src="images/convert-solid.svg" width="22" height="22" alt="原本の精密形状" title="原本の精密形状"></picture>&nbsp;<picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| STL・OBJ・PLY・GLB・3MF | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| EPRT・EASM・JT・3DXML・他の立体 | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| PRC・U3D・3D PDFの立体 | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| DXF・DWG・ガーバー基板 | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| EDRW・SLDDRW・HP-GL・XPSなどの線だけの図面 | <picture><img align="texttop" src="images/convert-conditional.svg" width="22" height="22" alt="条件付き" title="条件付き"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| 文字だけの平面図 | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-geometry.svg" width="22" height="22" alt="面や線を保存" title="面や線を保存"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> |
| 平面PDF・CALS | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-unavailable.svg" width="22" height="22" alt="対象外" title="対象外"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> | <picture><img align="texttop" src="images/convert-view.svg" width="22" height="22" alt="表示用" title="表示用"></picture> |

- **精密形状が必要なとき**は「B-rep」を選びます。Parasolid・SOLIDWORKSは全立体を確認できた場合に使えます。「分割面・線」は表示用の三角形や線分を渡す方法です。曲面、閉立体、設計履歴は復元できません。
- **単位が不明なとき**は、元の寸法が分かれば［元の長さ単位］を指定してください。STEP系、IGES、BREP、GLB、3MF、PRC、3D PDFには単位が必要です。STL、3MF、PRC、3D PDFは三角形があるときだけ選べます。独立した線は残りません。
- **DXF・DWG** は平面の線や文字、立体の三角形や線分に対応。立体の頂点は元のXYZ座標で保存します。平面への自動投影は行いません。
- **HTML** は保存済み注釈を含む閲覧用ファイルです。共有前に部品名や注釈の内容を確認してください。ほかの変換先にはCADLensの注釈を含めません。**PNG** は表示中の平面ページ1枚を保存します。
- **ガーバー** は非表示も含めた全層の平面形状が対象です。疑似3Dの層間隔、工具番号、露光極性は保存しません。基板製造用データは再生成できません。

入出力には形式ごとの制限があります。部品の非表示・移動、分解、断面で元の形状や保存範囲は変わりません。

[保存手順を見る](https://npyo.github.io/CADLens-Release/#save-menu)　｜　[色・曲線・寸法の引き継ぎ条件](対応形式.md#出力)

## 使い始める

1. Windows x64で [**CADLens.exe**（約234.8 MB）](https://github.com/nPYO/CADLens-Release/releases/download/v1.0.0.12/CADLens.exe) を保存します。配布ファイルは未署名です。
2. EXEをダブルクリックし、図面やモデルをウィンドウへドラッグします。［開く］からも選べます。
3. ［測長］で測りたい部分を選び、結果の「原本」「近似」と単位を確認します。

### 更新通知

起動時に一度だけ、バックグラウンドでGitHubの最新の正式版を確認します。図面やファイル名、設定は送信しません。通信できないときも、そのまま作業を続けられます。

- **［ダウンロードページを開く］** で、その版の変更点とEXEをブラウザーに表示します。自動でインストールすることはありません。
- **［後で］** を選ぶと、次の起動時にもお知らせします。チェックを入れてから閉じると、さらに新しい版が出るまで通知しません。

<details>
<summary><strong>操作・キー操作・測長の手引き</strong></summary>

## 主な操作

|操作|方法|
|---|---|
|回転・移動（3D）|ツールバーで回転と移動を切り替えて左ドラッグ。Shift＋カーソルキーで5°ずつ回転。右・中央ドラッグで移動|
|回転（平面）|平面DXF・平面PDFでは時計回り／反時計回りの90°回転アイコンで滑らかに回転。PDFのページ移動でも向きを維持|
|ページ送り（平面PDF）|前ページ／次ページのアイコンボタンで移動。現在のページ番号も表示|
|拡大・縮小|マウスホイール、ツールバー、＋／−キー（テンキーを含む）|
|平行移動|カーソルキー（↑↓←→）でも移動可能|
|全体表示|全体表示ボタン、または F／Home キー。測長・選択・分解の状態は維持|
|視点（3D）|等角・上面・正面・右面に切替|
|分解表示|「分解」で開始（初期25%）。分解量は調整可能。「分解」の再押下で0%に復元|
|リセット|視点・倍率・分解・測長・部品表示を初期状態に戻す|
|GPU支援|画面右上のアイコンでGPU／CPUを切替|

3Dの横回転は360°を越えて何周でもできます。縦回転は正面から上下に各90°、合計180°です。真上・真下で止まるので、上下が逆さになって手前側の横の動きが反転するのを防げます。**底面を見るには［正面］から上へドラッグ**します。Shift＋↑なら5°ずつ、18回で真下からの表示になります。[回転の手順を見る](https://npyo.github.io/CADLens-Release/#rotation)

平面DXF・平面PDFは用紙の向きで操作します。メニューやダイアログを開いている間と入力欄の編集中は、矢印キーで図が動きません。詳しい操作はヘルプメニューでも確認できます。

### 断面と分解表示

| 組み付けた状態 | 内部の配置 |
|:---:|:---:|
| ![組み付けたケースとふた](images/assembled.png) | [![分解量を調整して仕切りと取っ手を確認](images/screenshot.png)](https://npyo.github.io/CADLens-Release/#explode100) |

### 部品の選択・表示

モデルで部品をクリックすると、［構成部品］でその行までスクロールします。部品名を1回クリックするか、一覧の↑↓キーで選ぶと、隠れている部品の位置も透かして確認できます。解除するには空白をクリックします。

| [組立をツリーで表示](https://npyo.github.io/CADLens-Release/#part-tree) | [別ウィンドウで操作](https://npyo.github.io/CADLens-Release/#part-tree) |
|:---:|:---:|
| [![親子で構成された卓上ローラーの部品一覧](docs/img/part-tree.png)](https://npyo.github.io/CADLens-Release/#part-tree) | [![本体から切り離した構成部品ウィンドウ](docs/img/tree-floating.png)](https://npyo.github.io/CADLens-Release/#part-tree) |

- **親のチェック**を外すと配下がすべて非表示になり、入れるとまとめて再表示できます。三角印では枝だけを開閉できます。←→キーで枝の開閉と親子間の移動ができます。階層情報がない場合は通常の一覧になります。
- **［別ウィンドウ］**で一覧を本体の外に移せます。［本体に戻す］または一覧の［×］で右側に戻ります。
- 部品が自分自身や祖先に戻る参照は、循環を知らせて読込を止めます。
- **Ctrl＋クリック**で部品を追加選択・解除できます。選んだ部品の右クリックで［非表示］を選び、一覧のチェックで再表示できます。

### 測長

［測長］を押して、測りたい位置にマウスを合わせます。初めは自動で候補が選ばれます。緑の印と候補名を確認してクリックしてください。選択が確定すると水色や橙に変わります。

- **点を選ぶ**　端点・中点・中心などに近づけます。最初の点で座標、次の点で距離とX・Y・Zの差を確認できます。点から直線や平面へ垂直に下ろせる場合は、交わる位置を「垂足」として示します。[点から辺までの垂直距離を測る](https://npyo.github.io/CADLens-Release/#perpendicular)
- **組み合わせた部品を測る**　始点を選び、相手の部品にマウスを合わせ、「交点」「接触点」「接続点」のどれが選ばれているか確認します。延長線や延長面の上にある交点は「仮想交点」と表示します。[交点と仮想交点を比べる](https://npyo.github.io/CADLens-Release/#intersection)
- **辺や面を選ぶ**　辺の長さ、面積、円の直径と円周、円弧の長さ、楕円の長径と短径などが分かります。2つの要素を選ぶと、組み合わせに応じて最短距離や角度を表示します。
- **候補を絞る**　線の上では辺全体、少し離れた位置では線上の点を選べます。近くに候補が多いときは拡大し、［点］［辺］［面］のいずれかを指定します。［クリア］で選択を解除し、自動判定に戻ります。

3Dの測長中は左または右ドラッグで回転、中央ドラッグで移動、ホイールで拡大・縮小できます。部品を移動・分解しても、測定値は元の位置を基準にします。［測長］をもう一度押すか、［測定終了］または Esc で終了します。

STEP・IGES・BREPで取得できた原本形状と、Parasolid・SLDPRT・SLDASMで確認できた立体は精密測定に対応します。大きなSTEPで「クリックで原本を確認」と表示されたら、部品をクリックして原本の読み込みを待ちます。メッシュを使った値は近似です。結果欄の「原本」「近似」と表示単位をご確認ください。平面PDFとCALSは測長の対象外です。

</details>

<details>
<summary><strong>ファイル関連付けの設定</strong></summary>

## ファイルの関連付け

［ファイル］→［ファイル関連付け］で、Windowsの［プログラムから開く］にCADLensを追加できます。**ダブルクリックで起動するアプリは変わりません。**

| 操作したいこと | 手順と結果 |
|---|---|
| STEPだけを登録する | ［すべて外す］→ .stp をチェック →［別名も選択］→ .step を含む2件を確認 →［候補に登録］ |
| チェックだけを外す | ［すべて外す］を押します。登録済みの候補は残ります。 |
| 登録を外す | 対象だけにチェックを付け、［選択分の登録解除］を押します。CADLensが既定なら、先にWindowsの設定で既定を戻します。 |

初めて開いたときに登録の履歴がなければ、PDF以外にチェックが入っています。ボタンの上でポインターを止めると、処理内容や押せない理由を確認できます。

[実画面で見る登録と解除・既定のアプリ・別名11組](https://npyo.github.io/CADLens-Release/#register)

</details>

## 配布資材とライセンス

以下の2資材を配布しています。通常利用に必要なのはCADLens.exeだけです。

|資材|サイズ|用途|
|---|---:|---|
|[CADLens.exe](https://github.com/nPYO/CADLens-Release/releases/download/v1.0.0.12/CADLens.exe)|234,813,440 B（約234.8 MB）|Windows x64用の単一実行ファイル|
|[CADLens-1.0.0.12-relink.zip](https://github.com/nPYO/CADLens-Release/releases/download/v1.0.0.12/CADLens-1.0.0.12-relink.zip)|906,055,067 B（約906.1 MB）|OCCTの対応ソース、再リンク用オブジェクト、手順・ライセンス通知|

CADLensのアプリケーション部分のソースは非公開です。内蔵OCCT 8.0.2はGNU LGPL v2.1およびOCCTの例外条項に従い、その他の第三者コンポーネントは各ライセンスに従います。利用者は、OCCTの改変版とCADLensを再リンクすること、およびその改変のデバッグに必要な逆解析を行うことができます。

再リンク用ZIPにはMSVC／Windows SDK等の開発環境は同梱しません。再リンクには適法に使用できる対応ツールチェーンが必要です。個人・組織による開発ツールの利用資格は各ツールのライセンスに従ってください。

**CADLens.exe のSHA-256**

```text
6028DB613A3506E6E49E30B1A3AAC9377540124D2DFE2D34009516A522878390
```

**CADLens-1.0.0.12-relink.zip のSHA-256**

```text
AA2CFD4E2050444EB8CD2EFF7E6D900895D434AA5081D8887F9FA86284467374
```

## バージョン

公開版は **CADLens 1.0.0.12** です。
アプリ内のヘルプ「操作・対応形式・バージョン情報」またはEXEのプロパティからバージョンを確認できます。

[更新履歴](CHANGELOG.md)
