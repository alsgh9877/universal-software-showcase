(function () {
  const PROGRAMS = window.UNIVERSAL_PROGRAMS || [];
  const grid = document.getElementById('program-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const themeBtn = document.getElementById('theme-toggle');
  const orgInput = document.getElementById('gh-org-input');

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function repoUrl(prog) {
    const owner = (orgInput && orgInput.value.trim()) || '<GITHUB_OWNER>';
    return `https://github.com/${owner}/${prog.slug}`;
  }

  function releaseUrl(prog) {
    const owner = (orgInput && orgInput.value.trim()) || '<GITHUB_OWNER>';
    if (prog.status === 'pending') {
      return '공개 보류 — 권리 확인 후 연결';
    }
    // Private 저장소는 공개 저장소·Release 링크를 절대 만들지 않는다.
    if (prog.status === 'private') {
      return '비공개 저장소 — 공개 링크 없음';
    }
    return `https://github.com/${owner}/${prog.slug}/releases/download/v${prog.version}/${prog.zipName}`;
  }

  function pillClass(status) {
    if (status === 'ready') return 'pill-ready';
    if (status === 'private') return 'pill-private';
    return 'pill-pending';
  }

  function byFilter(filter) {
    if (filter === 'all') return PROGRAMS;
    if (filter === 'pending') return PROGRAMS.filter((p) => p.status === 'pending');
    if (filter === 'private') return PROGRAMS.filter((p) => p.status === 'private');
    return PROGRAMS.filter((p) => p.category === filter);
  }

  function render(filter) {
    const items = byFilter(filter);
    grid.innerHTML = items.map((p) => `
      <article class="card">
        <div class="card-top">
          <div>
            <h3>${esc(p.name)}</h3>
            <div class="sub">${esc(p.krName)} · v${esc(p.version)}</div>
          </div>
          <span class="pill ${pillClass(p.status)}">${esc(p.statusLabel)}</span>
        </div>
        <div class="meta-row">
          <span class="tag">${esc(p.deployType)}</span>
          <span class="tag">${esc(p.license)}</span>
          <span class="tag">${esc(p.tests)}</span>
        </div>
        <p style="margin:0; font-size:13.5px; color:var(--muted);">${esc(p.summary)}</p>
        ${p.status === 'ready'
          ? `<div class="meta-row"><a class="tag" href="${esc(repoUrl(p))}" target="_blank" rel="noopener">GitHub 저장소</a><a class="tag" href="${esc(releaseUrl(p))}" rel="noopener">v${esc(p.version)} 다운로드</a></div>`
          : p.status === 'private'
            ? `<div class="meta-row"><span class="tag tag-private">비공개 저장소 · 공개 링크 없음</span></div>`
            : `<div class="meta-row"><span class="tag">공개 보류</span></div>`}
        <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="unverified-note"><strong>미검증 / 주의:</strong> ${esc(p.unverified)}</div>
        <details class="spec-details">
          <summary>합성 예제 미리보기 (${esc(p.sampleTitle)})</summary>
          <pre class="code-block" style="margin-top:8px;">${esc(p.sampleCode)}</pre>
        </details>
        ${p.status === 'private'
          ? `<details class="spec-details">
          <summary>설치 방법 (Private 저장소 · 공개 링크 없음)</summary>
          <div style="margin-top:8px;">
            <div><strong>macOS / Linux:</strong> <code>${esc(p.installUnix)}</code></div>
            <div style="margin-top:4px;"><strong>Windows:</strong> <code>${esc(p.installWin)}</code></div>
          </div>
        </details>`
          : `<details class="spec-details">
          <summary>설치 방법 &amp; GitHub Release 연결 규격</summary>
          <div style="margin-top:8px;">
            <div><strong>macOS / Linux:</strong> <code>${esc(p.installUnix)}</code></div>
            <div style="margin-top:4px;"><strong>Windows:</strong> <code>${esc(p.installWin)}</code></div>
            <div style="margin-top:8px;"><strong>Release 자산 URL:</strong></div>
            <div class="sha-box">${esc(releaseUrl(p))}</div>
            <div><strong>패키지 파일 / 용량:</strong> ${esc(p.zipName)} (${esc(p.size)})</div>
            <div><strong>SHA-256:</strong></div>
            <div class="sha-box">${esc(p.sha256)}</div>
          </div>
        </details>`}
      </article>
    `).join('');
  }

  // 필터 버튼 개수와 공개 KPI를 데이터에서 계산한다(정적 숫자는 판본이 바뀌면 틀려진다).
  filterBtns.forEach((btn) => {
    const f = btn.dataset.filter;
    const n = byFilter(f).length;
    btn.textContent = btn.textContent.replace(/\s*\(\d+\)$/, '') + ` (${n})`;
  });
  const kpi = document.getElementById('kpi-public');
  if (kpi) kpi.textContent = `${PROGRAMS.filter((p) => p.status === 'ready').length} / ${PROGRAMS.length}`;

  let currentFilter = 'all';
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render(currentFilter);
    });
  });

  if (orgInput) {
    orgInput.addEventListener('input', () => render(currentFilter));
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      themeBtn.textContent = next === 'dark' ? '라이트 모드' : '다크 모드';
    });
  }

  render('all');
})();
