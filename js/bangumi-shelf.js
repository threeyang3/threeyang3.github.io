'use strict';

(() => {
  function enhanceShelf(shelf) {
    const controls = shelf?.querySelector('.bangumi-controls');
    if (!controls) return;

    const normalize = value => value.normalize('NFKC').toLowerCase().trim();
    const cards = [...shelf.querySelectorAll('[data-bangumi-status]')].map(node => ({
      node,
      type: node.dataset.bangumiType,
      status: node.dataset.bangumiStatus,
      titles: [...node.querySelectorAll('.bangumi-card-title, .bangumi-original')].map(title => normalize(title.textContent)),
    }));
    const search = controls.querySelector('input');
    const typeButtons = [...controls.querySelectorAll('[data-bangumi-type-filter]')];
    const statusGroups = [...controls.querySelectorAll('[data-bangumi-status-group]')];
    const resultGroups = [...shelf.querySelectorAll('[data-bangumi-group]')];
    const noResults = shelf.querySelector('[data-bangumi-no-results]');
    const announcement = controls.querySelector('[role="status"]');
    const list = shelf.querySelector('#bangumi-list');
    const pagination = shelf.querySelector('.bangumi-pagination');
    const previous = pagination.querySelector('[data-bangumi-prev]');
    const next = pagination.querySelector('[data-bangumi-next]');
    const pageLabel = pagination.querySelector('[data-bangumi-page]');
    const pageSize = 24;
    let type = 'anime';
    let status = 'all';
    let page = 1;

    function updateFilters() {
      for (const button of typeButtons) {
        button.setAttribute('aria-pressed', button.dataset.bangumiTypeFilter === type);
      }
      for (const group of statusGroups) {
        group.hidden = group.dataset.bangumiStatusGroup !== type;
        if (group.hidden) continue;
        for (const button of group.querySelectorAll('[data-bangumi-filter]')) {
          button.setAttribute('aria-pressed', button.dataset.bangumiFilter === status);
        }
      }
    }

    function emptyMessage(query) {
      if (query) return '没有找到匹配的作品。试试其他作品名或收藏状态。';
      if (resultGroups.some(group => group.dataset.bangumiGroup === type)) return '这个状态下暂时没有收藏。';
      return '这里暂时没有公开的收藏。';
    }

    function updateResults(announce = true) {
      const query = normalize(search.value);
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      let matches = 0;
      for (const card of cards) {
        const matched = card.type === type && (status === 'all' || card.status === status)
          && card.titles.some(title => title.includes(query));
        card.node.hidden = !matched || matches < start || matches >= end;
        if (matched) matches++;
      }
      for (const group of resultGroups) group.hidden = !matches || group.dataset.bangumiGroup !== type;
      const pages = Math.ceil(matches / pageSize);
      noResults.hidden = matches > 0;
      if (!matches) noResults.textContent = emptyMessage(query);
      pagination.hidden = pages < 2;
      previous.disabled = page <= 1;
      next.disabled = page >= pages;
      pageLabel.textContent = `第 ${page} 页 / 共 ${pages} 页`;
      if (announce) {
        announcement.textContent = pages > 1
          ? `显示第 ${start + 1} 至 ${Math.min(end, matches)} 条，共 ${matches} 条收藏`
          : `显示 ${matches} 条收藏`;
      }
    }

    function resetPage() {
      page = 1;
      updateResults();
    }

    function changePage(step, button) {
      if (button.disabled) return;
      page += step;
      updateResults();
      list.focus({ preventScroll: true });
      list.scrollIntoView({ block: 'start' });
    }

    controls.addEventListener('click', event => {
      const typeButton = event.target.closest('[data-bangumi-type-filter]');
      if (typeButton) {
        if (typeButton.dataset.bangumiTypeFilter === type) return;
        type = typeButton.dataset.bangumiTypeFilter;
        status = 'all';
      } else {
        const statusButton = event.target.closest('[data-bangumi-filter]');
        if (!statusButton) return;
        status = statusButton.dataset.bangumiFilter;
      }
      updateFilters();
      resetPage();
    });
    search.addEventListener('input', resetPage);
    previous.addEventListener('click', () => changePage(-1, previous));
    next.addEventListener('click', () => changePage(1, next));

    for (const image of shelf.querySelectorAll('.bangumi-poster img')) {
      const hideImage = () => { image.hidden = true; };
      image.addEventListener('error', hideImage, { once: true });
      if (image.complete && !image.naturalWidth) hideImage();
    }

    updateResults(false);
    controls.hidden = false;
  }

  function loadRemoteShelf(shelf) {
    const state = shelf.querySelector('[data-bangumi-feed-state]');
    const message = state.querySelector('[data-bangumi-feed-message]');
    const retry = state.querySelector('[data-bangumi-feed-retry]');
    const content = shelf.querySelector('[data-bangumi-feed-content]');

    async function load() {
      if (retry.disabled) return;
      const restoreFocus = document.activeElement === retry;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      retry.disabled = true;
      message.textContent = '正在加载收藏清单…';
      content.setAttribute('aria-busy', 'true');

      let markup;
      try {
        const { validateFeedUrl, renderShelfBody } = globalThis.BangumiShelfData;
        const url = validateFeedUrl(shelf.dataset.bangumiFeed);
        const response = await fetch(url, {
          credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer',
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Bangumi feed request failed');
        markup = renderShelfBody(await response.json());
      } catch {
        message.textContent = '暂时无法加载收藏清单。';
      } finally {
        clearTimeout(timeout);
        retry.disabled = false;
      }

      if (markup === undefined) {
        content.setAttribute('aria-busy', 'false');
        retry.hidden = false;
        if (restoreFocus) retry.focus();
        return;
      }

      content.innerHTML = markup;
      enhanceShelf(shelf);
      content.setAttribute('aria-busy', 'false');
      retry.hidden = true;
      state.classList.add('bangumi-sr-only');
      message.textContent = '收藏清单已加载。';
      if (restoreFocus) {
        const title = shelf.querySelector('#bangumi-title');
        title.tabIndex = -1;
        title.focus();
      }
    }

    state.hidden = false;
    retry.addEventListener('click', load);
    load();
  }

  const shelf = document.getElementById('bangumi-shelf');
  if (!shelf) return;
  if (shelf.dataset.bangumiFeed) loadRemoteShelf(shelf);
  else enhanceShelf(shelf);
})();
