# v2.4.22 · 新宿困难 AI 终盘破局

基于公开 main v2.4.21（7ba3ddb7）增量开发。保留原有音频、贴图、CSS 和历史测试，不动私有 -source。

- 主程序：play-74da9a2cf1c83ff5.js
- SHA-256：74da9a2cf1c83ff51008e82f8de80cdafeaecd92c46b5ee9b3ec9529e890be9b
- SRI：sha384-ymLGtYtqY/IyIRUSVXjxEM9/3VI+wIZaBuzOfcGIv11/jNINPGTNK6ynVib0gqO6
- 缓存键：ink-9b4ec1ad2928690b（67/67）
- 发布时四段分别验收；追加同一场受控初始地图/预选随机带的完整32回合146步真实测试已通过，新终盘破局策略仅在真实可见条件满足时触发；保留原有领域声明门。

验证命令（CHROMIUM 可指定本地 Chromium）：
```sh
node --check play-74da9a2cf1c83ff5.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/domain_coverage_test.py
python tests/duel/domain_public_pending_test.py
git show 7ba3ddb7d8ab69881251f8fc16b679049201699f:play-760aab097c34ae6b.js > /tmp/finish_baseline.js
python tests/duel/finish_window_test.py --repo . --baseline /tmp/finish_baseline.js --candidate play-74da9a2cf1c83ff5.js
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
