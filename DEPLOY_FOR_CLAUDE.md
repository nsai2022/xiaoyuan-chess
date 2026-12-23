# v2.4.23 · 双角色技能UI、Boss统一生命条与真实终结计划

基于公开 main v2.4.22（21ac4566）增量开发。保留原有音频、贴图、CSS 和历史测试，不动私有 -source。

- 主程序：play-41f6d0ba89f8cf4f.js
- SHA-256：41f6d0ba89f8cf4f3ca4ef77a6303aa412be425fa42811925217c1d62bbe54d6
- SRI：sha384-SradE/YFqD03lJR8epNaxCH9YsEOGrLAqvzfzyX4jMXmb2HN8ElMx3L//vGtaNmc
- 缓存键：ink-859c4ded6aec8bd1（67/67）
- 发布时四段分别验收；追加同一场受控初始地图/预选随机带的完整32回合146步真实测试已通过，技能UI、统一Boss血条、0AP自动结束和域内外遮挡修复；双方困难新宿实际终结计划，不强制胜负。

验证命令（CHROMIUM 可指定本地 Chromium）：
```sh
node --check play-41f6d0ba89f8cf4f.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/domain_coverage_test.py
python tests/duel/domain_public_pending_test.py
python tests/duel/auto_free_turn_test.py --repo .
python tests/duel/domain_view_test.py --repo .
python tests/duel/gojo_terminal_test.py
python tests/duel/sukuna_terminal_test.py
python tests/duel/duel_ui_mobile_test.py
python tests/duel/boss_meter_test.py
git show 7ba3ddb7d8ab69881251f8fc16b679049201699f:play-760aab097c34ae6b.js > /tmp/finish_baseline.js
git show 21ac45662349702f3a9c80b101b1199ecf4ea825:play-74da9a2cf1c83ff5.js > /tmp/finish_2422.js
python tests/duel/finish_window_test.py --repo . --baseline /tmp/finish_baseline.js --candidate /tmp/finish_2422.js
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
