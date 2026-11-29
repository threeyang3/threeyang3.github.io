'use strict';

(() => {
  const STATUSES = Object.freeze(['want', 'watched', 'watching', 'paused', 'dropped']);
  const SUBJECT_TYPES = Object.freeze({ 1: 'book', 2: 'anime', 3: 'music', 4: 'game', 6: 'real' });
  const MEDIA_TYPE_VALUES = Object.values(SUBJECT_TYPES);
  const COVER_URL = /^https:\/\/lain\.bgm\.tv\/(?:r\/[0-9]{1,4}\/)?pic\/cover\/[a-z]\/[-a-z0-9_./]+\.(?:jpe?g|png|webp|gif)$/i;
  const SNAPSHOT_KEYS = ['version', 'updatedAt', 'items'];
  const ANIME_ITEM_KEYS = ['id', 'title', 'originalTitle', 'status', 'cover', 'year', 'episodes', 'watchedEpisodes'];
  const ITEM_KEYS = [...ANIME_ITEM_KEYS, 'mediaType'];

  function hasExactKeys(value, keys) {
    return value && typeof value === 'object' && !Array.isArray(value)
      && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
  }

  function isSubjectId(value) {
    return Number.isSafeInteger(value) && value > 0;
  }

  function isCoverUrl(value) {
    return typeof value === 'string' && value === value.trim() && COVER_URL.test(value)
      && !value.split('/').some(segment => segment === '.' || segment === '..');
  }

  function validateSnapshot(snapshot) {
    if (!hasExactKeys(snapshot, SNAPSHOT_KEYS) || ![1, 2].includes(snapshot.version) || !Array.isArray(snapshot.items)) {
      throw new Error('Bangumi 公开快照格式无效');
    }
    const { updatedAt, items } = snapshot;
    const hasDate = typeof updatedAt === 'string' && Number.isFinite(Date.parse(updatedAt))
      && new Date(updatedAt).toISOString() === updatedAt;
    if (!hasDate && !(updatedAt === null && items.length === 0)) {
      throw new Error('Bangumi 公开快照缺少有效的更新时间');
    }

    const animeOnly = snapshot.version === 1;
    const ids = new Set();
    for (const item of items) {
      if (!hasExactKeys(item, animeOnly ? ANIME_ITEM_KEYS : ITEM_KEYS) || !isSubjectId(item.id) || ids.has(item.id)
        || (!animeOnly && !MEDIA_TYPE_VALUES.includes(item.mediaType))
        || typeof item.title !== 'string' || !item.title.trim() || typeof item.originalTitle !== 'string'
        || !STATUSES.includes(item.status) || !(item.cover === '' || isCoverUrl(item.cover))
        || !(item.year === null || (isSubjectId(item.year) && item.year <= 9999))
        || !(item.episodes === null || isSubjectId(item.episodes))
        || !Number.isSafeInteger(item.watchedEpisodes) || item.watchedEpisodes < 0) {
        throw new Error('Bangumi 公开快照包含无效或重复的条目');
      }
      ids.add(item.id);
    }
    if (!animeOnly) return snapshot;
    return { version: 2, updatedAt, items: items.map(item => ({ ...item, mediaType: 'anime' })) };
  }

  const FEED_URL = /^https:\/\/gist\.githubusercontent\.com\/threeyang3\/[0-9a-fA-F]{32}\/raw\/bangumi-snapshot\.json$/;
  const LOCAL_FEED_URL = '/bangumis/snapshot.json';
  const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => HTML_ESCAPES[character]);
  }

  function validateFeedUrl(value) {
    if (value === LOCAL_FEED_URL || (typeof value === 'string' && value === value.trim() && FEED_URL.test(value))) return value;
    throw new Error('bangumi.feed_url 必须是站主的 Bangumi Gist 原始文件地址或 /bangumis/snapshot.json');
  }

  const VIEWING_STATUSES = { watching: '在看', watched: '看过', want: '想看' };
  const OTHER_STATUSES = { paused: '搁置', dropped: '抛弃' };
  const MEDIA_TYPES = [
    { type: 'anime', label: '动画', icon: 'film', statuses: VIEWING_STATUSES },
    { type: 'book', label: '书籍', icon: 'book', statuses: { watching: '在读', watched: '读过', want: '想读' } },
    { type: 'music', label: '音乐', icon: 'music', statuses: { watching: '在听', watched: '听过', want: '想听' } },
    { type: 'game', label: '游戏', icon: 'gamepad', statuses: { watching: '在玩', watched: '玩过', want: '想玩' } },
    { type: 'real', label: '三次元', icon: 'tv', statuses: VIEWING_STATUSES },
  ];
  const DESCRIPTION = '我在 Bangumi 收藏的作品与进度。';
  const dateFormat = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  });

  function episodeLabel({ mediaType, status, episodes, watchedEpisodes }) {
    if (mediaType !== 'anime' && mediaType !== 'real') return '';
    const unit = mediaType === 'anime' ? '话' : '集';
    if (watchedEpisodes && status !== 'watched') {
      return episodes ? `已看 ${watchedEpisodes} / ${episodes} ${unit}` : `已看 ${watchedEpisodes} ${unit}`;
    }
    return episodes ? `全 ${episodes} ${unit}` : '';
  }

  function renderCard(item, { icon, statuses }) {
    const { id, title, originalTitle, mediaType, status, cover, year } = item;
    const image = cover ? `<img src="${escapeHTML(cover)}" alt="" width="200" height="280" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : '';
    const original = originalTitle && originalTitle !== title ? `<p class="bangumi-original">${escapeHTML(originalTitle)}</p>` : '';
    const details = [statuses[status], year, episodeLabel(item)].filter(Boolean);

    return `<li class="bangumi-item" data-bangumi-type="${mediaType}" data-bangumi-status="${status}">
      <a class="bangumi-card" href="https://bgm.tv/subject/${id}" rel="noreferrer">
        <span class="bangumi-poster" aria-hidden="true"><i class="fas fa-${icon}"></i>${image}</span>
        <h3 class="bangumi-card-title">${escapeHTML(title)}</h3>
      </a>
      ${original}
      <p class="bangumi-meta">${details.map(label => `<span>${label}</span>`).join('')}</p>
    </li>`;
  }

  function renderStatusGroup({ type, label, statuses, items }) {
    const counts = new Map();
    for (const { status } of items) counts.set(status, (counts.get(status) || 0) + 1);
    const statusFilters = Object.entries(statuses)
      .map(([status, label]) => renderFilter(status, label, counts.get(status) || 0));

    return `<div class="bangumi-filters" data-bangumi-status-group="${type}" role="group" aria-label="${label}收藏状态"${type === 'anime' ? '' : ' hidden'}>
      ${[renderFilter('all', '全部', items.length), ...statusFilters].join('')}
    </div>`;
  }

  function renderControls(groups) {
    const types = groups.map(({ type, label, items }) =>
      `<button type="button" data-bangumi-type-filter="${type}" aria-pressed="${type === 'anime'}" aria-controls="bangumi-list">${label} <span>${items.length}</span></button>`);

    return `<div class="bangumi-controls" hidden>
      <div class="bangumi-type-filters" role="group" aria-label="作品类型">${types.join('')}</div>
      <div class="bangumi-toolbar">
        ${groups.map(renderStatusGroup).join('')}
        <label class="bangumi-search"><span class="bangumi-sr-only">搜索作品名</span>
          <i class="fas fa-search" aria-hidden="true"></i>
          <input type="search" placeholder="搜索作品名" autocomplete="off" aria-controls="bangumi-list">
        </label>
      </div>
      <p class="bangumi-sr-only" role="status"></p>
    </div>`;
  }

  function renderFilter(status, label, count) {
    return `<button type="button" data-bangumi-filter="${status}" aria-pressed="${status === 'all'}" aria-controls="bangumi-list">${label} <span>${count}</span></button>`;
  }

  function renderGroup(group) {
    const { type, label, items } = group;
    return `<section class="bangumi-group" data-bangumi-group="${type}" aria-labelledby="bangumi-group-${type}">
      <h2 class="bangumi-group-title" id="bangumi-group-${type}">${label}</h2>
      <ul class="bangumi-grid" role="list">${items.map(item => renderCard(item, group)).join('\n')}</ul>
    </section>`;
  }

  function renderHeader(updatedAt) {
    const date = updatedAt ? `<p class="bangumi-date">更新于 <time datetime="${updatedAt}">${dateFormat.format(new Date(updatedAt))}</time></p>` : '';
    return `<header class="bangumi-heading">
      <h1 id="bangumi-title">番组清单</h1>
      <p class="bangumi-intro">${DESCRIPTION}</p>
      ${date}
    </header>`;
  }

  function renderShelfBody(snapshot) {
    const { items, updatedAt } = validateSnapshot(snapshot);
    const groups = MEDIA_TYPES.map(media => ({
      ...media,
      statuses: { ...media.statuses, ...OTHER_STATUSES },
      items: items.filter(item => item.mediaType === media.type),
    }));

    return `${renderHeader(updatedAt)}
      ${renderControls(groups)}
      <div id="bangumi-list" role="region" aria-label="收藏条目" tabindex="-1">
        ${groups.filter(group => group.items.length).map(renderGroup).join('\n')}
      </div>
      <p class="bangumi-empty" data-bangumi-no-results${items.length ? ' hidden' : ''}>暂时没有公开的收藏。</p>
      <nav class="bangumi-pagination" aria-label="番组清单分页" hidden>
        <button type="button" data-bangumi-prev aria-controls="bangumi-list">上一页</button>
        <span data-bangumi-page></span>
        <button type="button" data-bangumi-next aria-controls="bangumi-list">下一页</button>
      </nav>`;
  }

  function renderShelf(snapshot) {
    return `<section id="bangumi-shelf" aria-labelledby="bangumi-title">${renderShelfBody(snapshot)}</section>`;
  }

  function renderFeedShell(feedUrl) {
    const url = escapeHTML(validateFeedUrl(feedUrl));
    return `<section id="bangumi-shelf" data-bangumi-feed="${url}" aria-labelledby="bangumi-title">
      <div data-bangumi-feed-content aria-busy="true">${renderHeader(null)}</div>
      <div class="bangumi-feed-state" data-bangumi-feed-state hidden>
        <p data-bangumi-feed-message role="status">正在加载收藏清单…</p>
        <button type="button" data-bangumi-feed-retry hidden>重试</button>
      </div>
      <noscript><p class="bangumi-feed-notice">请启用 JavaScript 后查看收藏清单。</p></noscript>
    </section>`;
  }

  const api = {
    STATUSES, SUBJECT_TYPES, hasExactKeys, isCoverUrl, isSubjectId, validateSnapshot,
    DESCRIPTION, LOCAL_FEED_URL, validateFeedUrl, renderShelf, renderFeedShell, renderShelfBody,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else globalThis.BangumiShelfData = api;
})();
