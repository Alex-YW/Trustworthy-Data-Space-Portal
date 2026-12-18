/**
 * 可信数据空间 · 行业应用详情页 Skeleton Placeholder 渲染引擎
 * - 保留真实展示：导航栏、面包屑、slot-domain、slot-title、各模块 section-kicker，
 *   以及「可信底座支撑」及以下全部非行业属性模块（可信底座支撑、更多行业应用、CTA、页脚、弹窗）。
 * - 行业差异化内容使用语义化 Skeleton Placeholder：
 *   1) overview-diagram-card 采用整幅独立示意图面板占位；
 *   2) 其余行业内容区严格区分标题、正文段落、按钮/标签、圆形/方形图标、图片占位框。
 */
function initSkeletonIndustryPage(cfg) {
  document.title = `${cfg.title} · 可信数据空间`;

  const INDUSTRIES = {
    gov: [
      { key: 'city', href: 'product-city.html', name: '城市可信数据空间', sub: '公共数据授权运营与全域协同' },
      { key: 'traffic', href: 'product-traffic.html', name: '智慧交通可信数据空间', sub: '跨域路网协同与综合运力调度' },
      { key: 'bidding', href: 'product-bidding.html', name: '公共资源招投标空间', sub: '主体资质密核与围标串标审计' }
    ],
    livelihood: [
      { key: 'medical', href: 'product-medical.html', name: '医疗康养可信数据空间', sub: '多中心临床科研与医养协同' },
      { key: 'marriage', href: 'product-marriage.html', name: '婚姻可信核验空间', sub: '个人授权核验与隐私零泄露' },
      { key: 'talent', href: 'product-talent.html', name: '人才背调可信空间', sub: '学历履历权威核验防造假' }
    ],
    industry: [
      { key: 'finance', href: 'product-finance.html', name: '智慧金融可信数据空间', sub: '普惠信贷风控与多方反欺诈' },
      { key: 'tourism', href: 'product-detail.html', name: '区域文旅可信数据空间', sub: '惠民服务、产业协作与区域治理' }
    ]
  };

  /* 全部行业产品档案（用于“更多行业应用”正常展示，自动排除当前行业并优先推荐已完稿的文旅样板页） */
  const RELATED_CATALOG = {
    tourism: {
      href: 'product-detail.html',
      domain: '金融与产业经济',
      name: '区域文旅可信数据空间',
      desc: '主管部门、景区和商户在各自系统中保留原始记录，按约定协同完成资格核验、客群匹配、联合营销与区域消费分析。',
      emblemClass: 'red',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><circle cx="28.5" cy="11" r="4.8" fill="#FFFFFF"/><path d="M18 30L26.5 18L36 30H18Z" fill="rgba(255,255,255,0.42)"/><path d="M4 30L15.5 11L27.5 30H4Z" fill="#FFFFFF"/><path d="M15.5 11L18.8 16.5L16.4 15.5L14.5 17.2L12.5 16L15.5 11Z" fill="#C21825"/><path d="M6 33.4C12.5 31.4 19 35.2 26 33.2C29.5 32.2 32.5 32.6 35 33.6" stroke="rgba(255,255,255,0.72)" stroke-width="2.3" stroke-linecap="round"/></svg>'
    },
    city: {
      href: 'product-city.html',
      domain: '城市与公共治理',
      name: '城市可信数据空间',
      desc: '统筹政务公共数据与社会数据供给，安全支撑城市公共数据授权运营、跨部门治理与经济运行研判。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><rect x="4" y="18" width="9.5" height="16" rx="1.8" fill="rgba(255,255,255,0.4)"/><rect x="26" y="20" width="10" height="14" rx="1.8" fill="rgba(255,255,255,0.52)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.2 10H24.8C26 10 27 11 27 12.2V34H12V12.2C12 11 13 10 14.2 10ZM15.5 14.5H18.5V17.5H15.5V14.5ZM20.5 14.5H23.5V17.5H20.5V14.5Z" fill="#FFFFFF"/><rect x="3" y="33.5" width="34" height="2.4" rx="1.2" fill="#FFFFFF"/></svg>'
    },
    traffic: {
      href: 'product-traffic.html',
      domain: '城市与公共治理',
      name: '智慧交通可信数据空间',
      desc: '融合高速路网、公共交通、物流货运与出行平台数据，在不暴露商业轨迹前提下实现跨域运力调度。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><path d="M4.5 26C10.5 22 29.5 22 35.5 26" stroke="rgba(255,255,255,0.38)" stroke-width="3.4" stroke-linecap="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M15 19H25L31 35H9L15 19ZM19 22V25.5H21V22H19ZM19 28.5V32.5H21V28.5H19Z" fill="rgba(255,255,255,0.48)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20 4.5C15.5 4.5 11.8 8 11.8 12.3C11.8 17.8 20 24.5 20 24.5C20 24.5 28.2 17.8 28.2 12.3C28.2 8 24.5 4.5 20 4.5ZM20 15.2C18.2 15.2 16.8 13.8 16.8 12C16.8 10.2 18.2 8.8 20 8.8C21.8 8.8 23.2 10.2 23.2 12C23.2 13.8 21.8 15.2 20 15.2Z" fill="#FFFFFF"/></svg>'
    },
    bidding: {
      href: 'product-bidding.html',
      domain: '城市与公共治理',
      name: '公共资源招投标空间',
      desc: '面向招投标全流程提供主体资质核验、关联关系密文排查与评标留痕，有效防范围标串标。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><rect x="5" y="30" width="22" height="4.8" rx="2" fill="rgba(255,255,255,0.42)"/><rect x="8.5" y="26.5" width="15" height="3.5" rx="1.2" fill="rgba(255,255,255,0.78)"/><g transform="rotate(-38 17 16)"><rect x="10" y="8" width="14" height="8.5" rx="2" fill="#FFFFFF"/></g><circle cx="30.5" cy="11.5" r="6.5" fill="#FFFFFF"/><path d="M27.6 11.5L29.6 13.5L33.5 9.6" stroke="#C21825" stroke-width="2.4" stroke-linecap="round"/></svg>'
    },
    medical: {
      href: 'product-medical.html',
      domain: '民生与可信服务',
      name: '医疗康养可信数据空间',
      desc: '面向医院、康养机构与科研单位，支撑多中心专病临床科研与医养健康档案协同，保障病历不出院。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><path d="M20 4.5L32.5 9.2V18.6C32.5 26.8 27.2 32.1 20 35.5C12.8 32.1 7.5 26.8 7.5 18.6V9.2L20 4.5Z" fill="rgba(255,255,255,0.28)"/><rect x="17" y="11" width="6" height="17" rx="1.8" fill="#FFFFFF"/><rect x="11.5" y="16.5" width="17" height="6" rx="1.8" fill="#FFFFFF"/><path d="M12.8 19.5H16.6L18.3 16.2L20.8 22.8L22.5 19.5H27.2" stroke="#C21825" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    marriage: {
      href: 'product-marriage.html',
      domain: '民生与可信服务',
      name: '婚姻可信核验空间',
      desc: '在当事人充分知情授权前提下，面向婚恋交友与合规核验场景提供婚姻状态最小化核验，不留存明细。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><circle cx="14.5" cy="24" r="8.2" stroke="rgba(255,255,255,0.52)" stroke-width="4.2"/><circle cx="25.5" cy="24" r="8.2" stroke="#FFFFFF" stroke-width="4.2"/><path d="M20 5L25.5 10.5L20 16L14.5 10.5L20 5Z" fill="#FFFFFF"/><path d="M20 8L22.4 10.5L20 13L17.6 10.5L20 8Z" fill="#C21825"/></svg>'
    },
    talent: {
      href: 'product-talent.html',
      domain: '民生与可信服务',
      name: '人才背调可信空间',
      desc: '基于求职者主动授权，对接权威学历、职业资格与履历节点，为用人单位提供真实可信的背景核验服务。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><rect x="5" y="5.5" width="23.5" height="27.5" rx="3.5" fill="rgba(255,255,255,0.32)"/><circle cx="13.5" cy="18" r="3" fill="#FFFFFF"/><path d="M9 26.5C9 24 11 22.5 13.5 22.5C16 22.5 18 24 18 26.5" fill="#FFFFFF"/><circle cx="28.5" cy="27.5" r="7.5" fill="#FFFFFF"/><path d="M25.3 27.5L27.5 29.7L31.9 25.3" stroke="#C21825" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    },
    finance: {
      href: 'product-finance.html',
      domain: '金融与产业经济',
      name: '智慧金融可信数据空间',
      desc: '连接商业银行、征信机构与公共数据节点，依托隐私计算支撑中小微普惠授信评估与跨机构反欺诈建模。',
      emblemClass: '',
      iconSvg: '<svg width="24" height="24" viewBox="0 0 40 40" fill="none"><path d="M5 14L18.5 5.5L32 14V16.4H5V14Z" fill="#FFFFFF"/><rect x="8" y="18.2" width="3.5" height="10.5" rx="0.8" fill="rgba(255,255,255,0.6)"/><rect x="14.5" y="18.2" width="3.5" height="10.5" rx="0.8" fill="rgba(255,255,255,0.6)"/><circle cx="28" cy="26" r="8" fill="#FFFFFF"/><path d="M24.8 22.5L28 25.8L31.2 22.5M25.2 26.8H30.8M28 25.8V31" stroke="#C21825" stroke-width="2.2" stroke-linecap="round"/></svg>'
    }
  };

  /* 每个行业的 3 个关联推荐（均包含已完稿的文旅样板页，方便随时浏览完整页面） */
  const RELATED_PICKS = {
    city: ['tourism', 'traffic', 'bidding'],
    traffic: ['tourism', 'city', 'finance'],
    bidding: ['tourism', 'city', 'finance'],
    medical: ['tourism', 'talent', 'marriage'],
    marriage: ['tourism', 'talent', 'medical'],
    talent: ['tourism', 'marriage', 'medical'],
    finance: ['tourism', 'city', 'bidding']
  };

  const relatedItems = (RELATED_PICKS[cfg.key] || ['tourism', 'city', 'finance']).map(k => RELATED_CATALOG[k]);

  /* 通用底座支撑内容（无行业属性，全行业统一展示） */
  const GENERIC_BASE_LINKS = [
    {
      num: '底座能力 01',
      name: '可信接入连接器',
      desc: '适配多源异构业务系统接口，在供数方源端执行规则核验与最小化计算，原始数据留存本地、仅返回约定结果与回执。'
    },
    {
      num: '底座能力 02',
      name: '服务目录与按用途授权',
      desc: '基于统一服务目录与数据使用控制策略，按业务目的与参与角色最小化核定访问权限，杜绝数据越权流转与跨用途外溢。'
    },
    {
      num: '底座能力 03',
      name: '全链路存证与计量审计',
      desc: '完整记录数据申请、授权签发、服务调用与结果回执，形成不可篡改的合规审计链条，保障多方协作可追溯、可计量。'
    }
  ];

  const renderMegaCol = (title, items) => `
    <div>
      <div class="mega-col-title">${title}</div>
      ${items.map(it => `
        <a href="${it.href}" class="dropdown-item ${it.key === cfg.key ? 'current' : ''}" data-nav="${it.key}">
          <strong>${it.name}</strong><span>${it.sub}</span>
        </a>
      `).join('')}
    </div>
  `;

  /* 通用图标与图片占位 SVG */
  const ICON_SHIELD_GHOST = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  `;
  const ICON_SQUARE_GHOST = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3"/>
      <circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>
      <path d="M5 17l4.5-4.5 3.5 3.5 2.5-2.5L19 17"/>
    </svg>
  `;
  const ICON_IMAGE_PLACEHOLDER = `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="12" width="48" height="40" rx="6"/>
      <circle cx="22.5" cy="24.5" r="4"/>
      <path d="M12 45l13-13 9 9 7-7 11 11"/>
    </svg>
  `;
  const ICON_DIAGRAM_PLACEHOLDER = `
    <svg viewBox="0 0 72 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="6" y="10" width="60" height="44" rx="7"/>
      <rect x="13" y="20" width="13" height="8" rx="2"/>
      <rect x="13" y="36" width="13" height="8" rx="2"/>
      <circle cx="38" cy="32" r="7"/>
      <rect x="50" y="26" width="10" height="12" rx="2"/>
      <path d="M26 24l6 5M26 40l6-5M45 32h5"/>
    </svg>
  `;

  /* 6 个场景 Tab 的骨架变化参数 */
  const SCENE_SKEL_VARIANTS = [
    { tabMeta: '52%', tabTitle: '84%', titleW: '58%', pLines: ['100%', '96%', '92%', '68%'], vals: [['46%', '86%'], ['52%', '80%'], ['44%', '84%']] },
    { tabMeta: '48%', tabTitle: '78%', titleW: '64%', pLines: ['100%', '94%', '96%', '58%'], vals: [['50%', '82%'], ['44%', '88%'], ['48%', '76%']] },
    { tabMeta: '56%', tabTitle: '86%', titleW: '54%', pLines: ['100%', '98%', '89%', '74%'], vals: [['42%', '84%'], ['54%', '78%'], ['46%', '86%']] },
    { tabMeta: '50%', tabTitle: '80%', titleW: '62%', pLines: ['100%', '95%', '93%', '62%'], vals: [['48%', '80%'], ['46%', '86%'], ['52%', '78%']] },
    { tabMeta: '54%', tabTitle: '76%', titleW: '56%', pLines: ['100%', '97%', '90%', '70%'], vals: [['44%', '88%'], ['50%', '82%'], ['42%', '80%']] },
    { tabMeta: '46%', tabTitle: '82%', titleW: '66%', pLines: ['100%', '93%', '95%', '64%'], vals: [['52%', '78%'], ['46%', '84%'], ['50%', '86%']] }
  ];

  const appRoot = document.getElementById('skeleton-page-root');
  appRoot.innerHTML = `
    <!-- 1. 统一全局导航栏 -->
    <header class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="logo">
          <span class="logo-mark">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>
            </svg>
          </span>
          <span>可信数据空间</span>
        </a>
        <nav class="nav-links">
          <a href="index.html#arch">体系架构</a>
          <a href="index.html#base">可信底座</a>
          <a href="index.html#features">体系特点</a>
          <div class="nav-dropdown">
            <button class="nav-dropdown-trigger" type="button">
              行业应用
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="mega-menu">
              ${renderMegaCol('城市与公共治理', INDUSTRIES.gov)}
              ${renderMegaCol('民生与个人可信服务', INDUSTRIES.livelihood)}
              ${renderMegaCol('金融与产业经济', INDUSTRIES.industry)}
            </div>
          </div>
        </nav>
        <div class="nav-actions">
          <a href="index.html#base" class="btn btn-slate-outline btn-sm">了解可信底座</a>
          <button type="button" class="btn btn-primary btn-sm" onclick="openModal()">预约产品演示</button>
        </div>
      </div>
    </header>

    <!-- 面包屑栏 -->
    <div class="crumb-bar">
      <div class="container crumb-inner">
        <div class="breadcrumb">
          <a href="index.html">门户首页</a><span>/</span>
          <a href="index.html#products">行业应用</a><span>/</span>
          <strong id="slot-breadcrumb" style="color: var(--text-primary);">${cfg.title}</strong>
        </div>
        <a href="index.html#products" class="crumb-back">← 查看全部行业应用</a>
      </div>
    </div>

    <!-- 模块 1：产品首屏（真实展示 slot-domain 与 slot-title）+ 整幅示意图面板占位 -->
    <section class="hero">
      <div class="container">
        <div class="hero-top">
          <div class="hero-tag" id="slot-domain">${cfg.domainLabel}</div>
          <h1 id="slot-title">${cfg.title}</h1>
          <div class="sk-stack" style="margin-bottom: 28px; max-width: 720px;">
            <div class="sk-box sk-line" style="width: 96%;"></div>
            <div class="sk-box sk-line" style="width: 88%;"></div>
            <div class="sk-box sk-line" style="width: 56%;"></div>
          </div>
          <div class="hero-cta-row">
            <div class="sk-btn sk-btn-primary"></div>
            <div class="sk-btn sk-btn-outline"><span class="sk-box sk-btn-inner"></span></div>
            <div class="sk-hero-pillars">
              <span class="sk-pillar-item"><span class="sk-box sk-dot sk-accent"></span><span class="sk-box sk-line" style="width: 54px;"></span></span>
              <span class="sk-pillar-item"><span class="sk-box sk-dot sk-accent"></span><span class="sk-box sk-line" style="width: 54px;"></span></span>
              <span class="sk-pillar-item"><span class="sk-box sk-dot sk-accent"></span><span class="sk-box sk-line" style="width: 54px;"></span></span>
            </div>
          </div>
        </div>

        <!-- overview-diagram-card：整幅面板占位，适配各行业差异化示意图 -->
        <div class="overview-diagram-card">
          <div class="sk-diagram-panel" role="img" aria-label="产品架构示意图占位面板">
            ${ICON_DIAGRAM_PLACEHOLDER}
            <span class="sk-diagram-caption"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- 模块 2：深岩灰三方角色痛点与破局（保留真实 section-kicker，其余为深色骨架） -->
    <section class="band-pain sk-dark" aria-label="痛点与破局占位">
      <div class="container">
        <div class="section-head">
          <div class="section-kicker">行业协作难题与破局</div>
          <div class="sk-box sk-heading sk-h2" style="width: 62%;"></div>
          <div class="sk-stack-sm">
            <div class="sk-box sk-line" style="width: 86%;"></div>
            <div class="sk-box sk-line" style="width: 58%;"></div>
          </div>
        </div>
        <div class="pain-columns">
          ${[
            { q1: '92%', q2: '66%', c1: '100%', c2: '82%', f1: '96%', f2: '74%' },
            { q1: '88%', q2: '72%', c1: '100%', c2: '78%', f1: '94%', f2: '80%' },
            { q1: '94%', q2: '60%', c1: '100%', c2: '86%', f1: '98%', f2: '68%' }
          ].map(col => `
            <div class="pain-col">
              <div>
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:14px;">
                  <span class="sk-box sk-accent" style="width: 14px; height: 4px; border-radius: 2px;"></span>
                  <span class="sk-box sk-accent" style="width: 92px; height: 13px;"></span>
                </div>
                <div class="sk-stack-sm" style="margin-bottom: 16px;">
                  <div class="sk-box sk-heading" style="width: ${col.q1}; height: 20px;"></div>
                  <div class="sk-box sk-heading" style="width: ${col.q2}; height: 20px;"></div>
                </div>
                <div class="sk-stack-sm" style="margin-bottom: 24px;">
                  <div class="sk-box sk-line" style="width: ${col.c1};"></div>
                  <div class="sk-box sk-line" style="width: ${col.c2};"></div>
                </div>
              </div>
              <div class="pain-fix">
                <div class="sk-box sk-accent" style="width: 96px; height: 12px; margin-bottom: 10px;"></div>
                <div class="sk-stack-sm">
                  <div class="sk-box sk-line" style="width: ${col.f1};"></div>
                  <div class="sk-box sk-line" style="width: ${col.f2};"></div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 模块 3：多端角色服务入口与权限边界（保留真实 section-kicker，其余为骨架） -->
    <section class="section" id="portals" aria-label="服务入口占位">
      <div class="container">
        <div class="section-head">
          <div class="section-kicker">服务入口与权限边界</div>
          <div class="sk-box sk-heading sk-h2" style="width: 56%;"></div>
          <div class="sk-box sk-line" style="width: 74%;"></div>
        </div>
        <div class="portals-grid">
          ${[
            { titleW: '58%', actW: '76%', userW: '42%', scopeW: '82%' },
            { titleW: '64%', actW: '84%', userW: '46%', scopeW: '76%' },
            { titleW: '54%', actW: '78%', userW: '40%', scopeW: '86%' },
            { titleW: '62%', actW: '80%', userW: '48%', scopeW: '78%' }
          ].map(p => `
            <div class="portal-col">
              <span class="sk-box sk-icon-sq" style="margin-bottom: 16px;">${ICON_SQUARE_GHOST}</span>
              <span class="sk-box sk-heading sk-h4" style="width: ${p.titleW};"></span>
              <div style="width: 100%; display: flex; justify-content: center; padding-bottom: 18px; margin-bottom: 18px; border-bottom: 1px solid var(--border);">
                <span class="sk-box sk-line" style="width: ${p.actW};"></span>
              </div>
              <span class="sk-box sk-line-sm" style="width: ${p.userW}; margin-bottom: 8px;"></span>
              <span class="sk-box sk-heading sk-line" style="width: ${p.scopeW}; height: 14px;"></span>
              <div class="sk-portal-stem"></div>
            </div>
          `).join('')}
        </div>
        <div class="sk-portal-base-bar">
          <span class="sk-box sk-circle" style="width: 38px; height: 38px;">${ICON_SHIELD_GHOST}</span>
          <span class="sk-box sk-heading" style="width: 108px; height: 17px;"></span>
          <span class="sk-box sk-line" style="width: 44%; min-width: 220px;"></span>
        </div>
      </div>
    </section>

    <!-- 模块 4：核心业务场景（保留真实 section-kicker，点阵底纹 + 横向 6 Tab + 左图右文骨架） -->
    <section class="section section-scenarios editorial-mode" id="scenarios" aria-label="核心业务场景占位">
      <div class="container">
        <div class="section-head">
          <div class="section-kicker">核心应用与业务场景</div>
          <div class="sk-box sk-heading sk-h2" style="width: 60%;"></div>
          <div class="sk-box sk-line" style="width: 78%;"></div>
        </div>

        <div class="sc-editorial">
          <div class="sc-top-tabs" id="sk-scene-tabs" role="tablist" aria-label="场景切换占位"></div>
          <div id="sk-scene-stage"></div>
        </div>
      </div>
    </section>

    <!-- 模块 5：四方参与者价值辐射图（保留真实 section-kicker，其余为骨架） -->
    <section class="section" id="value" aria-label="参与者价值占位">
      <div class="container">
        <div class="section-head">
          <div class="section-kicker">参与者价值</div>
          <div class="sk-box sk-heading sk-h2" style="width: 54%;"></div>
          <div class="sk-box sk-line" style="width: 72%;"></div>
        </div>
        <div class="value-radial">
          <div class="value-side">
            ${[
              { roleW: '42%', titleW: '76%', l1: '96%', l2: '72%' },
              { roleW: '36%', titleW: '68%', l1: '100%', l2: '78%' }
            ].map(v => `
              <div class="value-item">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                  <span class="sk-box sk-dot sk-accent"></span>
                  <span class="sk-box sk-line-sm" style="width: ${v.roleW};"></span>
                </div>
                <div class="sk-box sk-heading sk-h4" style="width: ${v.titleW}; height: 20px; margin-bottom: 10px;"></div>
                <div class="sk-stack-sm">
                  <div class="sk-box sk-line" style="width: ${v.l1};"></div>
                  <div class="sk-box sk-line" style="width: ${v.l2};"></div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="value-center-hub">
            <span class="sk-radial-dot tl"></span><span class="sk-radial-dot tr"></span>
            <span class="sk-radial-dot bl"></span><span class="sk-radial-dot br"></span>
            <div class="sk-value-orb">
              <span class="sk-box sk-circle" style="width: 52px; height: 52px;">${ICON_SHIELD_GHOST}</span>
              <span class="sk-box sk-heading" style="width: 112px; height: 18px;"></span>
            </div>
          </div>

          <div class="value-side">
            ${[
              { roleW: '38%', titleW: '72%', l1: '98%', l2: '68%' },
              { roleW: '48%', titleW: '74%', l1: '94%', l2: '76%' }
            ].map(v => `
              <div class="value-item">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                  <span class="sk-box sk-dot sk-accent"></span>
                  <span class="sk-box sk-line-sm" style="width: ${v.roleW};"></span>
                </div>
                <div class="sk-box sk-heading sk-h4" style="width: ${v.titleW}; height: 20px; margin-bottom: 10px;"></div>
                <div class="sk-stack-sm">
                  <div class="sk-box sk-line" style="width: ${v.l1};"></div>
                  <div class="sk-box sk-line" style="width: ${v.l2};"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 模块 6：可信底座支撑 + 合规底线承诺（非行业属性，正常真实展示） -->
    <section class="section section-base">
      <div class="container">
        <div class="base-head-row">
          <div class="section-head">
            <div class="section-kicker">可信底座支撑</div>
            <h2 class="section-title">本产品重点调用的底座核心能力</h2>
            <p class="section-desc">直接复用可信数据空间底座的标准化组件，保障安全、授权与审计机制全行业一致。</p>
          </div>
          <a href="index.html#base" class="btn btn-slate-outline btn-sm">查看完整底座架构 →</a>
        </div>
        <div class="base-open-grid">
          ${GENERIC_BASE_LINKS.map(b => `
            <div class="base-open-cell">
              <div class="base-cell-num">${b.num}</div>
              <h4>${b.name}</h4>
              <p>${b.desc}</p>
            </div>
          `).join('')}
        </div>
        <div class="compliance-pledge">
          <strong>合规与授权底线承诺</strong>
          <span>坚持“原始数据不出域、数据可用不可见”原则，所有跨机构协作均须基于明确授权与最小必要范围开展，全程留痕可审计。</span>
        </div>
      </div>
    </section>

    <!-- 模块 7：关联行业推荐 + 清爽转化收尾（非行业属性，正常真实展示） -->
    <section class="section">
      <div class="container">
        <div class="base-head-row">
          <div class="section-head">
            <div class="section-kicker">更多行业应用</div>
            <h2 class="section-title">同底座体系下的相关行业产品</h2>
          </div>
          <a href="index.html#products" class="btn btn-slate-outline btn-sm">浏览全部八大行业 →</a>
        </div>
        <div class="related-grid">
          ${relatedItems.map(r => `
            <a href="${r.href}" class="related-card">
              <div>
                <div class="rel-top">
                  <span class="rel-emblem ${r.emblemClass}">${r.iconSvg}</span>
                  <span class="rel-domain">${r.domain}</span>
                </div>
                <h4>${r.name}</h4>
                <p>${r.desc}</p>
              </div>
              <span class="related-go">了解产品详情 →</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cta-strip">
          <div>
            <h2>共建可信数据空间行业生态，让跨机构协作更安全高效</h2>
            <p>欢迎主管部门、企事业单位与生态伙伴预约演示，获取完整架构方案与落地路径。</p>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <a href="index.html" class="btn btn-slate-outline">返回门户首页</a>
            <button type="button" class="btn btn-primary" onclick="openModal()">立即预约演示</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 统一页脚 -->
    <footer class="footer">
      <div class="container footer-inner">
        <div>© 2026 可信数据空间 版权所有</div>
        <div>安全合规 · 隐私保护 · 服务热线：400-800-8899（工作日 9:00-18:00）</div>
      </div>
    </footer>

    <!-- 预约演示弹窗（左右分栏宽幅版） -->
    <div class="modal-backdrop" id="demo-modal" aria-hidden="true">
      <div class="modal-card" role="dialog" aria-modal="true">
        <div class="modal-visual">
          <img src="images/demo-modal-visual.png" alt="可信数据空间方案咨询" />
          <div class="modal-visual-overlay">
            <div class="modal-visual-bar"></div>
            <h4>可信数据空间方案咨询</h4>
            <p>专属解决方案架构师一对一沟通，结合您的行业场景提供系统演示与落地规划。</p>
          </div>
        </div>
        <div class="modal-content">
          <div class="modal-head">
            <div>
              <h3>预约产品演示与方案咨询</h3>
              <p>填写您的联系方式，我们将在 1 个工作日内与您联系</p>
            </div>
            <button class="modal-close" type="button" onclick="closeModal()" aria-label="关闭">×</button>
          </div>
          <form id="demo-form" onsubmit="submitForm(event)">
            <div class="form-group">
              <label>意向咨询产品</label>
              <input class="form-control" id="modal-product" type="text" readonly style="background: var(--bg-subtle);" />
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label>您的姓名 <span class="req">*</span></label>
                <input class="form-control" type="text" required placeholder="请输入姓名" />
              </div>
              <div class="form-group">
                <label>联系电话 <span class="req">*</span></label>
                <input class="form-control" type="tel" required placeholder="请输入手机或座机号" />
              </div>
            </div>
            <div class="form-group">
              <label>所属单位 / 企业名称 <span class="req">*</span></label>
              <input class="form-control" type="text" required placeholder="请输入机构或公司名称" />
            </div>
            <div class="form-group">
              <label>电子邮箱 <span class="opt">（选填）</span></label>
              <input class="form-control" type="email" placeholder="用于接收方案资料或会议日程" />
            </div>
            <div class="form-group">
              <label>咨询意向 <span class="opt">（选填）</span></label>
              <textarea class="form-control" rows="3" placeholder="可简述您关注的业务场景、对接需求或期望演示的重点内容"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 4px;">提交预约申请</button>
          </form>
          <div class="submit-success" id="submit-success">
            <div style="width:52px; height:52px; margin:0 auto 16px; border-radius:50%; background:var(--brand-soft); color:var(--brand); display:grid; place-items:center; font-size:24px; font-weight:700;">✓</div>
            <h4 style="font-size:19px; margin-bottom:10px;">预约申请已提交</h4>
            <p style="font-size:14px; color:var(--text-secondary); margin-bottom:22px;">我们的行业解决方案顾问将在 1 个工作日内与您联系，安排专属产品演示。</p>
            <button type="button" class="btn btn-slate-outline btn-sm" onclick="closeModal()">返回浏览页面</button>
          </div>
        </div>
      </div>
    </div>
  `;

  /* 模块 4 场景横向 6 Tab 骨架切换交互 */
  let activeSceneIdx = 0;
  function renderSkeletonScenes() {
    const tabsEl = document.getElementById('sk-scene-tabs');
    tabsEl.innerHTML = SCENE_SKEL_VARIANTS.map((v, idx) => `
      <button type="button" class="sk-tab-btn ${idx === activeSceneIdx ? 'active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === activeSceneIdx}" aria-label="场景占位 ${idx + 1}">
        <span class="sk-box ${idx === activeSceneIdx ? 'sk-accent' : ''} sk-line-sm" style="width: ${v.tabMeta};"></span>
        <span class="sk-box ${idx === activeSceneIdx ? 'sk-heading' : ''} sk-line" style="width: ${v.tabTitle}; height: 15px;"></span>
      </button>
    `).join('');

    tabsEl.querySelectorAll('.sk-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSceneIdx = Number(btn.dataset.idx);
        renderSkeletonScenes();
      });
    });

    const cur = SCENE_SKEL_VARIANTS[activeSceneIdx];
    document.getElementById('sk-scene-stage').innerHTML = `
      <div class="sc-showcase">
        <div class="sc-art-stage">
          <div class="sk-box sk-watermark-block" aria-hidden="true"></div>
          <div class="sk-image" role="img" aria-label="场景配图占位">
            ${ICON_IMAGE_PLACEHOLDER}
            <span class="sk-image-caption"></span>
          </div>
        </div>
        <div class="sc-editorial-copy">
          <div class="sc-copy-main">
            <div class="sk-box sk-accent" style="width: 108px; height: 13px; margin-bottom: 14px;"></div>
            <div class="sk-box sk-heading" style="width: ${cur.titleW}; height: 28px; margin-bottom: 18px;"></div>
            <div class="sk-stack">
              ${cur.pLines.map(w => `<div class="sk-box sk-line" style="width: ${w};"></div>`).join('')}
            </div>
          </div>
          <div class="sc-value-list">
            ${cur.vals.map(([headW, descW]) => `
              <div class="sc-value-row">
                <div class="sk-value-row-head">
                  <span class="sk-box sk-dot sk-accent"></span>
                  <span class="sk-box sk-heading sk-line" style="width: ${headW}; height: 15px;"></span>
                </div>
                <div style="padding-left: 16px;">
                  <span class="sk-box sk-line-sm" style="width: ${descW}; height: 12px;"></span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }
  renderSkeletonScenes();

  /* 弹窗交互逻辑 */
  const modal = document.getElementById('demo-modal');
  const form = document.getElementById('demo-form');
  const successBox = document.getElementById('submit-success');

  window.openModal = function () {
    form.style.display = 'block';
    successBox.style.display = 'none';
    document.getElementById('modal-product').value = cfg.title;
    modal.classList.add('open');
  };
  window.closeModal = function () {
    modal.classList.remove('open');
    form.reset();
  };
  window.submitForm = function (e) {
    e.preventDefault();
    form.style.display = 'none';
    successBox.style.display = 'block';
  };
  modal.addEventListener('click', e => {
    if (e.target === modal) window.closeModal();
  });
}
