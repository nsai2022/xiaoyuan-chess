# v2.4.21 · 新宿决战 AI 领域择机

基于公开 main v2.4.20（029a20e6）增量开发。保留原有音频、贴图、CSS 和历史测试，不动私有 -source。

- 主程序：play-760aab097c34ae6b.js
- SHA-256：760aab097c34ae6b530b3671d3e5b65a1f94f53a42426d1d6f237f15c5808188
- SRI：sha384-66bIu0GvfpJBlUc7sk/1Gqe4nbTGt6waoDo/B+eDRaBizHBuWMHEYBY09AJE81Pp
- 缓存键：ink-21b55c26d4203dc6（67/67）
- 发布时四段分别验收；追加同一场受控初始地图/预选随机带的完整32回合146步真实测试已通过，真实范围声明门与公开开域预告观察已合入；不强制同拍。

验证命令（CHROMIUM 可指定本地 Chromium）：
```sh
node --check play-760aab097c34ae6b.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/domain_coverage_test.py
python tests/duel/domain_public_pending_test.py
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
