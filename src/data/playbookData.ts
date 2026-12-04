export type LoopId = 'auth-api' | 'organic-loop' | 'ad-horse-race' | 'feishu-worker'

export interface LoopItem {
  id: LoopId
  index: string
  title: string
  subtitle: string
  meta: string
  summary: string
  whyItMatters: string
  keyFacts: string[]
  decisions: string[]
  pitfalls: string[]
}

export interface TimelineEntry {
  date: string
  phase: string
  title: string
  detail: string
  outcome: string
}

export interface PlatformLedgerRow {
  layer: string
  name: string
  domain: string
  href: string
  role: string
  status: string
}

export interface MetricItem {
  value: string
  unit: string
  label: string
  note: string
}

export const HERO_METRICS: MetricItem[] = [
  {
    value: '04',
    unit: '闭环',
    label: '全链路工程模块',
    note: '权限底座 · 自然流日更 · 赛马投流 · 多维中控',
  },
  {
    value: '10',
    unit: '项',
    label: '实测验通 Scope',
    note: 'Graph & Marketing API v25.0 永不过期口令',
  },
  {
    value: '$50',
    unit: '/天',
    label: '爆款放量预算档',
    note: '每满 4 条素材建 $10 测试组 · 3–7 天赛马晋级',
  },
  {
    value: '01',
    unit: '次/周',
    label: '人工集中预审',
    note: '单素材唯一 ID 追踪 · 每日自动日更 1 条',
  },
]

