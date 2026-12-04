# Miutenn Meta API v25.0 权限实测报告与完整接口手册（脱敏公开版）

> **实测日期**：2026-12-04（基于 Miutenn BM 后台与 Graph / Marketing API 逐项实调验证）  
> **接口版本**：`Graph API v25.0` & `Marketing API v25.0`  
> **安全约定**：本文档为公开工程手册，仅保留公开业务资产 ID 与脱敏接口模板，**不包含**任何明文密码、TOTP 密钥、真实 `EAA...` Token、私人邮箱或私有云盘链接。

---

## 一、实测结论与资产权限总览

### 一句话结论
- **业务资产权限：已全部到位**（BM 全权管理、FB 公共主页、INS 商业号双向绑定、海外代理广告账户及 Pixel 均已就绪）。
- **API 接口调用通道：已 100% 实测验通**：
  1. 已创建 Business 类型应用 **`Miutenn Auto Ops`**（App ID：`1729466938706644`）并挂载至 `Miutenn` BM；
  2. 已创建专用系统用户 **`Miutenn-Auto-Bot`**（System User ID：`122094134373578965`，`Employee` 角色绕开新管理员 7 天限制）并签发**永不过期（`expires_at = 0`）**口令，10 项核心 Scope 全部生效；
  3. 已实测跑通 **Token 校验、Page Token 换取、FB/IG 资产与 Insights 读取、广告账户读写、在线 Campaign/AdSet/Pixel 与 30 天转化数据拉取**（全部返回 `200 OK`）。

### 实测资产明细表

| 资产 / 模块 | 后台名称 | 官方 ID | 归属与实测权限 | 接口验证状态 |
|---|---|---|---|---|
| **企业总后台（BM）** | `Miutenn` | `1849430749406353` | 2026-11-17 创建（`Unverified` 未企业认证）· 管理员 `Full access` | 可建 System User、挂 App、分资产 |
| **关联应用（App）** | `Miutenn Auto Ops` | `1729466938706644` | Business 类型（`Development` 开发模式直连自家资产） | 已挂载 BM 并调通 `v25.0` |
| **系统用户（System User）** | `Miutenn-Auto-Bot` | `122094134373578965` | `Employee` 角色，已手动分配 App / Page / IG / Ad Account 四项资产 | `expires_at = 0` · 10/10 Scope 生效 |
| **Facebook 公共主页** | `Miutenn` | `1401831836351453` | Owned by Miutenn · `Full access` | 已换出 `Page Access Token` |
| **Instagram 商业号** | `@miutenn_home` | `17841449753824031` | 与 FB 主页双向绑定 · `Content / Insights / Ads` | 已拉出历史 4 条视频、文案与 Insights（`views: 116`, `reach: 107`） |
| **代理广告账户** | `BF-腾诺维-美国-FB-1238-1` | `act_1110290191805739` | 蓝色光标代理户（USD / `America/Los_Angeles`）· `Manage campaigns + View performance` | 已拉出近 30 天消耗 `$17.83`、曝光 `446`、点击 `31`、LPV `26` |
| **在线广告系列（实测）** | `镜柜圣诞广告` / `1125 display cabinet set 1` | `52570713309499` / `52568422215299` | `OUTCOME_SALES` · `ACTIVE`（初始日预算 `1000` 美分 = `$10`） | Marketing API 读写通道就绪 |
| **独立站 Pixel** | `miutenn pixel` | `2150164469708551` | 通过 `/adspixels` 实测拉取，在线优化事件 `INITIATED_CHECKOUT` | WordPress 埋点与投流绑定就绪 |

### 已验通的 10 个核心 Scope
- **FB 自然流发帖与数据（3）**：`pages_show_list`、`pages_read_engagement`、`pages_manage_posts`
- **INS 自然流发帖与数据（3）**：`instagram_basic`、`instagram_content_publish`、`instagram_manage_insights`
- **广告投流赛马与转化（3）**：`ads_management`、`ads_read`、`read_insights`
- **企业资产管理（1）**：`business_management`

> **关键认知（关于 `Unverified` 未企业认证）**：  
> 只要调用的是**自家 BM 名下的自有资产**，使用 **Business 类型自建 App（Development 模式即可）+ BM System User Token**，**无需提交 App Review，也无需等待企业认证**，立即可调用全部发帖、读数据与投流接口。

