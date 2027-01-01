// Side panel data for the Oro's Sacrifice flicker Shaman guide, Lv 58 → 95, patch 1.0.1.
// Numbers: kb/06-builds/research/oro-flicker-shaman-sources.md
window.COMPANION_ORO_FLICKER_SHAMAN = {
  "buildId": "oro-flicker-shaman",
  "title": "速查",
  "stages": [
    {
      "label": "Lv 58 換裝",
      "short": "Lv 58",
      "act": 5,
      "pts": 81
    },
    {
      "label": "Lv 59–66",
      "short": "Lv 59–66",
      "act": 5,
      "pts": 89
    },
    {
      "label": "Lv 67–95",
      "short": "Lv 67–95",
      "act": 6,
      "pts": 118
    }
  ],
  "actSkills": {
    "5": {
      "spirit": "300 精魂，用 260。護符全部空著。",
      "items": [
        {
          "name": "煉獄步伐 (Infernal Step)",
          "type": "skill",
          "tag": "劍自帶，貼著敵人用",
          "sups": [
            "盛怒鍛造 II (Rageforged II)",
            "元素武裝 II (Elemental Armament II)",
            "集中範圍 (Concentrated Area)",
            "近身戰 II (Close Combat II)",
            "疾速攻擊 II (Rapid Attacks II)"
          ],
          "note": "每次消耗 10 層盛怒。貼在 1 公尺內傷害最高。"
        },
        {
          "name": "先祖戰吼 (Ancestral Cry)",
          "type": "skill",
          "tag": "滿 100 榮耀",
          "sups": [
            "延長持續時間 II (Prolonged Duration II)",
            "增幅光環 I (Magnified Area I)"
          ],
          "note": "進場前先喊。"
        },
        {
          "name": "無盡怒火 (Eternal Rage)",
          "type": "spirit",
          "tag": "130 精魂",
          "sups": [
            "食人 I (Cannibalism I)",
            "藥草學 I (Herbalism I)"
          ],
          "note": "兩個武器組都要勾。"
        },
        {
          "name": "充能調節 (Charge Regulation)",
          "type": "spirit",
          "tag": "70 精魂",
          "sups": [
            "活力 II (Vitality II)"
          ],
          "note": "輔助佔 40 精魂，Lv 67 拿到狂戰上。"
        },
        {
          "name": "緊急時刻 (Time of Need)",
          "type": "spirit",
          "tag": "30 精魂",
          "sups": [
            "冷卻時間恢復 II (Cooldown Recovery II)"
          ],
          "note": "定時補血。"
        },
        {
          "name": "灰燼之捷 (Herald of Ash)",
          "type": "spirit",
          "tag": "30 精魂",
          "sups": [
            "增幅光環 II (Magnified Area II)"
          ],
          "note": "清圖連鎖點燃。"
        }
      ]
    },
    "6": {
      "spirit": "340 精魂，用 295。護符全部空著。",
      "items": [
        {
          "name": "煉獄步伐 (Infernal Step)",
          "type": "skill",
          "tag": "劍自帶，貼著敵人用",
          "sups": [
            "火焰穿透 II (Fire Penetration II)",
            "盛怒鍛造 II (Rageforged II)",
            "元素武裝 II (Elemental Armament II)",
            "集中範圍 (Concentrated Area)",
            "近身戰 II (Close Combat II)"
          ],
          "note": "每次消耗 10 層盛怒。貼在 1 公尺內傷害最高。清圖把火焰穿透 II 換成疾速攻擊 II。"
        },
        {
          "name": "先祖戰吼 (Ancestral Cry)",
          "type": "skill",
          "tag": "滿 100 榮耀",
          "sups": [
            "延長持續時間 II (Prolonged Duration II)",
            "增幅光環 I (Magnified Area I)",
            "永恆充能 (Perpetual Charge)"
          ],
          "note": "進場前先喊。"
        },
        {
          "name": "無盡怒火 (Eternal Rage)",
          "type": "spirit",
          "tag": "135 精魂",
          "sups": [
            "食人 I (Cannibalism I)",
            "活力 I (Vitality I)"
          ],
          "note": "兩個武器組都要勾。"
        },
        {
          "name": "狂戰 (Berserk)",
          "type": "spirit",
          "tag": "70 精魂",
          "sups": [
            "活力 II (Vitality II)"
          ],
          "note": "盛怒全滿時每秒扣約 100 生命。輔助佔 40 精魂。"
        },
        {
          "name": "充能調節 (Charge Regulation)",
          "type": "spirit",
          "tag": "30 精魂",
          "sups": [],
          "note": "技能更快。"
        },
        {
          "name": "緊急時刻 (Time of Need)",
          "type": "spirit",
          "tag": "30 精魂",
          "sups": [
            "冷卻時間恢復 II (Cooldown Recovery II)"
          ],
          "note": "定時補血。"
        },
        {
          "name": "灰燼之捷 (Herald of Ash)",
          "type": "spirit",
          "tag": "30 精魂",
          "sups": [
            "增幅光環 II (Magnified Area II)"
          ],
          "note": "清圖連鎖點燃。"
        }
      ]
    }
  },
  "actGear": {
    "5": {
      "summary": "火焰抗性一定要 75%。護符全部空著。",
      "regex": "(火焰|冰冷|閃電|混沌)抗性",
      "slots": [
        {
          "slot": "主手",
          "mods": [
            "歐羅的貢品 (Oro's Sacrifice)"
          ]
        },
        {
          "slot": "副手",
          "mods": [
            "縫紉之光 (Threaded Light)"
          ]
        },
        {
          "slot": "頭盔",
          "mods": [
            "邪眼之冠 (Crown of Eyes)"
          ]
        },
        {
          "slot": "胸甲",
          "mods": [
            "烈炎之袍 (Cloak of Flame)"
          ]
        },
        {
          "slot": "手套",
          "mods": [
            "樹木之指 (Treefingers)，Lv 66 後才能換掉"
          ]
        },
        {
          "slot": "腰帶",
          "mods": [
            "寶石之源 (Bijouborne)，2 個護符欄位"
          ]
        },
        {
          "slot": "項鍊、戒指、鞋子",
          "mods": [
            "生命、抗性"
          ]
        },
        {
          "slot": "護符",
          "mods": [
            "全部空著，一格 40 精魂"
          ]
        }
      ]
    },
    "6": {
      "summary": "先換手套和項鍊。力量要 186。",
      "regex": "近戰技能|最大盛怒",
      "slots": [
        {
          "slot": "手套、項鍊",
          "mods": [
            "近戰技能等級 +2、生命"
          ]
        },
        {
          "slot": "珠寶",
          "mods": [
            "最大盛怒 +2、近戰擊中獲得盛怒"
          ]
        },
        {
          "slot": "戒指、鞋子",
          "mods": [
            "生命、抗性、力量"
          ]
        },
        {
          "slot": "護符",
          "mods": [
            "還是全部空著"
          ]
        }
      ]
    }
  }
};