export const LOOP_ITEMS: LoopItem[] = [
  {
    id: 'auth-api',
    index: '01',
    title: '权限破局与 Meta v25.0 底座',
    subtitle: '从海外小号风控拦阻，到永不过期 System User Token 全线 10/10 绿灯',
    meta: 'BM 1849430749406353 / Graph & Marketing v25.0 / 永不过期',
    summary:
      'Meta 严禁第三方工具直接绑定公司官号。整个接入被拆解为「个人工牌 → 企业总后台 BM → 主页/INS/广告户资产 → 自建 Business App + System User Token」四层拓扑，实测打通全部 10 项读写与投流权限。',
    whyItMatters:
      '此前用新近采购账号连续两次被 Meta 风控拦截（`The user cannot be added to the business`），QQ 邮箱新注册则秒触发桌面端人脸自拍 `checkpoint`。最终切换高权重老号通关，并通过 `Employee` 角色专用系统用户直接绕开新管理员 7 天限制，实现一劳永逸的零封号 API 底座。',
    keyFacts: [
      '**企业后台（BM）**：`Miutenn`（ID `1849430749406353`，2026-11-17 创建，Unverified），操作号获 `Full access` 全权管理。',
      '**双端官号已实测绑定**：Facebook 主页 `Miutenn`（`1401831836351453`）与 Instagram 商业号 `@miutenn_home`（`17841449753824031`）双向连通。',
      '**海外代理广告户**：`BF-腾诺维-美国-FB-1238-1`（`act_1110290191805739`，蓝色光标开户，USD / `America/Los_Angeles`），实测具备 `Manage campaigns` 与 `View performance` 读写权限。',
      '**独立站 Pixel**：`miutenn pixel`（ID `2150164469708551`），在线广告组当前优化事件为 `INITIATED_CHECKOUT`。',
    ],
    decisions: [
      '**绕开 7 天限制**：用 `Employee` 角色创建 `Miutenn-Auto-Bot`，再通过 `Assign assets` 手动勾齐 App / Page / IG / Ad Account 四项资产，API 能力与 Admin 系统用户完全一致。',
      '**免审核直连自家资产**：创建 Business 类型应用 `Miutenn Auto Ops`（App ID `1729466938706644`），保持 Development 模式即可操作自家 BM 资产，无需等待 App Review 或企业认证。',
      '**零明文秘钥纪律**：所有账号密码、32 位 TOTP 种子与 `EAA...` 永不过期口令仅存于服务端 `.env` 与私密密码管理器，严禁落入代码库与共享文档。',
    ],
    pitfalls: [
      '采购号 `dropinboxes.com` 独立域名无法直连，实际寄宿在 `fviainboxes.com` 的下拉后缀选项内。',
      'Meta 官方 BM 邀请邮件默认落入 Outlook 的 **Other** 栏而非 Focused 栏，极易误判未收到。',
      '海外采购号全程必须锁死单一新加坡节点与同一浏览器指纹；一旦跨区跳回国内 IP，极易触发 BM 冷却拦截。',
    ],
  },
  {
    id: 'organic-loop',
    index: '02',
    title: '上游素材与自然流双端日更',
    subtitle: 'Google Drive 唯一素材库 × AI 识图英文文案 × FB & INS 并行一次性消费',
    meta: 'GrokBot视频交付 / 日更 1–3 条 / 唯一素材 ID 裂变',
    summary:
      '明确「视频绝不上传飞书、统一存 Google Drive」原则。系统定时扫描 `GrokBot视频交付` 日期目录，过滤静音测试片，调用多模态大模型按 Miutenn 展示柜英文调性生成文案与标签，经每周一次人工预审后，单边并行推至 FB 与 INS。',
    whyItMatters:
      '自然流的核心定位不是直接卖货，而是「低成本维持官号活跃 + 免费自来水初筛素材」。单条素材仅消费一次、不可复用，发布后自动持续监听播放量、3 秒留存率（Retention）与完播率并回填台账。',
    keyFacts: [
      '**上游目录结构**：按生产日期建目录（如 `2026-11-14` 至 `2026-11-28`），单条英文 `.mp4` 成片约 `11–27 MB`，主体为佛山货盘（`foshan-80061` / `80081`）玻璃灯光展示柜。',
      '**天然主键与裂变追踪**：支持 `脚本A-V1` → `V1-1` → `V1-1-2` 树状版本裂变编号，与 Google Drive 原文件及飞书表唯一映射。',
      '**实测风格样本**：通过 IG API 拉取 `@miutenn_home` 历史发帖，锚定品牌英文口吻（短句、场景氛围感、`#displaycabinet #figurecollection #rgbdecor`）。',
      '**发布节律**：单平台日更 **1 条**（上限 **3 条**），支持单视频与单图；自然流发帖与后续广告投放解耦，互不强绑。',
    ],
    decisions: [
      '**严格过滤静音片**：自动拉取默认仅抓取 `成片-` 与有声 `live` 版，自动跳过含 `muted` 标识的静音测试片。',
      '**公网直链中转层**：Instagram Content Publishing API 不接受 Google Drive 分享网页；Worker 下载 MP4 后临时托管至公网 HTTPS 直链（R2 / OSS / 静态目录），轮询 `status_code=FINISHED` 完成发布后即刻清理。',
      '**每周一次集中预审**：运营无需天天盯盘，在飞书多维表格每周集中审核 7–14 条素材并定好发布日期，其余由定时任务接管。',
    ],
    pitfalls: [
      '不要把 20MB+ 视频附件直接存进飞书多维表格：上传尚可，接口拉取慢且临时签名链接极易过期。',
      '发布 FB 主页视频必须先用 System User Token 换取 `Page Access Token`，不能直接拿系统用户 Token 裸调 `/videos`。',
    ],
  },
  {
    id: 'ad-horse-race',
    index: '03',
    title: '4 素材 $10 → $50 广告赛马引擎',
    subtitle: '单广告单素材 × 满 4 条建 $10 测试组 × 3–7 天优胜放量与弱者淘汰',
    meta: 'Marketing API v25.0 / 单素材严禁轮播 / Shop Now',
    summary:
      '将经过初筛或人工勾选的合格素材放入飞书投流缓冲池，每凑满 4 条自动/半自动创建一个日预算 $10 的测试 Ad Set。跑 3–7 天观察 Meta 预算分配倾斜与加购/结账转化，留下爆款转入 $50 放量组，差片关停并标明下线原因。',
    whyItMatters:
      'Facebook Ads 最大的优势在于「精准且便宜试错」——一天仅花 $10 即可让平台算法替我们赛马。组内若放太多素材会互相压量看不清，固定 4 条既能快速跑出胜者，又能把被压量的潜力素材拆出重组复测。',
    keyFacts: [
      '**Ad Set 统一管全局**：日预算（初始 `1000` 美分 = `$10`）、受众年龄与消费能力定向、默认商品列表落地页、Pixel 优化目标（`INITIATED_CHECKOUT`）均在组级统一设定并同步给旗下 4 条广告。',
      '**Ad 坚持单素材原则**：仅用单视频或单图，**严禁使用多图轮播**（轮播无法定位单张素材转化贡献）；CTA 按钮统一选 `SHOP_NOW`。',
      '**实测在投基线**：API 已实测拉回近 30 天在线转化广告真实数据（消耗 `$17.83`、曝光 `446`、点击 `31`、落地页浏览 `26` 及完整 `actions` 事件数组）。',
      '**双线严格隔离**：纯投流数据单独写入广告监测表，与自然流表完全分轨，防止付费流量污染自然流互动基准。',
    ],
    decisions: [
      '**满 4 建组自动化**：缓冲池达 4 条即按 `PAUSED` 安全状态建组，确认落地页与文案无误后一键 `ACTIVE` 开跑。',
      '**三类赛马裁决动作**：① 跑出高消耗高转化 → 晋级 `$50`（`5000` 美分）放量组；② 被同组爆款压量几乎无曝光 → 拆出另建新组复测；③ 跑满周期无点击无转化 → 关停并强制填写下线原因归档。',
      '**人机分工边界**：Title、卖点文案与数据监控交由 AI 与 API；人只聚焦两件高杠杆事——**迭代视频素材**与**优化独立站落地页**。',
    ],
    pitfalls: [
      'Meta Marketing API 的预算字段单位为**美分（cents）**，`$10` 必须传 `1000`，误传 `10` 会直接报错或无法消耗。',
      '禁止把未做埋点校验的新落地页直接切全量预算；先确认 `miutenn pixel (2150164469708551)` 触发 `PageView` 与 `InitiateCheckout` 事件正常。',
    ],
  },
  {
    id: 'feishu-worker',
    index: '04',
    title: '飞书多维表格中控 × 海外轻量 Worker',
    subtitle: '零外部重型前端网站 · 4 表 1 看板承载全部人工协作，无前端脚本跑通海外接口',
    meta: '4 张关联多维表 / 新加坡轻量 Worker / WordPress 8 品落地页',
    summary:
      '一期果断放弃重型自建 Web 后台，采用「飞书多维表格做人机交互 UI 与双线仪表盘 + 一台新加坡轻量无前端 Worker 跑 Google Drive、Gemini 与 Meta API」的务实架构，3–5 天即可上线跑通真实业务。',
    whyItMatters:
      '团队与客户每天都在飞书协作，多维表格自带画廊预审、日历排期、关联公式、权限管控与移动审批；把海外网络代理、MP4 公网直链中转与多模态视频解析全部下沉给纯后端 Worker，既跨过国内云端网络限制，又做到极低维护成本。',
    keyFacts: [
      '**4 张核心关联表**：`素材资产与自然流排期`（自然流线）、`投流赛马广告组`（`$10→$50` 控制）、`投流单素材监测`（纯投流线）、`配置与执行日志`（无明文秘钥）。',
      '**4 个核心 Cron 任务**：① 扫盘入库 + AI 写英文文案；② 到点中转 MP4 直链并行双发 FB & INS；③ 每日双线 Insights 回填 + 飞书群赛马日报；④ 响应人工审批指令调 Marketing API 建组/调预算/关停。',
      '**独立站闭环联动**：WordPress 独立站已埋 Meta Pixel 与 Google 流量监测，下一阶段将上线仅展示 **8 个核心商品** 的极简广告落地页置于首页首位，缩短移动端决策路径。',
    ],
    decisions: [
      '**一期不建外部 Web 后台**：除非未来彻底脱离飞书协作或对外 SaaS 商业化，否则绝不为重复造轮子消耗数周研发周期。',
      '**半自动安全阀**：发帖与投流初期均以飞书表格状态字段作为人工审批闸门，待 2–4 周数据与规则收敛后，再接入客户蒸馏的投流课程方法论实现全自动调优。',
    ],
    pitfalls: [
      '飞书多维表格原生自动化 HTTP 节点运行在国内机房，无法稳定直连 Google Drive 与 Meta Graph API，必须由海外 Worker 反向轮询飞书 API。',
      '独立站后台需定期甄别异常爬虫/刷量产生的虚假付费搜索流量，并及时清理已占 80% 免费额度的客服询盘池。',
    ],
  },
]