---

## 二、前置开通与复现 SOP（3 步法）

如后续新开项目或新增品牌 BM，按以下 3 步可在 10 分钟内复现同等权限底座：

1. **创建 Business 类型 Meta App 并绑定 BM**
   - 使用已完成短信验证的管理员账号打开 `https://developers.facebook.com/apps/` → `Create App` → 用例选 `Other → Business` → 绑定目标 Business Portfolio。
   - 在 App Dashboard 为 **`Facebook Login for Business`**、**`Instagram`**、**`Marketing API`** 点击 `Set up`（保持默认 `Development` 模式，无需配置回调或提交 Review）。
2. **新建专用系统用户并手动分配 4 项资产**
   - 打开 BM `Settings → Users → System users` → `Add`：若当前管理员加入 BM 未满 7 天（创建 `Admin` 系统用户会被拦截），直接选择 **`Employee`** 角色创建，再点击 **`Assign assets`** 手动分配 `App / Page / Instagram / Ad Account` 四项资产（API 能力与 Admin 系统用户一致）。
3. **生成永不过期 Token 并存入环境变量**
   - 点击 `Generate token` → 选择自建 App → 有效期选 **`Never`** → 勾选上述 10 个 Scope → 将 `EAA...` 令牌写入服务端 `.env`（严禁提交至代码库或共享文档）。

---

## 三、统一环境变量约定

```bash
export API_VER="v25.0"
export META_SYSTEM_USER_TOKEN="<YOUR_NEVER_EXPIRE_SYSTEM_USER_TOKEN>"
export PAGE_ID="1401831836351453"
export IG_USER_ID="17841449753824031"
export AD_ACCOUNT_ID="act_1110290191805739"
export PIXEL_ID="2150164469708551"
```

---

## 四、全链路核心 API 接口文档（`v25.0`）

### 模块 0：连通性自检与 Token 校验

#### 0.1 校验 Token 状态、有效期与生效 Scope
```bash
curl -G "https://graph.facebook.com/${API_VER}/debug_token" \
  --data-urlencode "input_token=${META_SYSTEM_USER_TOKEN}" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **预期结果**：`is_valid: true`、`type: "SYSTEM_USER"`、`expires_at: 0`、`data_access_expires_at: 0`。

#### 0.2 换取 Page Access Token（发 FB 主页视频 / Reels 必经步骤）
```bash
curl -G "https://graph.facebook.com/${API_VER}/${PAGE_ID}" \
  --data-urlencode "fields=id,name,access_token,instagram_business_account{id,username,followers_count}" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **预期结果**：返回 `access_token`（后续记为 `PAGE_TOKEN`），且 `instagram_business_account.id == "17841449753824031"`。

#### 0.3 校验代理广告账户状态与币种时区
```bash
curl -G "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}" \
  --data-urlencode "fields=id,name,account_status,currency,timezone_name" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **预期结果**：`name: "BF-腾诺维-美国-FB-1238-1"`、`account_status: 1`、`currency: "USD"`、`timezone_name: "America/Los_Angeles"`。

---

### 模块 1：日常自然流双端并行发布（FB + INS）

> **Google Drive 视频直链中转说明（必读）**：  
> Instagram Content Publishing API 强制要求 `video_url` 为**无需鉴权、可直接下载 MP4 二进制流的公网 HTTPS 直链**，不可直接传入 Google Drive 分享网页链接。  
> **工程方案**：新加坡轻量 Worker 从 Google Drive API 拉取有声成片（自动过滤含 `muted` 的静音测试片）→ 临时托管至对象存储（Cloudflare R2 / OSS / 静态目录 1 小时直链）→ 并行调用 FB 与 INS 发布接口 → 发布完成后清理临时文件。

#### 1.1 Facebook 主页短视频 — 方式 A（普通视频，1 步直发）
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${PAGE_ID}/videos" \
  --data-urlencode "file_url=https://your-relay.example.com/Ad01-en.mp4" \
  --data-urlencode "title=Your Bags Deserve Better Than a Dark Closet" \
  --data-urlencode "description=Showcase your collection in soft museum lighting. #miutenn #displaycabinet" \
  --data-urlencode "access_token=${PAGE_TOKEN}"
```
- 返回 `{ "id": "<FB_VIDEO_ID>" }`，回写飞书多维表格并将素材状态置为 `已消费`。

