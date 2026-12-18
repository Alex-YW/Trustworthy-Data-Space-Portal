function initIndustryTemplate(cfg) {
  document.title = `${cfg.title} · 可信数据空间`;

  // 高亮导航菜单当前行业
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.classList.toggle('current', el.dataset.nav === cfg.key);
  });

  // 1. 首屏与概览流向图
  document.getElementById('slot-breadcrumb').textContent = cfg.title;
  document.getElementById('slot-domain').textContent = cfg.domainLabel;
  document.getElementById('slot-title').textContent = cfg.title;
  document.getElementById('slot-summary').textContent = cfg.summary;
  document.getElementById('slot-pillars').innerHTML = cfg.pillars.map(p => `<span>${p}</span>`).join('');

  const ov = cfg.overviewDiagram;
  document.getElementById('slot-left-title').textContent = ov.leftTitle;
  document.getElementById('slot-left-nodes').innerHTML = ov.leftNodes.map(n => `<div class="flow-pill">${n}</div>`).join('');
  document.getElementById('slot-orb-desc').innerHTML = ov.orbDesc.replace(/\n/g, '<br/>');
  document.getElementById('slot-right-title').textContent = ov.rightTitle;
  document.getElementById('slot-right-nodes').innerHTML = ov.rightNodes.map(n => `<div class="flow-pill">${n}</div>`).join('');
  document.getElementById('slot-footnote-title').textContent = ov.footnoteTitle;
  document.getElementById('slot-footnote-desc').textContent = ov.footnoteDesc;

  // 2. 三方痛点与破局
  document.getElementById('slot-pain-heading').textContent = cfg.painSection.heading;
  document.getElementById('slot-pain-desc').textContent = cfg.painSection.desc;
  document.getElementById('slot-pains').innerHTML = cfg.painSection.items.map(item => `
    <div class="pain-col">
      <div>
        <div class="pain-role">${item.role}</div>
        <h3 class="pain-question">${item.question}</h3>
        <p class="pain-cause">${item.cause}</p>
      </div>
      <div class="pain-fix">
        <strong>可信数据空间解法</strong>
        ${item.fix}
      </div>
    </div>
  `).join('');

  // 3. 多端服务入口
  const ps = cfg.portalsSection;
  document.getElementById('slot-portals-heading').textContent = ps.heading;
  document.getElementById('slot-portals-desc').textContent = ps.desc;
  const portalsGrid = document.getElementById('slot-portals-grid');
  if (ps.items.length === 3) portalsGrid.classList.add('cols-3');
  portalsGrid.innerHTML = ps.items.map(p => `
    <div class="portal-col">
      <span class="portal-icon">${p.icon}</span>
      <h3>${p.name}</h3>
      <div class="portal-action">${p.action}</div>
      <div class="portal-user">${p.user}</div>
      <div class="portal-scope">${p.scope}</div>
      <div class="portal-stem"></div>
    </div>
  `).join('');
  document.getElementById('slot-portals-base-desc').textContent = ps.baseDesc;

  // 4. 四方参与者价值辐射图
  const vs = cfg.valueSection;
  document.getElementById('slot-value-heading').textContent = vs.heading;
  document.getElementById('slot-value-desc').textContent = vs.desc;
  const renderValueList = list => list.map(v => `
    <div class="value-item">
      <div class="value-item-role">${v.role}</div>
      <h4>${v.title}</h4>
      <p>${v.desc}</p>
    </div>
  `).join('');
  document.getElementById('slot-value-left').innerHTML = renderValueList(vs.left);
  document.getElementById('slot-value-right').innerHTML = renderValueList(vs.right);

  // 5. 底座支撑 + 合规承诺
  document.getElementById('slot-base-links').innerHTML = cfg.baseLinks.map(b => `
    <div class="base-open-cell">
      <div class="base-cell-num">${b.num}</div>
      <h4>${b.name}</h4>
      <p>${b.desc}</p>
    </div>
  `).join('');
  document.getElementById('slot-pledge-title').textContent = cfg.compliancePledge.title;
  document.getElementById('slot-pledge-desc').textContent = cfg.compliancePledge.desc;

  // 6. 相关行业推荐与底部转化
  document.getElementById('slot-related').innerHTML = cfg.relatedProducts.map(r => `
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
  `).join('');

  document.getElementById('slot-cta-title').textContent = cfg.ctaTitle;
  document.getElementById('slot-cta-desc').textContent = cfg.ctaDesc;

  // 预约弹窗逻辑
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
