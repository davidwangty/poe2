<!-- meta: updated=2027-01-01; version=1.0.1; time=12 分鐘; for=想邊走邊丟、不用停下來打，又想很耐打的人 -->
<!-- companion: companion-data-explosive-concoction-pathfinder.js | EXPLOSIVE_CONCOCTION_PATHFINDER_TREE_DATA | COMPANION_EXPLOSIVE_CONCOCTION_PATHFINDER | explosive-concoction-pathfinder-tree-data.js -->

# 爆裂物護盾追獵者：空手邊走邊丟

遊俠從 1 級開始。主手空著，丟 爆裂物 (Explosive Concoction)，一次三瓶，落地爆炸。血只有 1 點，全部靠能量護盾。生命藥劑會一直回護盾。

> [!KEY] 三個重點
> 1. **很耐打，也很便宜。** Lv 65 換裝約 2 神聖。Lv 97 護盾 8,775、物理單擊可扛 10,014、藥劑每秒回 1,337 護盾，免疫混沌傷害。
> 2. **打王慢。** 對頂級頭目每秒只有 5.2 萬（只算一瓶打中）。剔骨侍僧是 481 萬。灰燼仲裁者大約要 2 分鐘。
> 3. **打的是魔力藥劑的充能。** 每丟一次用 5 充能。充能乾掉，傷害只剩四成。

<!-- legend -->

## 贏在哪、輸在哪

<!-- compact -->
| 項目 | 這套，Lv 97 | 28 位硬派高手的中位數 |
| --- | --- | --- |
| 物理單擊 | **10,014** | 9,052 |
| 元素單擊 | **35,700–38,600** | 31,164 |
| 混沌單擊 | **免疫** | 24,628 |
| 護盾充能 | 每秒 1,097 | 每秒 1,128 |

硬派高手是 Lv 96–100 的遊俠和暗影，從公開角色讀來的。我們的物理數字有算光環裡的 衰弱 (Enfeeble)，沒有它是 9,113。

