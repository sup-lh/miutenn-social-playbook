export type ApiModuleId = 'health-auth' | 'dual-publish' | 'organic-insights' | 'ad-horse-race-api'

export interface ApiAssetRow {
  category: string
  name: string
  id: string
  permission: string
  verifiedNote: string
}

export interface ApiEndpointSpec {
  code: string
  method: 'GET' | 'POST'
  path: string
  title: string
  description: string
  curl: string
  responseHint: string
}

export interface ApiModuleSpec {
  id: ApiModuleId
  index: string
  tag: string
  title: string
  subtitle: string
  endpointSummary: string
  scopes: string[]
  prerequisites: string[]
  endpoints: ApiEndpointSpec[]
}

export const API_ENV_BLOCK = `export API_VER="v25.0"
export META_SYSTEM_USER_TOKEN="<YOUR_NEVER_EXPIRE_SYSTEM_USER_TOKEN>"
export PAGE_ID="1401831836351453"
export IG_USER_ID="17841449753824031"
export AD_ACCOUNT_ID="act_1110290191805739"
export PIXEL_ID="2150164469708551"`

export const VERIFIED_API_ASSETS: ApiAssetRow[] = [
  {
    category: '企业 BM',
    name: 'Miutenn',
    id: '1849430749406353',
    permission: 'Full Access · 管理员',
    verifiedNote: '2026-11-17 创建（Unverified），直连自家资产无需 App Review',
  },
  {
    category: 'Meta App',
    name: 'Miutenn Auto Ops',
    id: '1729466938706644',
    permission: 'Business · Dev 模式',
    verifiedNote: '已挂接 BM，实测调用 Graph & Marketing API v25.0',
  },
  {
    category: '系统用户',
    name: 'Miutenn-Auto-Bot',
    id: '122094134373578965',
    permission: 'Employee · 10/10 Scope',
    verifiedNote: 'expires_at = 0（永不过期），已手动绑定全部 4 大资产',
  },
  {
    category: 'FB 主页',
    name: 'Miutenn Page',
    id: '1401831836351453',
    permission: 'Full Control',
    verifiedNote: '已实测换出 Page Access Token，支持视频与 Reels 发布',
  },
  {
    category: 'INS 商业号',
    name: '@miutenn_home',
    id: '17841449753824031',
    permission: 'Content · Insights · Ads',
    verifiedNote: '与 FB 主页双向绑定，实测拉回 views: 116 / reach: 107',
  },
  {
    category: '代理广告户',
    name: 'BF-腾诺维-美国-FB-1238-1',
    id: 'act_1110290191805739',
    permission: 'Manage Campaigns · Insights',
    verifiedNote: '蓝色光标美元户（Los Angeles）· 实测拉出在投系列与 $17.83 消耗',
  },
  {
    category: '独立站 Pixel',
    name: 'miutenn pixel',
    id: '2150164469708551',
    permission: 'Ad Account 已绑定',
    verifiedNote: '通过 /adspixels 实测拉取，在线优化事件 INITIATED_CHECKOUT',
  },
]

export const API_PROVISIONING_STEPS = [
  {
    step: '01',
    title: '建 Business 类型 App 并绑定 BM',
    detail:
      '在 Meta for Developers 选择 `Other → Business` 创建应用并关联 `Miutenn (1849430749406353)`，添加 Facebook Login for Business、Instagram、Marketing API，保持 Development 模式免审直连自家资产。',
  },
  {
    step: '02',
    title: '建 Employee 系统用户并分齐 4 项资产',
    detail:
      '新管理员加入未满 7 天会被拦截创建 Admin 系统用户；直接以 `Employee` 角色建 `Miutenn-Auto-Bot`，通过 `Assign assets` 手动勾齐 App / Page / IG / Ad Account，接口权限与 Admin 一致。',
  },
  {
    step: '03',
    title: '签发 Never Expire 令牌写入 .env',
    detail:
      '在系统用户页点 `Generate token`，选定应用与 `Never` 有效期，一次性勾齐 10 项核心 Scope；生成口令仅写入服务端环境变量，严禁落入代码仓库与共享文档。',
  },
]