#### 1.2 Facebook 主页短视频 — 方式 B（Facebook Reels，3 步直链托管发布）
```bash
# Step 1: 初始化 Reels 上传会话（返回 video_id）
curl -X POST "https://graph.facebook.com/${API_VER}/${PAGE_ID}/video_reels" \
  -H "Content-Type: application/json" \
  -d "{\"upload_phase\":\"start\",\"access_token\":\"${PAGE_TOKEN}\"}"

# Step 2: 由 Meta 服务器拉取公网直链 MP4（无需本地分片）
curl -X POST "https://rupload.facebook.com/video-upload/${API_VER}/${FB_VIDEO_ID}" \
  -H "Authorization: OAuth ${PAGE_TOKEN}" \
  -H "file_url: https://your-relay.example.com/Ad01-en.mp4"

# Step 3: 完成发布
curl -X POST "https://graph.facebook.com/${API_VER}/${PAGE_ID}/video_reels" \
  --data-urlencode "upload_phase=finish" \
  --data-urlencode "video_id=${FB_VIDEO_ID}" \
  --data-urlencode "video_state=PUBLISHED" \
  --data-urlencode "description=Showcase your collection in soft museum lighting. #miutenn #displaycabinet" \
  --data-urlencode "access_token=${PAGE_TOKEN}"
```

#### 1.3 Instagram Reels 并行发布（建容器 → 轮询就绪 → 发布）
```bash
# Step 1: 创建 Reels 媒体容器（返回 IG_CREATION_ID）
curl -X POST "https://graph.facebook.com/${API_VER}/${IG_USER_ID}/media" \
  --data-urlencode "media_type=REELS" \
  --data-urlencode "video_url=https://your-relay.example.com/Ad01-en.mp4" \
  --data-urlencode "caption=Glass on all 4 sides. No dead angles. #displaycabinet #miutenn" \
  --data-urlencode "share_to_feed=true" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"

# Step 2: 每隔 5 秒轮询转码状态，直至 status_code == "FINISHED"
curl -G "https://graph.facebook.com/${API_VER}/${IG_CREATION_ID}" \
  --data-urlencode "fields=status_code,status" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"

# Step 3: 正式发布（返回 IG_MEDIA_ID）
curl -X POST "https://graph.facebook.com/${API_VER}/${IG_USER_ID}/media_publish" \
  --data-urlencode "creation_id=${IG_CREATION_ID}" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- 若发布单图帖子，将 Step 1 改为 `image_url=https://...` 并去掉 `media_type=REELS` 与 `video_url` 即可。

---

### 模块 2：自然流数据每日回填（纯自然流独立线）

#### 2.1 读取 Facebook 视频播放、3 秒播放与平均观看时长
```bash
curl -G "https://graph.facebook.com/${API_VER}/${FB_VIDEO_ID}/video_insights" \
  --data-urlencode "metric=total_video_impressions,total_video_views,total_video_views_unique,total_video_complete_views_30s,total_video_avg_time_watched" \
  --data-urlencode "access_token=${PAGE_TOKEN}"
```
- **核心派生指标**：`3 秒留存率 = total_video_views / total_video_impressions`；`平均完播率 = total_video_avg_time_watched / video_duration`。

#### 2.2 读取 Instagram Reels 播放、触达、互动与平均观看时长
```bash
curl -G "https://graph.facebook.com/${API_VER}/${IG_MEDIA_ID}/insights" \
  --data-urlencode "metric=views,reach,likes,comments,shares,saved,ig_reels_avg_watch_time,ig_reels_video_view_total_time" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

---

### 模块 3：广告投流赛马接口（Marketing API `v25.0` · 纯投流独立线）

严格对齐 **「每满 4 条单素材建 1 个 `$10/天` 测试 Ad Set → 跑 3–7 天赛马淘汰 → 优胜放大至 `$50/天`」** 闭环规则。

#### 3.1 上传广告视频到广告账户素材库
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/advideos" \
  --data-urlencode "file_url=https://your-relay.example.com/Ad01-en.mp4" \
  --data-urlencode "name=foshan-80061-Ad01-V1" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
# 返回 { "id": "<AD_VIDEO_ID>" }
```