- **源源不絕的怪：** 最強的一項。生命藥劑開著時每秒回 1,337，不用等護盾充能，也不用打中敵人。
- **打不到的王：** 回復不靠打中敵人，所以躲招時照樣回。缺點是藥劑本身要充能，看[藥劑能撐多久](#藥劑能撐多久)。
- **一下高傷害：** 物理是弱點。10,014 以上的物理重擊會直接死，紅色大招一定要躲。
- **清圖：** 邊走邊丟，不用站著。爆炸半徑 2.4–2.8 公尺，比我們建議的 4.6–5 公尺小很多，靠一次三瓶補。
- **缺點：** 打王慢，要顧兩瓶藥劑，要記得放恢復期。

## 怎麼運作

- **一次三瓶。** 爆裂物本身一瓶，多重射擊 II (Multishot II) 再加兩瓶，一共三瓶。三瓶的爆炸可以重疊，頭目身上實際中幾瓶 ⚠️待遊戲內驗證。本頁的每秒傷害只算一瓶，站得近、三瓶都中就是三倍。
- **點燃會多丟小瓶。** 爆裂物對附近著火的敵人多丟小型藥劑。先放 烈焰之牆 (Flame Wall) 把怪點著。小瓶沒有算進傷害。
- **血 1 點。** 異靈之體 (Chaos Inoculation) 讓最大生命變 1，換來免疫混沌傷害和流血。
- **藥劑回護盾。** 薛朗的背包 (Shavronne's Satchel) 讓藥劑的生命回復同時回護盾。耐久靈藥 (Enduring Elixirs) 讓生命藥劑的效果不會在滿血時消失。

### 藥劑能撐多久

都是用 PoB 讀到的充能速度算的，沒有在遊戲裡計時，⚠️待遊戲內驗證。

<!-- compact -->
| 藥劑 | 有 烏特雷的儀式 (Uhtred's Rite) | 沒有 |
| --- | --- | --- |
| 生命藥劑 | 可以一直開 | 約 58 秒 |
| 魔力藥劑，邊丟邊用 | 滿瓶約 48 秒 | 約 33 秒 |
| 魔力藥劑乾了以後 | 傷害剩 42% | 傷害剩 13% |

所以烏特雷的儀式是這套最重要的輔助。它插在 恢復期 (Convalescence)，每 30 秒給 30 秒的滿溢聖杯。

## 從 1 級到 97 級

<!-- steps -->
1. **Lv 1–21：用弓。** 技能照[毒爆箭矢攻略的練等](poisonburst-arrow-pathfinder-1.0.md#練等lv-1-到-64)，天賦點照這頁 #1 到 #6。
2. **Lv 22：第 1 次昇華，** 點 釀造靈藥 (Brew Concoction)，拿到爆裂物。主手的弓拿掉，換上 船拖刑 (Keelhaul)，它讓魔力藥劑自己長充能。
3. **Lv 38：第 2 次昇華，** 點 女術者之道 (Path of the Sorceress)。你會多一個女術者的起點，開始點護盾。
4. **Lv 65：一次換成護盾版。** 點異靈之體，換上薛朗的背包、鮮血搖籃和火焰之花。清單在下面。
5. **Lv 79：第三個珠寶插槽。** 之後補藥劑和範圍的大點，Lv 97 點完。

<!-- compact -->
| 階段 | 每秒傷害 | 有效生命 | 物理單擊 | 藥劑每秒回 |
| --- | --- | --- | --- | --- |
| Lv 32，剛換爆裂物 | 650 | 1,700 | 1,000 | — |
| Lv 45 | 2,500 | 5,200 | 2,500 | — |
| Lv 65，剛換完 | 1.3 萬 | 16,800 | 5,200 | 798 |
| Lv 80 | 3.2 萬 | 26,100 | 7,900 | 798 |
| Lv 97 | 5.2 萬 | 33,000 | 10,000 | 1,337 |

每秒傷害都是對頂級頭目、只算一瓶。

> [!TIP] Lv 31–38 先借 11 點
> 遊俠區的點在 Lv 32 點完，女術者的起點要 Lv 38 才開。中間的點先放技能速度、範圍傷害和攻擊元素傷害這種小點，第 2 次昇華後花金幣退掉。圖上沒有畫這些點。

## Lv 65 換裝

- [ ] **薛朗的背包 (Shavronne's Satchel)**，<!--p:薛朗的背包-->3.1 崇高<!--/p-->。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Shavronne's%20Satchel%22%2C%22type%22%3A%22Fine%20Belt%22%2C%22filters%22%3A%7B%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)。沒有它，藥劑回不了護盾。
- [ ] **鮮血搖籃 (Cradle of Blood)**，<!--p:鮮血搖籃-->1 神聖<!--/p-->。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%5D%7D%5D%2C%22name%22%3A%22Cradle%20of%20Blood%22%2C%22type%22%3A%22Anemic%20Flask%22%2C%22filters%22%3A%7B%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)。挑最大充能高的，範圍是 200–400%。
- [ ] **火焰之花 (Fireflower)，火焰技能等級 +3**，約 3 混沌。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_599749213%22%2C%22value%22%3A%7B%22min%22%3A3%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22name%22%3A%22Fireflower%22%2C%22type%22%3A%22Solar%20Amulet%22%2C%22filters%22%3A%7B%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)。+4 約 8–10 混沌。
- [ ] **烈日碎片 (Sunsplinter)，火焰技能等級 +1**，約 1–4 混沌。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_599749213%22%2C%22value%22%3A%7B%22min%22%3A1%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22name%22%3A%22Sunsplinter%22%2C%22type%22%3A%22Array%20Buckler%22%2C%22filters%22%3A%7B%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)。
- [ ] **終極生命藥劑 (Ultimate Life Flask)**，挑回復量和獲得充能。
- [ ] **能量護盾胸甲 650 以上、兩種抗性**，約 1 混沌。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22pseudo.pseudo_total_elemental_resistance%22%2C%22value%22%3A%7B%22min%22%3A50%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22filters%22%3A%7B%22type_filters%22%3A%7B%22filters%22%3A%7B%22category%22%3A%7B%22option%22%3A%22armour.chest%22%7D%7D%7D%2C%22equipment_filters%22%3A%7B%22filters%22%3A%7B%22es%22%3A%7B%22min%22%3A650%7D%7D%7D%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)
- [ ] **頭盔 350 以上**，約 1 混沌。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22pseudo.pseudo_total_elemental_resistance%22%2C%22value%22%3A%7B%22min%22%3A40%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22filters%22%3A%7B%22type_filters%22%3A%7B%22filters%22%3A%7B%22category%22%3A%7B%22option%22%3A%22armour.helmet%22%7D%7D%7D%2C%22equipment_filters%22%3A%7B%22filters%22%3A%7B%22es%22%3A%7B%22min%22%3A350%7D%7D%7D%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)
- [ ] **手套 110 以上**，約 1 崇高。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22pseudo.pseudo_total_elemental_resistance%22%2C%22value%22%3A%7B%22min%22%3A40%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22filters%22%3A%7B%22type_filters%22%3A%7B%22filters%22%3A%7B%22category%22%3A%7B%22option%22%3A%22armour.gloves%22%7D%7D%7D%2C%22equipment_filters%22%3A%7B%22filters%22%3A%7B%22es%22%3A%7B%22min%22%3A110%7D%7D%7D%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)
- [ ] **鞋子 200 以上、移動速度 30%**，約 2 混沌。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22pseudo.pseudo_total_elemental_resistance%22%2C%22value%22%3A%7B%22min%22%3A40%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_2250533757%22%2C%22value%22%3A%7B%22min%22%3A30%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22filters%22%3A%7B%22type_filters%22%3A%7B%22filters%22%3A%7B%22category%22%3A%7B%22option%22%3A%22armour.boots%22%7D%7D%7D%2C%22equipment_filters%22%3A%7B%22filters%22%3A%7B%22es%22%3A%7B%22min%22%3A200%7D%7D%7D%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)
- [ ] **兩枚 三相戒指 (Prismatic Ring)**，攻擊附加火焰傷害加抗性，約 1–4 崇高。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22pseudo.pseudo_total_elemental_resistance%22%2C%22value%22%3A%7B%22min%22%3A40%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_1573130764%22%2C%22value%22%3A%7B%22min%22%3A25%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22filters%22%3A%7B%22type_filters%22%3A%7B%22filters%22%3A%7B%22category%22%3A%7B%22option%22%3A%22accessory.ring%22%7D%7D%7D%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D)

