# v2.4.6 更新补丁说明（给 Claude，兼容从 v2.4.2–v2.4.5 直接覆盖）

本压缩包完整保留 v2.4.3–v2.4.5 全部内容，并修复 **v2.4.6** AI 蓄力大招时机判定与 500% 茈平衡漏洞。解压覆盖仓库根目录即可校验、跑 200 局对照并推送，严禁删除 `audio/`、`icons/`、`duel/`、`css/`、`tests/`。

## 一、v2.4.6 修复内容

1. **修正 `chargeRisk()` 定身覆盖前摇的临界判定**：将 `b.jStun>=turns||b.j?.stun>=turns` 改为严格大于 `>`，防止对手在蓄力发射前的最后一回合解除定身侧移躲开。
2. **修复 AI `vow`（束缚·500%茈）开局 100% 空大自杀**：AI 仅在主目标定身回合严格覆盖 `values.vowTurns` 时才考虑释放 `vow`，不再因 `finishBonus (+800)` 倒挂而在首回合强行空大并陷入 4 回合禁术/失无下限真空期（玩家手动释放规则与数值不变）。
3. **统一修正可躲蓄力技的 `finishBonus` 误判**：`purple`（当 `purpleTurns > 0`）、非瞬发 `world` 与 `fire` 仅在无躲避/打断风险（`risk === 0` 或瞬发）时计入斩杀加分。

## 二、仓库合入、实测与推送命令

```bash
rm -f play-f8e4b54829651419.js play-5b58660500c46901.js play-7b90dc9f028b33f1.js play-d96f41bafcab3798.js
node --check play-2456b076a7723c01.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/run.py 200
git add -A
git commit -m "v2.4.6: fix AI 500% Purple & charged-skill timing to restore Gojo vs Sukuna balance"
git push
```

## 三、文件指纹

- `play-2456b076a7723c01.js`（570746 B）
  - SHA-256: `2456b076a7723c0156ba7cc067643dc965d7652a5b1cf4c59de2cb0fbb253697`
  - SRI-384: `sha384-XWdF2TuAG4MVHAwGcxgxXuPwhfjmsNRiIiaowbYu9tDrTYwN5C3zU6qscnv3XGNN`
- `index.html`（17881 B，SHA-256: `30b58f921c0e15a94e9faf5525337f7fb310b3adfbd32a75b676369b36e3d70f`）
- `sw.js`（58/58 清单已核对，`release='2.4.6'`，更新 `sizes` 与缓存键 `ink-98251418499be7d6`）
- `update.html`（`current='2.4.6'`）
- `README.md`（新增 `2.4.6` 条目）
