<p align="center">
  <img src="assets/readme/hero.svg" width="100%" alt="Miutenn Social Loop — 海外玻璃展示柜品牌全链路社媒增长与投放闭环手册" />
</p>

<p align="center">
  <a href="#交互式瑞士网格纸手册预览">网站预览</a> &nbsp;·&nbsp;
  <a href="#四大核心闭环与架构决策">四大核心闭环</a> &nbsp;·&nbsp;
  <a href="#meta-api-v250-实测资产底座">Meta v25.0 底座</a> &nbsp;·&nbsp;
  <a href="#本地运行与快速验证">本地运行</a> &nbsp;·&nbsp;
  <a href="docs/meta-api-reference.md">完整 API 手册</a>
</p>

> **项目定位**：面向海外高端玻璃展示柜品牌 **Miutenn** 的端到端社媒增长工程复盘与可运行交互式蓝图。完整打通 **Google Drive 素材入库 → 飞书 4 表排期审核 → 新加坡云端 Worker + FB/IG 双端自动发布 → `$10→$50` 四素材广告赛马 → 双线数据回流与爆款裂变** 全链路，且全部 **10/10 Meta Graph & Marketing API v25.0** 权限已实测绿灯通过。

---

## 交互式瑞士网格纸手册预览

本项目是一套基于 **Swiss Paper Editorial（瑞士网格纸编辑体）** 构建的可运行交互式工程手册，包含自适应素纸开场扉页、可点击点亮 LED 灯带的玻璃展示柜插画，以及右侧滑入式深度抽屉：

<p align="center">
  <img src="assets/readme/site-showcase.png" width="100%" alt="Miutenn Social Loop 交互式瑞士网格纸编辑体网站首屏预览" />
</p>

- **原位点亮交互体验**：点击 Hero 区策展小人或玻璃展示柜可即时切换柜内暖光 LED；下方 4 大闭环章节与 **03 · Meta v25.0 接口手册** 均支持右侧纯白滑出阅读抽屉，按模块查阅并一键复制脱敏 `curl` 模板。
- **全端零溢出适配**：严格覆盖 `360px / 390px / 744px / 820px / 1440px` 五端断点，移动端保留 100% 原生惯性滚动。

---

## 四大核心闭环与架构决策

<p align="center">
  <img src="assets/readme/section-modules.svg" width="100%" alt="01 · 四大核心闭环与 Meta v25.0 实测底座" />
</p>

| 闭环章节 | 核心痛点与破局方案 | 落地结论 |
| :--- | :--- | :--- |
| **01 · 账号风控与权限破局** | 新建未认证 BM 拉入新购异地账号触发风控拦截、Admin System User 7 天冷却限制 | 切换老号进驻 BM，创建 Employee 级 `Miutenn-Auto-Bot` 并手动分配 4 大资产，拿齐 **10/10 永久 Token** |
| **02 · 飞书 4 表替代外部后台** | 自建 Web 管理后台开发/鉴权/运维成本高，且飞书不宜存 20MB+ 视频原片 | **Google Drive 存视频 + 飞书多维表格做 UI 与看板 + 新加坡无头 Worker 跑定时任务**，零外部后台上线 |
| **03 · FB/IG 双发与双线隔离** | IG 发布接口强制要求公网 HTTPS MP4 直链，且自然流与投流数据混统计会干扰复盘 | 新加坡脚本临时中继直链完成双端并发，每日分别拉取自然流与投流 Insights 独立回填 |
| **04 · `$10→$50` 赛马与落地页** | 单素材盲投烧钱、轮播格式拖累转化、独立站首页商品过多分散广告点击 | 4 条单视频/单图 `$10/d` 同组赛马 3–7 天，胜出扩至 `$50/d`；WordPress 首页前置 **8 款精简广告落地页** |

### Meta API v25.0 实测资产底座

所有核心业务资产与权限已于 **2026-12-04** 通过 `Graph API v25.0` & `Marketing API v25.0` 逐项实调返回 `200 OK`（仅列公开资产标识，不含任何私钥或 Token）：

