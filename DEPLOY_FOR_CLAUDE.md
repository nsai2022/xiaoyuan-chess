# v2.4.18 · 第一阶段

以公开 main 的 2.4.17（91e75fa8）为基线。保留原有资源、PWA 更新器与历史测试。请勿修改私有 -source 仓库。

- 主程序：play-50281e6b7575657e.js
- SHA-256：50281e6b7575657ecd8929cdfbd5b09bfa51805eef0c3de858b106ba2310ee70
- SRI：sha384-DItRwFlEvy5ZFaeQgc2BZAnpYpkvNfoHu5ez7sFaMkR8x8ILCfyP6ZAQKV0SHLl5
- Service Worker：ink-f8c716bc482ccda4（67/67 项）
- 第二至第四阶段待实现；32 回合整体规格并非已完成的游戏脚本。

验证命令：
```sh
node --check play-50281e6b7575657e.js
node --check sw.js
python tests/duel/run.py check
python tests/duel/shinjuku_test.py
python tests/duel/run.py 200
python tests/duel/run.py 200 --shinjuku
```