export const CHRONICLE_TIMELINE: TimelineEntry[] = [
  {
    date: '11.27',
    phase: '需求启动',
    title: '对齐社媒核心链路与首轮 INS 配置诉求',
    detail: '拆解初版妙记：明确日常自然流同步发布、投流前置选品与双线独立监测三大蓝图，锁定先跑通真实企业环境 MVP 的节奏。',
    outcome: '明确三阶段路线图',
  },
  {
    date: '11.30',
    phase: '账号破冰',
    title: '解码采购号 6 段资料结构，独立解开 2FA 密钥卡点',
    detail: '从原始资料中识别出 32 位 Base32 TOTP 密钥与临时辅助收码域，通过 `fviainboxes` 拿到微软安全码成功登录绑定邮箱。',
    outcome: '打通个人号与邮箱链路',
  },
  {
    date: '12.03',
    phase: '风控排障',
    title: '双次 BM 邀请被拦与 Google Drive 上游素材库交付',
    detail: '两次接受 Miutenn BM 邀请均遭 Meta 拦截；核查账户品质无违规，精准定位新 BM + 跨区登录风控成因；同日验收 `GrokBot视频交付` 素材目录结构。',
    outcome: '锁定上游目录与破局方案',
  },
  {
    date: '12.04 午',
    phase: '研讨定版',
    title: '35 分钟深度研讨，拍板赛马机制与中控架构',
    detail: '敲定 Google Drive 唯一存储、飞书多维表格预审中控、每日 1 条日更、每满 4 条建 $10 组赛马放大至 $50、严禁轮播及 WordPress 8 品落地页方向。',
    outcome: '全链路业务规则彻底冻结',
  },
  {
    date: '12.04 夕',
    phase: '全线验通',
    title: '老号一举通关 BM，Meta v25.0 全部 10 项 API 实测绿灯',
    detail: '切高权重老号经 `fviainboxes` 下拉切换 `dropinboxes` 极速通关；建 `Miutenn Auto Ops` 应用与 `Employee` 系统用户拿到永不过期 Token，实测拉通 FB/IG/Ads/Pixel 全量活数据。',
    outcome: 'API 底座 100% 就绪',
  },
]

