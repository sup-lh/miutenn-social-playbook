# Miutenn Meta API v25.0 权限实测与接口对接手册（脱敏版）

> **实测日期**：2026-12-04  
> **接口版本**：Meta `Graph API v25.0` & `Marketing API v25.0`  
> **安全声明**：本文档已做全量脱敏处理，不含任何账号密码、绑定邮箱、2FA 密钥或真实 `Access Token`。

---

## 一、实测通过的核心资产与权限总览

| 模块 | 名称 | 官方 ID | 接口状态 |
|---|---|---|---|
| **企业总后台（BM）** | `Miutenn` | `1849430749406353` | ✅ Full Access 管理员已就绪 |
| **关联应用（App）** | `Miutenn Auto Ops` | `1729466938706644` | ✅ Business 类型（Development 模式可直连自家资产） |
| **系统用户（System User）** | `Miutenn-Auto-Bot` | `122094134373578965` | ✅ Employee 角色（绕开新管理员 7 天限制），Token `expires_at = 0` 永不过期 |
| **Facebook 公共主页** | `Miutenn` | `1401831836351453` | ✅ 已成功换取 `Page Access Token` |
| **Instagram 商业号** | `@miutenn_home` | `17841449753824031` | ✅ 与 FB 主页双向绑定，已实测拉出历史视频与 Insights |
| **代理广告账户** | `BF-腾诺维-美国-FB-1238-1` | `act_1110290191805739` | ✅ 蓝色光标代理户（USD / Los Angeles），已拉出在线广告与转化事件 |
| **独立站 Pixel** | `miutenn pixel` | `2150164469708551` | ✅ 已通过 `/adspixels` 实测拉取，在线优化事件 `INITIATED_CHECKOUT` |

### 已验通的 10 个核心 Scope
- **FB 自然流**：`pages_show_list`、`pages_read_engagement`、`pages_manage_posts`
- **INS 自然流**：`instagram_basic`、`instagram_content_publish`、`instagram_manage_insights`
- **广告投流赛马**：`ads_management`、`ads_read`、`read_insights`
- **企业管理**：`business_management`

---

## 二、环境变量约定

```bash
export API_VER="v25.0"
export META_SYSTEM_USER_TOKEN="<YOUR_NEVER_EXPIRE_SYSTEM_USER_TOKEN>"
export PAGE_ID="1401831836351453"
export IG_USER_ID="17841449753824031"
export AD_ACCOUNT_ID="act_1110290191805739"
export PIXEL_ID="2150164469708551"
```

---

## 三、核心接口调用模板

### 1. 连通性自检与换取 Page Token
```bash
curl -G "https://graph.facebook.com/${API_VER}/${PAGE_ID}" \
  --data-urlencode "fields=id,name,access_token,instagram_business_account{id,username,followers_count}" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

### 2. 自然流双端并行发布（需先将 Google Drive 视频中转为公网直链 MP4）
- **Facebook 主页视频**：
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${PAGE_ID}/videos" \
  --data-urlencode "file_url=https://your-relay.example.com/Ad01-en.mp4" \
  --data-urlencode "title=Luxury Glass Display Cabinet" \
  --data-urlencode "description=Showcase your collection in soft LED light. #displaycabinet #miutenn" \
  --data-urlencode "access_token=${PAGE_TOKEN}"
```
- **Instagram Reels（创建容器 → 轮询 `FINISHED` → 发布）**：
```bash
# Step 1: Create container
curl -X POST "https://graph.facebook.com/${API_VER}/${IG_USER_ID}/media" \
  --data-urlencode "media_type=REELS" \
  --data-urlencode "video_url=https://your-relay.example.com/Ad01-en.mp4" \
  --data-urlencode "caption=Glass on all 4 sides. No dead angles. #displaycabinet #miutenn" \
  --data-urlencode "share_to_feed=true" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"

# Step 2: Poll status_code == FINISHED
curl -G "https://graph.facebook.com/${API_VER}/${IG_CREATION_ID}" \
  --data-urlencode "fields=status_code,status" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"

# Step 3: Publish
curl -X POST "https://graph.facebook.com/${API_VER}/${IG_USER_ID}/media_publish" \
  --data-urlencode "creation_id=${IG_CREATION_ID}" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

### 3. 自然流与纯投流双线数据回填
- **IG 单条视频 Insights**：
```bash
curl -G "https://graph.facebook.com/${API_VER}/${IG_MEDIA_ID}/insights" \
  --data-urlencode "metric=views,reach,likes,comments,shares,saved" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **广告单素材全链路转化 Insights（纯投流独立线）**：
```bash
curl -G "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/insights" \
  --data-urlencode "level=ad" \
  --data-urlencode "date_preset=last_7d" \
  --data-urlencode "fields=campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,reach,clicks,ctr,actions,action_values" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```

### 4. 4 素材 `$10 → $50` 赛马建组与调优
- **新建 `$10/天`（`1000` 美分）赛马 Ad Set（默认 `PAUSED` 安全态）**：
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/${AD_ACCOUNT_ID}/adsets" \
  --data-urlencode "name=TestSet-Batch01" \
  --data-urlencode "campaign_id=<CAMPAIGN_ID>" \
  --data-urlencode "daily_budget=1000" \
  --data-urlencode "billing_event=IMPRESSIONS" \
  --data-urlencode "optimization_goal=OFFSITE_CONVERSIONS" \
  --data-urlencode "bid_strategy=LOWEST_COST_WITHOUT_CAP" \
  --data-urlencode "promoted_object={\"pixel_id\":\"${PIXEL_ID}\",\"custom_event_type\":\"INITIATED_CHECKOUT\"}" \
  --data-urlencode 'targeting={"geo_locations":{"countries":["US"]},"age_min":25,"age_max":65}' \
  --data-urlencode "status=PAUSED" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **优胜广告组提预算至 `$50/天`（`5000` 美分）**：
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/<ADSET_ID>" \
  --data-urlencode "daily_budget=5000" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
- **关停无转化单条广告**：
```bash
curl -X POST "https://graph.facebook.com/${API_VER}/<AD_ID>" \
  --data-urlencode "status=PAUSED" \
  --data-urlencode "access_token=${META_SYSTEM_USER_TOKEN}"
```
