# 攻略數字的計算資料

這裡是攻略裡傷害、打王時間和有效生命的計算程式、輸入和結果。你可以重算、找錯，或是換掉一件裝備看有沒有更好。

算傷害的是 [Path of Building PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2)（下面叫 PoB）。PoB 不會算的部分（例如中毒疊層、陷阱連爆、引爆漩渦），由這裡的腳本補上。

## 安裝（一次就好，只支援 Windows）

需要 Node.js 22 以上、git，和一個 LuaJIT 2.1（x64，要連結 `lua51.dll` 的版本）。

```powershell
git clone https://github.com/davidwangty/poe2
cd poe2
node tools/pob-headless/setup.mjs --tag v0.28.0 --luajit <luajit.exe 的路徑>
```

現在存的結果都在 PoB **v0.28.0** 重算過。換版本以後，數字可能會變。

## 1. 檢查公開的 PoB 代碼（約 5 秒）

```powershell
node calc/verify-codes.mjs          # 全部 38 組
node calc/verify-codes.mjs 剔骨     # 只看一篇
```

它把 [PoB 代碼頁](../kb/06-builds/pob-codes-1.0.md) 的每組代碼放進 PoB，比對頁面寫的生命、護盾和有效生命。差 0.5% 以內算相同。用幽魂當主力的代碼，還會檢查數量有沒有放滿：剩下的精魂放得下再一隻就不通過。**它不比對傷害，** 因為多數流派的傷害要用下面的腳本算。

## 2. 重算攻略的升級表（全部約 5 分鐘）

```powershell
node calc/run.mjs                   # 全部
node calc/run.mjs trap shaman       # 只算這兩篇
```

每一行會和 `calc/<攻略>/out/` 存的結果比對。`✓` 是相同，`✗` 會印出不同的行。

| 資料夾 | 攻略 | 主要腳本 | 算什麼 |
| --- | --- | --- | --- |
| `doomfletch` | [滅世螺旋弓 潛伏者](../kb/06-builds/doomfletch-spiral-volley-infiltrator-1.0.md) | `u10-ladder2`、`u10-rot` | 升級順序；一輪技能要多久、魔力夠不夠 |
| `gas-arrow` | [毒氣箭漩渦 潛伏者](../kb/06-builds/gas-arrow-vortex-infiltrator-1.0.md) | `ga-ladder` | 升級順序 |
| `gas-arrow-es` | [毒氣箭護盾 潛伏者](../kb/06-builds/gas-arrow-shield-infiltrator-1.0.md) | `stages`、`swaps`、`levels`、`pub` | 四個階段的傷害、護盾和能承受的一擊；每一件裝備和輔助換掉差多少 |
| `trap` | [陷阱 潛伏者](../kb/06-builds/infiltrator-trap-1.0.md) | `tr-final2` | 升級順序 |
| `poisonburst` | [毒爆箭 追獵者](../kb/06-builds/poisonburst-arrow-pathfinder-1.0.md) | `pf-ladder2`、`pf-ladshow` | 升級順序，Lv 66／80／90；第二支把結果算成平均傷害 |
| `blade-vortex` | [飛刃風暴 追獵者](../kb/06-builds/acidic-concoction-pathfinder-1.0.md) | `bv-ladder3` | 打王時間，Lv 66／80／90 |
| `infernalist` | [召喚軍團 獄火師](../kb/06-builds/infernalist-minion-army-1.0.md) | `inf6`、`inf-parts`、`inf-lv2`、`pub`、`inf78`、`inf78-tree` | 升級順序；換掉或多買一樣差多少、換主力、感電維持多久；練等的每一段；產生兩篇召喚攻略的公開代碼；[Lv 78 升級清單](../kb/09-characters/infernalist-78-minions-1.0.md)的順序和天賦圖 |
| `shaman` | [召喚軍團 薩滿](../kb/06-builds/shaman-spirit-minion-army-1.0.md) | `sh-lad3`、`sh-parts`、`sh-lv2`、`up81`、`up81-tree` | 升級順序；換掉或多買一樣差多少、昇華、感電維持多久；練等的每一段；[Lv 81 升級清單](../kb/09-characters/shaman-81-minions-1.0.md)的順序和天賦圖 |
| `oil-grenade` | [燃油點燃 古靈軍團](../kb/06-builds/oil-grenade-ignite-gemling-1.0.md) | `guide3`、`lv100` | 升級順序和單件比較；Lv 97–100 的 4 點和輔助 |
| `eviscerate-assassin` | [剔骨 刺客](../kb/06-builds/eviscerate-assassin-1.0.md) | `codes-check` | 三組公開代碼：用一次的傷害、疊滿的傷害、有效生命 |
| `eviscerate-acolyte` | [剔骨 夏烏拉侍僧](../kb/06-builds/eviscerate-acolyte-1.0.md) | `ch-pub`、`lv100` | 三個階段的傷害和有效生命；Lv 94–100 的 7 點 |
| `explosive-concoction` | [爆裂物護盾 追獵者](../kb/06-builds/explosive-concoction-pathfinder-1.0.md) | `stages`、`swaps`、`flask`、`pub` | 五個階段的傷害、護盾和能承受的一擊；藥劑能撐多久和打王時間；每件裝備和輔助單獨換掉差多少；升級順序；產生公開代碼 |
| `doomfletch-master-at-arms` | [滅世螺旋弓 萬兵之主](../kb/06-builds/doomfletch-master-at-arms-1.0.md) | `stages`、`pieces`、`ladder`、`pub` | 三個階段的傷害和能承受的一擊；每件裝備和輔助單獨拿掉差多少；升級順序；產生公開代碼 |
| `oro-flicker-shaman` | [歐羅火閃打 薩滿](../kb/06-builds/oro-flicker-shaman-1.0.md) | `stages`、`pieces`、`ladder` | 三個階段的傷害和能承受的一擊，有沒有戴護符、盛怒、獻祭之火；每件傳奇和輔助差多少；升級表 |
| `poison-spiral` | [毒螺旋弓 刺客](../kb/06-builds/poison-spiral-assassin-1.0.md) | `sv-pub`、`lv100` | 三個階段的傷害和有效生命；Lv 94–100 的 7 點 |