| 资产类型 | 名称 / 账号 | 资产 ID | 实测验证状态 |
| :--- | :--- | :--- | :--- |
| **Business Portfolio** | `Miutenn` | `1849430749406353` | 已关联全部四大业务资产 |
| **Meta App** | `Miutenn Auto Ops` | `1729466938706644` | Business 类型 · API `v25.0` |
| **System User** | `Miutenn-Auto-Bot` | `122094134373578965` | Employee 角色 · `expires_at = 0`（永不过期） |
| **Facebook Page** | `Miutenn` | `1401831836351453` | Page Token 动态换取与发帖权限已验证 |
| **Instagram Business** | `@miutenn_home` | `17841449753824031` | 已实测拉取线上帖子文案与 Insights（`views: 116`, `reach: 107`） |
| **Agency Ad Account** | `BF-腾诺维-美国-FB-1238-1` | `act_1110290191805739` | 美元户 (`America/Los_Angeles`) · 实测 30 日 Spend `$17.83` / LPV `26` |
| **Meta Pixel** | `miutenn pixel` | `2150164469708551` | 已部署至 WordPress 独立站，线上优化事件 `INITIATED_CHECKOUT` |

<details>
<summary><strong>展开查看：10/10 实测绿灯权限清单 & 项目推进编年</strong></summary>

#### 10/10 实测通过的 Meta System User Scopes
- `pages_show_list` · `pages_read_engagement` · `pages_manage_posts`
- `instagram_basic` · `instagram_content_publish` · `instagram_manage_insights`
- `ads_management` · `ads_read` · `read_insights` · `business_management`

#### 推进编年里程碑
1. **2026-11-17**：完成 `Miutenn` Business Portfolio 创建、海外代理户 (`act_1110290191805739`) 绑定与 WordPress Pixel 埋点上线。
2. **2026-12-03**：攻克新 BM 风控与 7 天冷却限制，完成 `Miutenn-Auto-Bot` 永不过期令牌签发与 10 项核心权限全绿实测。
3. **2026-12-04**：对齐闭环方案定稿——确立 Google Drive 唯一素材仓、飞书 4 表替代外部后台、双端日更与 4 素材 `$10→$50` 赛马机制，并输出本交互式工程手册与 [Meta API v25.0 完整接口文档](docs/meta-api-reference.md)。

</details>

---

## 本地运行与快速验证

<p align="center">
  <img src="assets/readme/section-start.svg" width="100%" alt="02 · 本地运行、接口文档与脱敏声明" />
</p>

### 1. 启动交互式 Playbook 站点

```bash
git clone https://github.com/sup-lh/miutenn-social-playbook.git
cd miutenn-social-playbook
npm install
npm run dev
```

生产构建验证：

```bash
npm run build && npm run preview
```

### 2. Meta API v25.0 单行连通性自检（脱敏模板）

将真实永久令牌写入本地环境变量后执行（完整发帖、赛马建组与 Insights 回填接口示例见 [docs/meta-api-reference.md](docs/meta-api-reference.md)）：

```bash
export META_SYSTEM_TOKEN="<YOUR_META_SYSTEM_USER_TOKEN>"

curl -sS -G "https://graph.facebook.com/v25.0/me" \
  --data-urlencode "fields=id,name" \
  --data-urlencode "access_token=${META_SYSTEM_TOKEN}"
```

### 3. 仓库目录结构

```text
miutenn-social-playbook/
├── assets/readme/                  # README 原生瑞士网格纸 SVG 与站点实拍图
│   ├── hero.svg
│   ├── site-showcase.png
│   └── section-*.svg
├── docs/
│   └── meta-api-reference.md       # 脱敏版 Meta Graph & Marketing API v25.0 完整接口手册（含实测报告与 3 步开通 SOP）
├── src/
│   ├── components/                 # HeroStage / LoopWorks / Chronicle / ApiReference / DetailDrawer / ApiDrawer
│   ├── data/                       # playbookData.ts（复盘与资产台账）+ apiReferenceData.ts（接口模块与 curl 模板）
│   └── visuals/DrawerVisuals.tsx   # 抽屉内嵌高精度示意图
└── README.md
```

### 安全与脱敏声明

本仓库为公开工程复盘与架构手册，**严禁且不包含**任何明文登录密码、2FA / TOTP 密钥种子、真实 `EAA...` Access Token 或私人邮箱联系方式。所有在线接口调用示例均通过环境变量占位符 `${META_SYSTEM_TOKEN}` 注入。