export const API_MODULES: ApiModuleSpec[] = [
  {
    id: 'health-auth',
    index: 'M0',
    tag: '连通自检 · Token 换取',
    title: '令牌校验与 Page Token 换取',
    subtitle: '核验永不过期状态、10 项 Scope、FB/IG 双向绑定与美元广告户活跃度',
    endpointSummary: 'GET /debug_token · /{PAGE_ID} · /{AD_ACCOUNT_ID}',
    scopes: ['pages_show_list', 'business_management', 'ads_read'],
    prerequisites: [
      '发 FB 主页视频或 Reels 前，必须先调用 `/{PAGE_ID}?fields=access_token` 换取专属 `PAGE_TOKEN`，不可直接用 System User Token 裸调 `/videos`。',
      '线上实测返回 `expires_at: 0`、`account_status: 1`、`currency: USD` 及在线转化系列（`52570713309499` / `52568422215299`）。',
    ],
    endpoints: [
      {
        code: '0.1',
        method: 'GET',
        path: '/v25.0/debug_token',
        title: '校验 System User Token 有效期与 10 项 Scope',
        description: '确认 `is_valid=true`、`type=SYSTEM_USER` 且 `expires_at=0`（永不过期）。',
        curl: `curl -G "https://graph.facebook.com/v25.0/debug_token" \\
  --data-urlencode "input_token=\${META_SYSTEM_USER_TOKEN}" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '返回 app_id=1729466938706644、expires_at=0 及 10 个生效 scopes 数组',
      },
      {
        code: '0.2',
        method: 'GET',
        path: '/v25.0/1401831836351453',
        title: '换取 Page Access Token 并核验关联 IG',
        description: '一次请求同时拿到 FB 发帖所需的 `PAGE_TOKEN` 与绑定的 `@miutenn_home` ID。',
        curl: `curl -G "https://graph.facebook.com/v25.0/1401831836351453" \\
  --data-urlencode "fields=id,name,access_token,instagram_business_account{id,username,followers_count}" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '返回 access_token（即 PAGE_TOKEN）与 instagram_business_account.id=17841449753824031',
      },
      {
        code: '0.3',
        method: 'GET',
        path: '/v25.0/act_1110290191805739',
        title: '校验代理广告账户状态与币种时区',
        description: '核实代理户状态活跃（`account_status=1`）并读取结算币种与时区。',
        curl: `curl -G "https://graph.facebook.com/v25.0/act_1110290191805739" \\
  --data-urlencode "fields=id,name,account_status,currency,timezone_name" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '返回 BF-腾诺维-美国-FB-1238-1 · USD · America/Los_Angeles',
      },
    ],
  },
  {
    id: 'dual-publish',
    index: 'M1',
    tag: '自然流 · 双端并行发布',
    title: 'Facebook 视频 / Reels 与 Instagram Reels 同步发帖',
    subtitle: '公网 MP4 直链中转 × FB 主页直发 / Reels 3 步托管 × IG 容器轮询发布',
    endpointSummary: 'POST /videos · /video_reels · /media & /media_publish',
    scopes: ['pages_manage_posts', 'instagram_basic', 'instagram_content_publish'],
    prerequisites: [
      'Instagram 发布接口**不接受 Google Drive 分享网页链接**，Worker 须先下载成片并临时托管至公网 HTTPS MP4 直链（R2 / OSS / 静态目录），发布完即删。',
      '上游拉取自动跳过含 `muted` 的静音片；单条素材仅发一次、不可复用，发布后写回飞书多维表格标为 `已消费`。',
    ],
    endpoints: [
      {
        code: '1.1A',
        method: 'POST',
        path: '/v25.0/1401831836351453/videos',
        title: 'Facebook 主页常规短视频（1 步直发）',
        description: '使用换取到的 `PAGE_TOKEN` 传入公网 MP4 直链与 AI 生成英文标题文案。',
        curl: `curl -X POST "https://graph.facebook.com/v25.0/1401831836351453/videos" \\
  --data-urlencode "file_url=https://your-relay.example.com/Ad01-en.mp4" \\
  --data-urlencode "title=Your Bags Deserve Better Than a Dark Closet" \\
  --data-urlencode "description=Showcase your collection in soft museum lighting. #miutenn #displaycabinet" \\
  --data-urlencode "access_token=\${PAGE_TOKEN}"`,
        responseHint: '返回 { "id": "<FB_VIDEO_ID>" }，写入飞书自然流排期表',
      },
      {
        code: '1.1B',
        method: 'POST',
        path: '/v25.0/1401831836351453/video_reels',
        title: 'Facebook Reels 3 步直链托管发布',
        description: '初始化会话 → `rupload.facebook.com` 远程拉取 `file_url` → `finish` 正式公开。',
        curl: `# Step 1: 初始化上传会话
curl -X POST "https://graph.facebook.com/v25.0/1401831836351453/video_reels" \\
  -H "Content-Type: application/json" \\
  -d "{\\"upload_phase\\":\\"start\\",\\"access_token\\":\\"\${PAGE_TOKEN}\\"}"

# Step 2: 远程直链拉取上传（替换 FB_VIDEO_ID）
curl -X POST "https://rupload.facebook.com/video-upload/v25.0/\${FB_VIDEO_ID}" \\
  -H "Authorization: OAuth \${PAGE_TOKEN}" \\
  -H "file_url: https://your-relay.example.com/Ad01-en.mp4"

# Step 3: 完成发布
curl -X POST "https://graph.facebook.com/v25.0/1401831836351453/video_reels" \\
  --data-urlencode "upload_phase=finish" \\
  --data-urlencode "video_id=\${FB_VIDEO_ID}" \\
  --data-urlencode "video_state=PUBLISHED" \\
  --data-urlencode "description=Showcase your collection in soft museum lighting. #miutenn" \\
  --data-urlencode "access_token=\${PAGE_TOKEN}"`,
        responseHint: '适合竖屏短视频与 IG Reels 保持一致内容形态',
      },
      {
        code: '1.2',
        method: 'POST',
        path: '/v25.0/17841449753824031/media → /media_publish',
        title: 'Instagram Reels 容器创建、轮询与发布',
        description: '创建容器后每 5 秒轮询 `status_code`，变为 `FINISHED` 时触发 `/media_publish`。',
        curl: `# Step 1: 创建 Reels 容器
curl -X POST "https://graph.facebook.com/v25.0/17841449753824031/media" \\
  --data-urlencode "media_type=REELS" \\
  --data-urlencode "video_url=https://your-relay.example.com/Ad01-en.mp4" \\
  --data-urlencode "caption=Glass on all 4 sides. No dead angles. #displaycabinet #miutenn" \\
  --data-urlencode "share_to_feed=true" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"

# Step 2: 轮询转码状态直至 FINISHED
curl -G "https://graph.facebook.com/v25.0/\${IG_CREATION_ID}" \\
  --data-urlencode "fields=status_code,status" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"

# Step 3: 正式发布
curl -X POST "https://graph.facebook.com/v25.0/17841449753824031/media_publish" \\
  --data-urlencode "creation_id=\${IG_CREATION_ID}" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '单图帖子将 media_type=REELS 与 video_url 替换为 image_url 即可',
      },
    ],
  },
  {
    id: 'organic-insights',
    index: 'M2',
    tag: '自然流 · 数据回填',
    title: 'FB 与 INS 自然流播放、3 秒留存与完播采集',
    subtitle: '每日定时捞取双端自然流表现，独立回填飞书自然流表，严禁与付费投流混算',
    endpointSummary: 'GET /{FB_VIDEO_ID}/video_insights · /{IG_MEDIA_ID}/insights',
    scopes: ['pages_read_engagement', 'instagram_manage_insights', 'read_insights'],
    prerequisites: [
      '自然流数据单独回填至「素材资产与自然流排期表」，用于评估 3 秒留存与互动率并初筛高潜素材。',
      '已实测拉通 `@miutenn_home` 真实帖子 Insights（`views: 116`、`reach: 107`）与原版英文文案风格参考。',
    ],
    endpoints: [
      {
        code: '2.1',
        method: 'GET',
        path: '/v25.0/{FB_VIDEO_ID}/video_insights',
        title: '拉取 Facebook 视频曝光、3 秒播放与平均观看时长',
        description: '结合视频总时长计算 3 秒留存率（`views / impressions`）与平均完播率。',
        curl: `curl -G "https://graph.facebook.com/v25.0/\${FB_VIDEO_ID}/video_insights" \\
  --data-urlencode "metric=total_video_impressions,total_video_views,total_video_views_unique,total_video_complete_views_30s,total_video_avg_time_watched" \\
  --data-urlencode "access_token=\${PAGE_TOKEN}"`,
        responseHint: 'total_video_views 对应 3 秒播放，可精准量化前 3 秒钩子吸引力',
      },
      {
        code: '2.2',
        method: 'GET',
        path: '/v25.0/{IG_MEDIA_ID}/insights',
        title: '拉取 Instagram Reels 播放、触达、互动与平均时长',
        description: '一次性读取播放量、触达人数、赞评转藏与 Reels 平均观看时长。',
        curl: `curl -G "https://graph.facebook.com/v25.0/\${IG_MEDIA_ID}/insights" \\
  --data-urlencode "metric=views,reach,likes,comments,shares,saved,ig_reels_avg_watch_time,ig_reels_video_view_total_time" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '实测已返回 lifetime 维度 views / reach / engagement 完整指标',
      },
    ],
  },
  {
    id: 'ad-horse-race-api',
    index: 'M3',
    tag: '纯投流 · 4 素材赛马',
    title: 'Marketing API 建组、单素材投放、转化回流与 $10→$50 调优',
    subtitle: '传广告视频 → 满 4 条建 $10 测试组 → 拉点击/加购/结账/下单 → 优胜扩 $50、弱者关停',
    endpointSummary: 'POST /advideos · /adsets · /adcreatives · /ads · GET /insights',
    scopes: ['ads_management', 'ads_read', 'read_insights'],
    prerequisites: [
      '预算单位严格为**美分（cents）**：`$10/天 = 1000`、`$50/天 = 5000`，默认 `status=PAUSED` 创建确保零误烧。',
      '单条广告仅用单视频或单图，**严禁轮播**；CTA 固定 `SHOP_NOW`，Pixel 绑定 `miutenn pixel (2150164469708551)`，优化事件 `INITIATED_CHECKOUT`。',
    ],
    endpoints: [
      {
        code: '3.1',
        method: 'POST',
        path: '/v25.0/act_1110290191805739/advideos',
        title: '上传单条广告视频至代理广告户素材库',
        description: '将唯一素材编号（如 `foshan-80061-Ad01-V1`）直接写入广告素材名，确保全生命周期可溯源。',
        curl: `curl -X POST "https://graph.facebook.com/v25.0/act_1110290191805739/advideos" \\
  --data-urlencode "file_url=https://your-relay.example.com/Ad01-en.mp4" \\
  --data-urlencode "name=foshan-80061-Ad01-V1" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '返回 { "id": "<AD_VIDEO_ID>" }，供 3.4 Ad Creative 绑定',
      },
      {
        code: '3.2',
        method: 'GET',
        path: '/v25.0/act_1110290191805739/campaigns',
        title: '查询在线 Campaign（优先复用现有转化系列）',
        description: '避免重复新建冗余系列，直接挂载到已验证的 `OUTCOME_SALES` 系列下新建测试 Ad Set。',
        curl: `curl -G "https://graph.facebook.com/v25.0/act_1110290191805739/campaigns" \\
  --data-urlencode "fields=id,name,objective,status,daily_budget" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '实测在线系列：52570713309499（镜柜圣诞广告）与 52568422215299',
      },
      {
        code: '3.3',
        method: 'POST',
        path: '/v25.0/act_1110290191805739/adsets',
        title: '创建 $10/天（1000 美分）赛马测试广告组',
        description: '统一设置日预算、US 受众定向与 `miutenn pixel` 转化优化目标，旗下挂载 4 条单素材广告。',
        curl: `curl -X POST "https://graph.facebook.com/v25.0/act_1110290191805739/adsets" \\
  --data-urlencode "name=TestSet-20261204-Batch01" \\
  --data-urlencode "campaign_id=<CAMPAIGN_ID>" \\
  --data-urlencode "daily_budget=1000" \\
  --data-urlencode "billing_event=IMPRESSIONS" \\
  --data-urlencode "optimization_goal=OFFSITE_CONVERSIONS" \\
  --data-urlencode "bid_strategy=LOWEST_COST_WITHOUT_CAP" \\
  --data-urlencode 'promoted_object={"pixel_id":"2150164469708551","custom_event_type":"INITIATED_CHECKOUT"}' \\
  --data-urlencode 'targeting={"geo_locations":{"countries":["US"]},"age_min":25,"age_max":65}' \\
  --data-urlencode "status=PAUSED" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '返回 { "id": "<ADSET_ID>" }，默认 PAUSED 人工复核后开启',
      },
      {
        code: '3.4',
        method: 'POST',
        path: '/v25.0/act_1110290191805739/adcreatives → /ads',
        title: '创建单素材创意（SHOP_NOW）并挂载为单条广告',
        description: '绑定主页、INS、广告视频与独立站落地页（默认商品列表页或 8 品精简转化页）。',
        curl: `# Step 1: 创建单素材广告创意（严禁轮播）
curl -X POST "https://graph.facebook.com/v25.0/act_1110290191805739/adcreatives" \\
  --data-urlencode "name=Creative-Ad01-V1" \\
  --data-urlencode 'object_story_spec={"page_id":"1401831836351453","instagram_user_id":"17841449753824031","video_data":{"video_id":"<AD_VIDEO_ID>","title":"Luxury Glass Display Cabinet for Handbags","message":"Give your designer bags a museum-grade home with soft LED lighting.","call_to_action":{"type":"SHOP_NOW","value":{"link":"https://<MIUTENN_LANDING_URL>"}}}}' \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"

# Step 2: 挂载到测试 Ad Set（每组 4 条）
curl -X POST "https://graph.facebook.com/v25.0/act_1110290191805739/ads" \\
  --data-urlencode "name=Ad01-V1-Collectible" \\
  --data-urlencode "adset_id=<ADSET_ID>" \\
  --data-urlencode 'creative={"creative_id":"<CREATIVE_ID>"}' \\
  --data-urlencode "status=PAUSED" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '单条广告独立对应单个素材，彻底杜绝归因混淆',
      },
      {
        code: '3.5',
        method: 'GET',
        path: '/v25.0/act_1110290191805739/insights',
        title: '拉取单素材全链路消耗与转化事件（纯投流独立线）',
        description: '按 `level=ad` 采集曝光、消耗、点击、25%/75%/100% 完播，以及 `actions` 中的加购/结账/下单。',
        curl: `curl -G "https://graph.facebook.com/v25.0/act_1110290191805739/insights" \\
  --data-urlencode "level=ad" \\
  --data-urlencode "date_preset=last_7d" \\
  --data-urlencode "fields=campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,reach,clicks,ctr,cpc,cpm,actions,action_values,video_p25_watched_actions,video_p75_watched_actions,video_p100_watched_actions" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '从 actions 提取 landing_page_view / add_to_cart / initiate_checkout / purchase',
      },
      {
        code: '3.6',
        method: 'POST',
        path: '/v25.0/{AD_ID} & /{ADSET_ID}',
        title: '赛马裁决：关停弱素材 & 爆款组预算 $10 → $50',
        description: '跑满 3–7 天后，关停无效果单条广告，并将胜出广告组日预算由 `1000` 扩至 `5000` 美分。',
        curl: `# 关停无效果单条广告
curl -X POST "https://graph.facebook.com/v25.0/<AD_ID>" \\
  --data-urlencode "status=PAUSED" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"

# 优胜广告组日预算提升至 $50（5000 美分）
curl -X POST "https://graph.facebook.com/v25.0/<ADSET_ID>" \\
  --data-urlencode "daily_budget=5000" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`,
        responseHint: '所有写操作初期均由飞书表格人工审批状态触发，零误调风险',
      },
    ],
  },
]