每次執行的參數寫在 [`runs.json`](runs.json)。

## 3. 找更好的裝備或天賦

最快的方法不用改程式。先讓工具把所有傳奇、輔助和天賦排一次名：

```powershell
node tools/dev/pob.mjs "剔骨 刺客" uniques supports nodes
```

第一個參數是代碼頁上的攻略名，也可以是你自己的 PoB 檔（`.xml`）。

要改升級表，就改那個資料夾的腳本，再跑 `node calc/run.mjs <資料夾>` 看差多少。確定要留下新結果時加 `--save`。

## 4. 回報錯誤或更好的做法

開一個 [Issue](https://github.com/davidwangty/poe2/issues) 或 Pull Request，寫上：

1. 哪一篇、哪一個階段。
2. 換了什麼。
3. 換之前和換之後的傷害、有效生命。
4. PoB 代碼，或 `run.mjs` 印出的不同行。
5. 有遊戲內的證據（影片、實測秒數）更好。**模型和遊戲不一樣時，以遊戲為準。**

## 已知的限制

- **裝備多半是範例，** 用市集買得到的詞綴拼的，不是最好的一套。
- **只有上表列的結果能一鍵重算。** 攻略裡其他單件比較的小表，有些當時用臨時腳本算，沒有放上來。
- **毒氣箭漩渦和陷阱的「換一件差幾 %」可能有誤。** 舊的計算在切換武器組時有一個錯，這兩篇的單件比較還沒重算。升級表已經重算，沒有問題。
- **陷阱有一格對不上：** 第 13 步「防具的底」的有效生命 9,513，腳本沒有印出來。
- **有些假設 PoB 不能證明，** 例如一把飛刃每秒打中王幾下。每篇的假設寫在 [`kb/06-builds/research/`](../kb/06-builds/research/)。
- **價格是當天的，** 不在這裡重算。

## 檔案說明

- `lib.mjs`、`*-model.mjs`：共用函式和傷害模型。
- `graph-*.json`：天賦樹的連線，用來檢查每一點都接得上。
- `player-trees-*.json`：公開排行榜上角色的天賦點編號，只用來找路線，沒有名字。
- `base/`、`builds/`、`*.xml`：計算的起點角色。名字、帳號和物品編號都拿掉了。
- `out/`：存下來比對的結果。多數一行是一步。常見欄位：`ehp`／`有效` 是有效生命，`life`／`命` 是生命，`es`／`盾` 是能量護盾，`res`／`抗` 是火／冰／電／混沌抗性，`mana`／`魔` 是魔力，`spi`／`精` 是剩下的精魂。`NaN` 和 `undefined` 是那個流派用不到的欄位。