換裝當天：

<!-- steps -->
1. **先穿裝備，最後才點異靈之體。** 沒有護盾就點，血只剩 1 會馬上死。
2. **看能力值。** 要 113 敏捷、121 智慧、20 力量。Lv 97 要 157 敏捷、157 智慧。
3. **設精魂。** 看[精魂怎麼分](#精魂怎麼分)。
4. **看三種元素抗性都到 75%，** 再去低階輿圖試。混沌抗性不用管。

> [!WARNING] 火焰之花會燒你
> 每點燃一個敵人，你受到 100 火焰傷害。一次點著一大群怪會扣很多護盾。

## 怎麼打

### 打王

<!-- steps -->
1. **放 時空鎖鏈 (Temporal Chains) 和烈焰之牆。** 王變慢，你的爆裂物也會多丟小瓶。
2. **開生命藥劑和魔力藥劑，邊走邊丟。** 丟近一點，三瓶才會疊在王身上。
3. **恢復期好了就放。** 它給聖杯，兩瓶藥劑都補充能。
4. **王飛走或躲招時不用停。** 護盾照回。紅色大招一定要躲。

打灰燼仲裁者這種 427 萬血的王：三瓶都中約 27 秒，只中一瓶約 2 分 10 秒。

**想打王快一點：** 爆裂物的多重射擊 II 換成 疾速攻擊 II (Rapid Attacks II)，增幅光環 II 換成 集中範圍 (Concentrated Area)。變成每次一瓶、半徑 1.7 公尺，每秒 12.9 萬，同一隻王約 46 秒。平常三瓶能疊在一起的話，反而不用換。

### 清地圖

<!-- steps -->
1. 走到怪群邊，烈焰之牆放在怪要來的方向。
2. 邊走邊丟，丟在怪最密的地方。
3. 恢復期好了就按，不要等充能乾掉。

## 技能與輔助

<!-- wide -->
| 技能 | 輔助 | 說明 |
| --- | --- | --- |
| **爆裂物 (Explosive Concoction)** | 元素武裝 II (Elemental Armament II)、多重射擊 II (Multishot II)、火焰同調 (Fire Attunement)、火焰專精 (Fire Mastery)、增幅光環 II (Magnified Area II) | 主力。主手一定要空著 |
| **烈焰之牆 (Flame Wall)** | 延長持續時間 II (Prolonged Duration II)、火焰專精 (Fire Mastery) | 丟之前先放，點燃敵人 |
| **恢復期 (Convalescence)** | 烏特雷的儀式 (Uhtred's Rite) | 補兩瓶藥劑的充能。約 <!--p:烏特雷的儀式-->93 崇高<!--/p--> |
| **瀆神 (Blasphemy)** | 衰弱 (Enfeeble)、增幅光環 II (Magnified Area II) | 衰弱變成光環，走過去就中 |
| **時空鎖鏈 (Temporal Chains)** | 專注詛咒 (Focused Curse)、緩速強度 (Slow Potency)、延長持續時間 II (Prolonged Duration II) | 打王時手動放 |
| **煉金師恩惠 (Alchemist's Boon)** | — | 藥劑自己長充能。有 30 精魂就先開 |

Lv 65 前爆裂物少插一顆 火焰專精，Lv 80 前補上。

### 精魂怎麼分

任務給 100，火焰之花給 15，合計 115。

<!-- compact -->
| 等級 | 開什麼 | 精魂 |
| --- | --- | --- |
| 22 起 | 煉金師恩惠 (Alchemist's Boon) | 30 |
| 65 起 | 上面那個，加瀆神 55、恢復期 30 | 115 |

<!-- details: 每顆寶石的等級和取得方式 -->

| 寶石 | 切割分頁 | 最低等級 | 你要用的等級 | 怎麼啟動 |
| --- | --- | --- | --- | --- |
| 爆裂物 (Explosive Concoction) | 不用切 | — | 跟角色等級走 ⚠️待遊戲內驗證 | 釀造靈藥直接給，放快捷鍵 |
| 烈焰之牆 (Flame Wall) | 元素 | 1 | 18（Lv 78） | 放快捷鍵 |
| 衰弱 (Enfeeble) | 秘巫 | 3（Lv 6） | 18（Lv 78）。太低對高等怪沒用 | 插進瀆神 |
| 時空鎖鏈 (Temporal Chains) | 元素 | 7（Lv 22） | 18（Lv 78） | 放快捷鍵 |
| 瀆神 (Blasphemy) | 秘巫，精魂寶石 | 8（Lv 26） | 隨角色升 | 在精魂畫面開啟 |
| 煉金師恩惠 (Alchemist's Boon) | 弓，精魂寶石 | 4（Lv 10） | 隨角色升 | 在精魂畫面開啟 |
| 恢復期 (Convalescence) | 元素，精魂寶石 | 4（Lv 10） | 隨角色升 | 開啟後要再按一次才放 |

<!-- /details -->

## 昇華

<!-- compact -->
| 順序 | 昇華大點 | 作用 |
| --- | --- | --- |
| 1（Lv 22） | 釀造靈藥 (Brew Concoction) | 給你爆裂物 |
| 2（Lv 38） | 女術者之道 (Path of the Sorceress) | 多一個女術者的起點和 5 點天賦，可以點護盾 |
| 3（Lv 60） | 耐久靈藥 (Enduring Elixirs) | 生命藥劑一直回 |
| 4（Lv 65） | 無情追獵 (Relentless Pursuit) | 不受緩速 |

## 天賦

圖上共 125 點，Lv 97 點完：升級 96 點、戰役任務 24 點、女術者之道 5 點。

![爆裂物護盾追獵者天賦路線](assets/explosive-concoction-pathfinder-1.0-tree.svg)

> [!TIP] 在遊戲裡直接看到要點哪裡
> 1. 下載 [explosive-concoction-pathfinder-lv1-97.build](planner/explosive-concoction-pathfinder-lv1-97.build)。
> 2. 放進 `文件\My Games\Path of Exile 2\BuildPlanner` 資料夾。
> 3. 進遊戲打開天賦畫面，流派規劃會標出每一點。
>
> 檔案照官方格式產生，還沒在遊戲內實測。讀不到的話，就對照上面的圖。

「等級」是估的，任務點數拿得早就會早一點。

<!-- tabs: explosive-concoction-pathfinder-tree -->
<!-- tab: 1. 遊俠區 -->

弓和爆裂物都用得到的攻擊、元素和藥劑點。

<!-- compact -->
| # | 累計 | 等級 | 大點 | 效果 |
| --- | --- | --- | --- | --- |
| 1 | 5 | 1 | 敏銳本能 (Honed Instincts) | 增加10%投射物速度、增加6%攻擊速度、+10敏捷 |
| 2 | 8 | 7 | 止血 (Staunching) | 生命藥劑每秒獲得0.25充能、+10力量 |
| 3 | 14 | 10 | 駕馭元素 (Harness the Elements) | 每對敵人施加一種元素異常狀態，增加20%傷害 |
| 4 | 15 | 10 | 珠寶插槽 ([Jewel] Socket) | 插一顆珠寶 |
| 5 | 20 | 14 | 吸收之力 (Imbibed Power) | 若你在過去8秒內使用過藥劑，增加6%攻擊速度、若你在過去8秒內使用過生命藥劑，增加25%傷害 |
| 6 | 28 | 19 | 催化 (Catalysis) | 增加20%攻擊元素傷害、承受的5%擊中物理傷害視為1種隨機元素傷害 |
| 7 | 33 | 27 | 癱瘓打擊 (Maiming Strike) | 增加25%攻擊傷害、攻擊擊中時有25%機率造成癱瘓 |
| 8 | 36 | 28 | 騰雲踏霧 (Step Like Mist) | 增加4%移動速度、增加15%魔力回復率、+5點敏捷與智慧 |
| 9 | 38 | 29 | 正念覺察 (Mindful Awareness) | 增加24%閃避值、增加24%最大能量護盾 |
| 10 | 41 | 32 | 行雲流水 (Flow Like Water) | 增加8%技能速度、+5點敏捷與智慧 |

<!-- tab: 2. 到 Lv 65 -->

從女術者的起點開始點護盾。最後一點是異靈之體，等裝備齊了再點。

<!-- compact -->
| # | 累計 | 等級 | 大點 | 效果 |
| --- | --- | --- | --- | --- |
| 11 | 46 | 38 | 純淨能量 (Pure Energy) | 增加30%最大能量護盾、+10智慧 |
| 12 | 48 | 38 | 抑制護盾 (Dampening Shield) | 增加28%最大能量護盾、增加等同於你12%最大能量護盾的暈眩門檻、增加等同於你12%最大能量護盾的異常狀態門檻 |
| 13 | 63 | 43 | 熔炎送葬 (Cremation) | 獲得等同於6%元素傷害的額外火焰傷害、傷害穿透18%火焰抗性 |
| 14 | 67 | 45 | 燃盡 (Burnout) | 所有火焰技能的等級+1、加快15%你造成的點燃造成傷害的速度 |
| 15 | 71 | 48 | 火山皮膚 (Volcanic Skin) | 獲得等同於傷害10%的額外火焰傷害、+20%火焰抗性 |
| 16 | 72 | 49 | 珠寶插槽 ([Jewel] Socket) | 插一顆珠寶 |
| 17 | 76 | 51 | 融合 (Melding) | 增加40%最大能量護盾、減少10%最大魔力 |
| 18 | 81 | 56 | 堅忍屏障 (Patient Barrier) | 增加50%最大能量護盾、能量護盾開始充能速度減緩20% |
| 19 | 84 | 57 | 明察秋毫 (Insightfulness) | 增加18%最大能量護盾、增加12%魔力回復率、增加6%智慧 |
| 20 | 85 | 57 | 滅世之語 (Whispers of Doom) | 你可以套用一個額外詛咒、詛咒啟動延遲變為雙倍 |
| 21 | 92 | 64 | 異靈之體 (Chaos Inoculation) | 最大生命為1、免疫混沌傷害和流血 |

<!-- tab: 3. Lv 66–97 -->

補護盾、藥劑和範圍。

<!-- compact -->
| # | 累計 | 等級 | 大點 | 效果 |
| --- | --- | --- | --- | --- |
| 22 | 95 | 67 | 強化屏障 (Enhanced Barrier) | 增加25%最大能量護盾、5%最大生命轉換為能量護盾 |
| 23 | 97 | 69 | 俐落射擊 (Clean Shot) | 有+15%滿溢機率穿透一個目標、增加15%投射物傷害 |
| 24 | 99 | 71 | 戰鬥節奏 (Flow State) | 增加5%技能速度、增加15%魔力回復率 |
| 25 | 102 | 74 | 加速 (Acceleration) | 增加3%移動速度、增加6%技能速度 |
| 26 | 106 | 78 | 殘留低語 (Lingering Whispers) | 增加40%詛咒持續時間、增加10%詛咒幅度 |
| 27 | 107 | 79 | 珠寶插槽 ([Jewel] Socket) | 插一顆珠寶 |
| 28 | 113 | 85 | 春之井 (Spring Well) | 增加30%藥劑的生命恢復、來自藥劑10%的生命恢復同時套用至魔力 |
| 29 | 115 | 87 | 戰鬥煉金術 (Combat Alchemy) | 當你使用藥劑時，有10%機率不消耗充能、增加30%藥劑的生命和魔力恢復 |
| 30 | 121 | 93 | 暴烈衝擊 (Explosive Impact) | 增加15%範圍效果、你擊殺的燃燒敵人有5%機率爆炸，造成等同於其最大生命十分之一的火焰傷害 |
| 31 | 125 | 97 | 猿猴之羈絆 (Bond of the Ape) | 增加12%範圍效果、增加30%盟友的範圍效果 |

<!-- /tabs -->

## 裝備

<!-- wide -->
| 部位 | 裝什麼 | 重點 |
| --- | --- | --- |
| 主手 | **空著** | 拿了武器就不能丟爆裂物 |
| 副手 | 烈日碎片 (Sunsplinter) | 火焰技能等級。+2 傷害多 13% |
| 項鍊 | 火焰之花 (Fireflower) | +4 比 +3 傷害多 14% |
| 腰帶 | 薛朗的背包 (Shavronne's Satchel) | 不能換 |
| 胸甲 | 惡毒長袍 (Vile Robe) | 能量護盾，兩顆 高階鍛鐵符文 (Greater Iron Rune) |
| 頭盔、手套、鞋子 | 純智慧底 | 能量護盾，缺抗性就插抗性符文 |
| 戒指 | 兩枚三相戒指 | 攻擊附加火焰傷害、抗性、敏捷 |
| 藥劑 | 終極生命藥劑、鮮血搖籃 (Cradle of Blood) | 一瓶回護盾，一瓶給爆裂物 |
| 珠寶 | 三顆藍寶石 | 最大能量護盾和範圍效果。[搜尋](https://www.pathofexile.com/trade2/search/poe2/Conquerors%20of%20Wraeclast?q=%7B%22query%22%3A%7B%22status%22%3A%7B%22option%22%3A%22securable%22%7D%2C%22stats%22%3A%5B%7B%22type%22%3A%22and%22%2C%22filters%22%3A%5B%7B%22id%22%3A%22explicit.stat_2482852589%22%2C%22value%22%3A%7B%7D%2C%22disabled%22%3Afalse%7D%2C%7B%22id%22%3A%22explicit.stat_280731498%22%2C%22value%22%3A%7B%7D%2C%22disabled%22%3Afalse%7D%5D%7D%5D%2C%22type%22%3A%22Sapphire%22%2C%22filters%22%3A%7B%7D%7D%2C%22sort%22%3A%7B%22price%22%3A%22asc%22%7D%7D) |

### 之後照這個順序升級

傷害和物理單擊都是累計的，對頂級頭目、一瓶。

<!-- compact -->
| # | 買什麼 | 約多少 | 每秒傷害 | 物理單擊 |
| --- | --- | --- | --- | --- |
| 0 | Lv 97 基本裝 | — | 5.2 萬 | 10,014 |
| 1 | 鞋子 280 以上 | 1–2 神聖 | 5.2 萬 | 10,534 |
| 2 | 頭盔 450 以上 | 1 神聖 | 5.2 萬 | 11,110 |
| 3 | 胸甲 800 以上 | 1 神聖 | 5.2 萬 | 11,797 |
| 4 | 戒指火焰傷害更高 | 1–4 混沌 | 5.6 萬 | 11,797 |
| 5 | 水井之心 (Heart of the Well) | 10 混沌起 | 6.1 萬 | 11,965 |
| 6 | 烈日碎片 +2 火焰 | 20–30 混沌 | 6.9 萬 | 11,965 |
| 7 | 手套投射物技能等級 +2 | 10 神聖 | 8.5 萬 | 11,787 |
| 8 | 同上，再加火焰傷害 | 15 神聖 | 8.7 萬 | 11,983 |
| 9 | 蒼白君主的號令 (Pale Sovereign's Demand)，要有高階熔火親和 | 104 神聖起，多數 140 | 10.5 萬 | 11,666 |

前三步加起來約 3–4 神聖，買的是命。第 4 到第 6 步都只要混沌石，錢不夠就先買這三樣，傷害合計 +32%。第 9 步很貴，只多 20%，最後再考慮。

### 商人和倉庫搜尋字

- 找護盾裝：`能量護盾`
- 找抗性：`(火焰|冰冷|閃電)抗性`
- 找戒指：`火焰傷害`

### 掉落過濾器

沒有為這套另外做過濾器。用 NeverSink 原版就好。

## 這頁怎麼算的

數字用 PoB2 算，對象是頂級頭目，生命和魔力藥劑都開著，光環裡有衰弱。一瓶打中。烈焰之牆、小瓶和時空鎖鏈都沒有算。裝備是照交易站看到的詞綴寫的範例。沒有在遊戲裡實測。

- 沒有找到繁中攻略，也沒有找到別人寫的護盾版攻略。這套是從硬派高手的公開角色整理的。
- 匯入碼：[PoB 匯入碼](pob-codes-1.0.md)
- 來源和完整數字：[研究紀錄](research/explosive-concoction-pathfinder-sources.md)
