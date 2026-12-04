# Miutenn Social Loop — 海外社媒自动化与投流赛马全链路工程手册

本项目以 **Swiss Paper Editorial（瑞士网格纸编辑体 + 手绘线稿微交互）** 的交互式叙事网页 + 脱敏技术参考文档，完整沉淀了 **Miutenn 海外玻璃展示柜品牌** 从 0 到 1 跑通 **Google Drive 上游取片 → AI 英文文案 → 飞书多维表格周审 → Facebook / Instagram 双端并行日更 → 4 素材 `$10 → $50` 广告赛马引擎 → 全链路双线数据监测** 的真实业务背景、权限破局复盘与工程落地方案。

## 项目包含内容

1. **交互式瑞士网格纸全景站（Vite + React 19 + TypeScript + Tailwind CSS v4）**
   - **自适应弧形素纸扉页（`PageCurtainLoader`）**：真实加载进度驱动 Miutenn 展示柜线稿机械展开，展开瞬间点亮暖黄 LED 灯光并沿凹弧平滑收进顶部视窗框。
   - **互动主角组合（`CuratorCompanion` + `DisplayCabinetSVG`）**：鼠标眼神跟随与点击眨眼、展示柜灯光开关与视窗级纸面暖光双向联动。
   - **四大核心闭环 + 4 套专属抽屉可视化**：
     - `01` 权限破局与 Meta `v25.0` 资产拓扑（实测验通 10/10 核心 Scope）
     - `02` `GrokBot视频交付` 素材过滤与双端并行日更流水线
     - `03` 交互式 **4 素材 `$10 → $50` 广告赛马沙盘**（Day 1 / Day 4 / Day 7 预算分配与裁决模拟）
     - `04` **飞书多维表格 4 表中控台 × 新加坡轻量无前端 Worker** 架构图谱
   - **实战编年与涉及网站账本**：按时间轴记录 11.27–12.04 真实排障脉络及全部涉及网站与职责说明（全量脱敏）。
2. **实测接口参考手册**：[`docs/meta-api-reference.md`](./docs/meta-api-reference.md)（已验证 `Graph API v25.0` & `Marketing API v25.0` 的全部资产 ID、权限开通步骤、双端发帖与投流赛马 `curl` 模板）。

## 本地运行与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run build    # TypeScript 检查 + 生产包构建
npm run preview  # 本地预览生产构建产物
```

## 安全与脱敏说明

本仓库严格遵循零凭据泄露原则：**不包含任何账号密码、个人绑定邮箱、2FA TOTP 种子或真实 Meta `Access Token`**。所有接口示例均通过 `${META_SYSTEM_USER_TOKEN}` 等环境变量占位符注入。
