# 无聊的作品集

一个「纸上小岛」式的个人作品集。整站是一张可以走动的低多边形海岛，四个区域分别放项目、科研、活动和创作，点进去是展台与三章翻页的项目卡片。

## 四个区域

- **项目与实践**：图书管理系统（SpringBoot + MyBatis + MySQL）、学生信息管理平台（Vue3 + Element Plus）、用户接口服务（FastAPI）、Linux 服务器实践（Ubuntu）。
- **科研项目**：暂时留白，页面上如实写了「暂无展示内容」。
- **社团与活动**：长征胜利 90 周年主题学习与学习心得。
- **自媒体与创作**：抖音上的剪辑作品，可以直接跳外链。

## 怎么跑

需要 Node 20.19 以上。

```bash
npm ci
npm run dev      # http://127.0.0.1:5173
npm run build    # 产出 dist/
npm test         # 跑内容与导航的单元测试
```

## 内容怎么改

所有文案都在 `src/portfolio.json` 里，改完刷新即可，不用动组件。`src/schema.js` 会在构建和测试时校验结构，字段写错会直接报出来。

## 代码结构

- `src/island.js`：海岛地形、树木、营地与走动逻辑。
- `src/models.js`：低多边形模型（风车、灯塔、展台等）。
- `src/exhibits.js` / `exhibits.css`：展台与项目卡片的翻页呈现。
- `src/navigation.js`：区域切换与探索进度。
- `src/audio.js`：环境音，用 WebAudio 合成，没有音频文件。
- `src/style.css`：三套海岛主题（森林、沙洲、浅海）的配色。
