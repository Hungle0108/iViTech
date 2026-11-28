/* iViTech — tương tác nhỏ cho trang Tin tức / Tuyển dụng (Decap CMS) */
(function () {
  'use strict';

  // 1) Lọc tin theo danh mục: chip trên trang và link từ menu (/tin-tuc/?danh-muc=Sự kiện)
  var grid = document.querySelector('[data-nd-news]');
  if (grid) {
    var cards = grid.querySelectorAll('.nd-card');
    var empty = document.querySelector('[data-nd-news-empty]');
    var title = document.querySelector('[data-nd-title]');
    var defTitle = title ? title.textContent : '';
    var emptyMsg = empty ? empty.querySelector('p').textContent : '';
    var applyFilter = function (dm) {
      var shown = 0;
      cards.forEach(function (c) { var ok = !dm || c.getAttribute('data-danh-muc') === dm; c.hidden = !ok; if (ok) shown++; });
      document.querySelectorAll('[data-nd-filter] .nd-chip[data-value]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-value') === (dm || '')); });
      if (title) title.textContent = dm || defTitle;
      if (empty) {
        empty.hidden = shown > 0;
        empty.querySelector('p').textContent = dm ? 'Chưa có bài nào trong mục “' + dm + '”.' : emptyMsg;
      }
    };
    document.querySelectorAll('[data-nd-filter]').forEach(function (bar) {
      bar.addEventListener('click', function (e) {
        var chip = e.target.closest('.nd-chip[data-value]');
        if (!chip) return;
        e.preventDefault();
        var dm = chip.getAttribute('data-value');
        applyFilter(dm);
        history.replaceState(null, '', dm ? '?danh-muc=' + encodeURIComponent(dm) : location.pathname);
      });
    });
    var initial = new URLSearchParams(location.search).get('danh-muc');
    if (initial) applyFilter(initial);
  }

  // 2) Tự đánh dấu tin tuyển dụng đã hết hạn (site tĩnh không tự build lại mỗi ngày)
  var today = new Date();
  var todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  function isClosed(el) {
    var han = el.getAttribute('data-han-nop');
    return el.getAttribute('data-trang-thai') === 'Đã đóng' || (han && han < todayStr);
  }
  document.querySelectorAll('[data-han-nop]').forEach(function (el) {
    if (!isClosed(el)) return;
    el.classList.add('is-closed');
    var status = el.classList.contains('nd-job-status') ? el : el.querySelector('.nd-job-status');
    if (status) { status.textContent = 'Đã hết hạn'; status.classList.add('is-closed'); }
  });

  // Danh sách tuyển dụng: đưa tin còn hạn lên trước; trang chủ chỉ giữ tin còn hạn
  document.querySelectorAll('[data-nd-jobs]').forEach(function (list) {
    var jobs = Array.prototype.slice.call(list.querySelectorAll('.nd-job'));
    var open = jobs.filter(function (j) { return !j.classList.contains('is-closed'); });
    if (list.hasAttribute('data-nd-jobs-home')) {
      jobs.forEach(function (j) { if (j.classList.contains('is-closed')) j.remove(); });
      open.slice(3).forEach(function (j) { j.remove(); });
      if (!open.length) {
        var col = list.closest('.nd-home-jobs');
        var grid = list.closest('.nd-home-grid');
        if (col) col.remove();
        if (grid) grid.classList.remove('has-jobs');
        if (grid && !grid.children.length) { var s = grid.closest('section'); if (s) s.remove(); }
      }
    } else {
      jobs.filter(function (j) { return j.classList.contains('is-closed'); }).forEach(function (j) { list.appendChild(j); });
      var empty = document.querySelector('[data-nd-jobs-empty]');
      if (empty && !open.length) empty.hidden = false;
    }
  });
})();
