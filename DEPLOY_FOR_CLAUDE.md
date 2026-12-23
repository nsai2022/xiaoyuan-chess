# v2.4.20 · 十影互斥与战斗演出校正

基于公开 main v2.4.19（24318bb8）增量开发。保留原有音频、贴图、CSS 和历史测试，不动私有 -source。

- 主程序：play-1327900883ebd0d4.js
- SHA-256：1327900883ebd0d420ef60c8d0055ea7443c8f038ca16e621afe3d15ae43a461
- SRI：sha384-hK4l7eN2E4Hc7A6/IzyjlTrgP/VJkoNtfj115QgHY/0cANq/jHS1X91IvCQhBEqg
- 缓存键：ink-c9d405170545a965（67/67）
- 发布时四段分别验收；追加同一场受控初始地图/预选随机带的完整32回合146步真实测试已通过，真实十影互斥及视觉修复已合入；首轮开域实验未合入。

验证命令（CHROMIUM 可指定本地 Chromium）：
```sh
node --check play-1327900883ebd0d4.js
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
    python tests/duel/full_replay_runner.py --repo . --modules tests/duel/full_R1_R18.py tests/duel/full_R19_R27.py tests/duel/full_R28_R32.py --tape '{"218":0.01,"257":0.01,"280":0.01,"292":0.01}' --out /tmp/full_replay.json