#### 3.2 查询在线 Campaign 与现有 AdSet（优先复用已有转化系列）
```bash
curl -G "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/campaigns" \
  --data-urlencode "fields=id,name,objective,status,daily_budget" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

#### 3.3 创建 `$10/天` 赛马测试广告组（Ad Set）
> 预算单位为**美分（cents）**：`$10` = `1000`，`$50` = `5000`；默认以 `status=PAUSED` 安全创建，核对落地页后再改 `ACTIVE`。
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/adsets" \
  --data-urlencode "name=TestSet-20261204-Batch01" \
  --data-urlencode "campaign_id=<CAMPAIGN_ID>" \
  --data-urlencode "daily_budget=1000" \
  --data-urlencode "billing_event=IMPRESSIONS" \
  --data-urlencode "optimization_goal=OFFSITE_CONVERSIONS" \
  --data-urlencode "bid_strategy=LOWEST_COST_WITHOUT_CAP" \
  --data-urlencode "promoted_object={\"pixel_id\":\"${PIXEL_ID}\",\"custom_event_type\":\"INITIATED_CHECKOUT\"}" \
  --data-urlencode 'targeting={"geo_locations":{"countries":["US"]},"age_min":25,"age_max":65}' \
  --data-urlencode "status=PAUSED" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
# 返回 { "id": "<ADSET_ID>" }
```

#### 3.4 创建单素材广告创意（Ad Creative，严禁轮播，CTA 固定 `SHOP_NOW`）
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/adcreatives" \
  --data-urlencode "name=Creative-Ad01-V1" \
  --data-urlencode "object_story_spec={
    \"page_id\":\"${PAGE_ID}\",
    \"instagram_user_id\":\"${IG_USER_ID}\",
    \"video_data\":{
      \"video_id\":\"<AD_VIDEO_ID>\",
      \"title\":\"Luxury Glass Display Cabinet for Handbags\",
      \"message\":\"Give your designer bags a museum-grade home with soft LED lighting.\",
      \"call_to_action\":{\"type\":\"SHOP_NOW\",\"value\":{\"link\":\"https://<MIUTENN_LANDING_URL>\"}}
    }
  }" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
# 返回 { "id": "<CREATIVE_ID>" }
```

#### 3.5 创建单条广告（Ad，每组挂载 4 条）
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/ads" \
  --data-urlencode "name=Ad01-V1-Collectible" \
  --data-urlencode "adset_id=<ADSET_ID>" \
  --data-urlencode 'creative={"creative_id":"<CREATIVE_ID>"}' \
  --data-urlencode "status=PAUSED" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
# 返回 { "id": "<AD_ID>" }
```

#### 3.6 拉取单素材全链路转化数据（曝光 / 消耗 / 点击 / 完播 / 加购 / 结账 / 下单）
```bash
curl -G "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/insights" \
  --data-urlencode "level=ad" \
  --data-urlencode "date_preset=last_7d" \
  --data-urlencode "fields=campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,reach,clicks,ctr,cpc,cpm,actions,action_values,video_p25_watched_actions,video_p75_watched_actions,video_p100_watched_actions" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- 从返回数组 `actions` / `action_values` 中按 `action_type` 抽取：`landing_page_view`（落地页浏览）、`add_to_cart`（加购）、`initiate_checkout`（发起结账）、`purchase`（下单与成交额）。

#### 3.7 赛马裁决：关停弱素材 & 爆款组预算 `$10 → $50`
```bash
# 关停无转化单条广告
curl -X POST "https://graph.facebook.com/${API_VER}/<AD_ID>" \
  --data-urlencode "status=PAUSED" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"

# 优胜广告组日预算提升至 $50（5000 美分）
curl -X POST "https://graph.facebook.com/${API_VER}/<ADSET_ID>" \
  --data-urlencode "daily_budget=5000" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

---

## 五、上线联调前最后 3 项外部工程配置

1. **Google Drive API 自动拉取凭证**：在新加坡 Worker 配置只读 OAuth / Service Account，定时扫描上游日期目录并过滤 `muted` 静音片；
2. **公网 MP4 直链中继**：配置 Cloudflare R2 / OSS / 静态临时目录，为 IG Reels 与广告素材上传提供短期 HTTPS MP4 直链；
3. **落地页 URL 绑定**：填入 WordPress 独立站默认商品列表页（或上线后的 8 商品极简广告落地页）至 `3.4 Ad Creative` 模板即可开跑首轮测试。
