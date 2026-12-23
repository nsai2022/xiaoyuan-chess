# v2.4.19 · 第二至第四阶段机制重构

基于公开 main v2.4.18（e10184c6）增量开发。保留原有音频、贴图、CSS 和历史测试，不动私有 -source。

- 主程序：play-778de88ca694383a.js
- SHA-256：778de88ca694383af2d05a478f80daa2168070a21d3f363d8f1f81b58db15983
- SRI：sha384-449D/6vbDZkbtCuddlt0HM7I5lxkPL345jSwlO6gO0DRoUWkBxMEJAq68CIR4oGD
- 缓存键：ink-75fb7e27e0e0385c（67/67）
- 发布时四段分别验收；追加同一场受控初始地图/预选随机带的完整32回合146步真实测试已通过，游戏代码不变。

验证命令（CHROMIUM 可指定本地 Chromium）：
```sh
node --check play-778de88ca694383a.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/shinjuku_test.py
python tests/duel/phase2_test.py
python tests/duel/phase3_rescue_test.py
python tests/duel/phase4_test.py
python tests/duel/phase3_connected_test.py --repo . --seed 4983 --variant --tape '{"55":0.99,"73":0.01}'
python tests/duel/phase4_connected_test.py --repo .
python tests/duel/phase4_cognition_test.py .
python tests/duel/run.py 200
python tests/duel/run.py 200 --shinjuku
```

阶段三使用固定合法随机带检验黑闪概率路径，不代表随机AI必然复刻；阶段四使用固定种子41，最终世界斩实际命中但不强制致死。

追加完整同局复现：
    python tests/duel/full_replay_runner.py --repo . --modules tests/duel/full_R1_R18.py tests/duel/full_R19_R27.py tests/duel/full_R28_R32.py --tape '{"225":0.01,"264":0.01,"287":0.01,"299":0.01}' --out /tmp/full_replay.json