export const PLATFORM_LEDGER: PlatformLedgerRow[] = [
  {
    layer: '身份层',
    name: 'Facebook 个人操作号',
    domain: 'facebook.com',
    href: 'https://www.facebook.com/',
    role: '充当企业后台操作员“工牌”，全程锁死新加坡单一节点',
    status: '高权重老号已通',
  },
  {
    layer: '验证层',
    name: 'TOTP 二步验证器',
    domain: 'Google Authenticator / Duo',
    href: 'https://support.google.com/accounts/answer/1066447',
    role: '托管 32 位 TOTP 密钥，离线生成 6 位动态安全码',
    status: '秘钥私密托管',
  },
  {
    layer: '验证层',
    name: 'Outlook 与临时收码箱',
    domain: 'outlook.live.com · fviainboxes.com',
    href: 'https://outlook.live.com/',
    role: '接收 BM 邀请邮件（Other 栏）及微软登录校验码（支持下拉切 dropinboxes）',
    status: '校验已全通',
  },
  {
    layer: '权限层',
    name: 'Meta 商务管理平台（BM）',
    domain: 'business.facebook.com/settings',
    href: 'https://business.facebook.com/settings',
    role: 'Miutenn 企业总后台，统一分配主页、INS、广告户与系统用户',
    status: 'Full Access',
  },
  {
    layer: '权限层',
    name: 'Meta Business Suite',
    domain: 'business.facebook.com/latest/home',
    href: 'https://business.facebook.com/latest/home',
    role: '核验 FB 主页与 `@miutenn_home` 双向绑定、排期与互动面板',
    status: '双端蓝粉亮灯',
  },
  {
    layer: '接口层',
    name: 'Meta for Developers',
    domain: 'developers.facebook.com',
    href: 'https://developers.facebook.com/',
    role: '托管 `Miutenn Auto Ops` 应用（v25.0），签发永不过期 System User Token',
    status: '10/10 绿灯',
  },
  {
    layer: '素材层',
    name: 'Google Drive 上游成片库',
    domain: 'drive.google.com',
    href: 'https://drive.google.com/drive/folders/1f55l6LDxZWEAXrTQhdql4ocq3AnkLYPU?usp=sharing',
    role: '`GrokBot视频交付` 按日交付英文展示柜成片（自动过滤 muted）',
    status: '已开放访问',
  },
  {
    layer: '中控层',
    name: '飞书多维表格 + WordPress 独立站',
    domain: 'feishu.cn · WordPress Pixel',
    href: 'https://gws6dufn1cm.feishu.cn/docx/FuUad459loDn6ax825WctuBhndb',
    role: '飞书承载每周预审与双线赛马看板；WordPress 承接 Pixel 埋点与 8 品转化页',
    status: '架构已定版',
  },
]

export const HEALTH_CHECK_CURL = `curl -G "https://graph.facebook.com/v25.0/1401831836351453" \\
  --data-urlencode "fields=id,name,instagram_business_account{id,username}" \\
  --data-urlencode "access_token=\${META_SYSTEM_USER_TOKEN}"`
