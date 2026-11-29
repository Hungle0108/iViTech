/* iViTech — Trình soạn thảo văn bản đầy đủ cho Decap CMS (widget "vanban")
 * Dùng Jodit (MIT). Nội dung lưu dạng HTML trong phần thân file bài viết.
 * Nút "Chèn ảnh" mở thư viện tệp của Decap để ảnh được tải vào assets/uploads. */
(function () {
  'use strict';
  if (!window.CMS || !window.Jodit) return;

  // Chuyển nội dung Markdown cũ / mẫu mặc định sang HTML đơn giản để mở được trong trình soạn thảo
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function inline(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1">')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  }
  function mdToHtml(md) {
    var out = [], list = null;
    function closeList() { if (list) { out.push('</' + list + '>'); list = null; } }
    md.split(/\r?\n/).forEach(function (line) {
      var m;
      if ((m = line.match(/^(#{1,6})\s+(.*)$/))) { closeList(); out.push('<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'); }
      else if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || /^\s*[-*]\s*$/.test(line)) { if (list !== 'ul') { closeList(); out.push('<ul>'); list = 'ul'; } out.push('<li>' + inline(m ? m[1] : '') + '</li>'); }
      else if ((m = line.match(/^\s*\d+\.\s+(.*)$/))) { if (list !== 'ol') { closeList(); out.push('<ol>'); list = 'ol'; } out.push('<li>' + inline(m[1]) + '</li>'); }
      else if ((m = line.match(/^>\s?(.*)$/))) { closeList(); out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); }
      else if (line.trim() === '') { closeList(); }
      else { closeList(); out.push('<p>' + inline(line) + '</p>'); }
    });
    closeList();
    return out.join('\n');
  }
  function toHtml(v) {
    v = (v || '').trim();
    if (!v) return '';
    return v.charAt(0) === '<' ? v : mdToHtml(v);
  }
  // Jekyll xử lý Liquid trong nội dung: vô hiệu hoá {{ và {% nếu người viết gõ nhầm
  function clean(html) {
    if (html === '<p><br></p>') return '';
    // Ảnh vừa tải lên đang hiển thị bằng địa chỉ tạm (blob:): khi lưu thì trả về đường dẫn thật trong data-anh
    html = html.replace(/<img\b[^>]*\bdata-anh="([^"]+)"[^>]*>/g, function (tag, real) {
      return tag.replace(/\ssrc="[^"]*"/, ' src="' + real + '"').replace(/\sdata-anh="[^"]*"/, '');
    });
    return html.replace(/\{\{/g, '&#123;&#123;').replace(/\{%/g, '&#123;%');
  }

  var VI = {
    'Bold': 'In đậm', 'Italic': 'In nghiêng', 'Underline': 'Gạch chân', 'Strike through': 'Gạch ngang',
    'subscript': 'Chỉ số dưới', 'superscript': 'Chỉ số trên', 'Clear Formatting': 'Xóa định dạng',
    'Insert Unordered List': 'Danh sách chấm', 'Insert Ordered List': 'Danh sách số',
    'Fill color or set the text color': 'Màu chữ / màu nền', 'Font size': 'Cỡ chữ', 'Insert format block': 'Kiểu đoạn',
    'Align': 'Căn lề', 'Align Left': 'Căn trái', 'Align Center': 'Căn giữa', 'Align Right': 'Căn phải', 'Align Justify': 'Căn đều',
    'Insert link': 'Chèn liên kết', 'Unlink': 'Bỏ liên kết', 'Increase Indent': 'Thụt vào', 'Decrease Indent': 'Thụt ra',
    'Insert Horizontal Line': 'Đường kẻ ngang', 'Insert youtube/vimeo video': 'Chèn video YouTube', 'Insert table': 'Chèn bảng',
    'Insert Special Character': 'Ký tự đặc biệt', 'Open in fullsize': 'Toàn màn hình', 'Change mode': 'Xem mã HTML',
    'Undo': 'Hoàn tác', 'Redo': 'Làm lại', 'Insert': 'Chèn', 'Cancel': 'Hủy', 'Update': 'Cập nhật', 'Link': 'Liên kết', 'Code': 'Mã nhúng',
    'Normal': 'Đoạn thường', 'Heading 1': 'Tiêu đề 1', 'Heading 2': 'Tiêu đề 2', 'Heading 3': 'Tiêu đề 3', 'Heading 4': 'Tiêu đề 4',
    'Quote': 'Trích dẫn', 'Text': 'Chữ', 'Background': 'Nền', 'Open in new tab': 'Mở trong tab mới', 'No follow': 'Không theo dõi (nofollow)',
    'Type something': 'Soạn nội dung tại đây…', 'Font family': 'Phông chữ', 'Line height': 'Giãn dòng', 'Paint format': 'Sao chép định dạng', 'Find': 'Tìm kiếm', 'Replace': 'Thay thế', 'Default': 'Mặc định', 'Xem trước': 'Xem trước', 'Chars: %d': 'Ký tự: %d', 'Words: %d': 'Từ: %d', 'Insert Image': 'Chèn ảnh',
    'Delete': 'Xóa', 'Edit': 'Sửa', 'Insert column before': 'Thêm cột bên trái', 'Insert column after': 'Thêm cột bên phải',
    'Insert row above': 'Thêm hàng phía trên', 'Insert row below': 'Thêm hàng phía dưới', 'Delete table': 'Xóa bảng',
    'Delete row': 'Xóa hàng', 'Delete column': 'Xóa cột', 'Empty cell': 'Xóa nội dung ô', 'Merge': 'Gộp ô', 'Split': 'Tách ô'
  };

  // Ghi nhớ các file ảnh người dùng vừa tải lên (trong thư viện tệp của Decap) để hiện tạm trong lúc soạn
  var uploaded = {};   // tên file (chữ thường) -> blob URL
  var lastBlob = null;
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.type !== 'file' || !t.files) return;
    [].forEach.call(t.files, function (f) {
      if (!/^image\//.test(f.type)) return;
      lastBlob = { url: URL.createObjectURL(f), at: Date.now() };
      uploaded[f.name.toLowerCase()] = lastBlob.url;
    });
  }, true);
  function blobFor(path) {
    var base = decodeURIComponent(String(path).split('/').pop()).toLowerCase();
    if (uploaded[base]) return uploaded[base];
    // Decap có thể đổi tên file (bỏ dấu, khoảng trắng): nếu vừa tải lên trong 2 phút qua thì dùng file gần nhất
    var plain = function (x) { return x.normalize('NFD').replace(/[^a-z0-9.]/g, ''); };
    for (var k in uploaded) { if (plain(k) === plain(base)) return uploaded[k]; }
    return null;
  }

  // Đổi các ảnh vừa tải lên (chưa có trên website) sang địa chỉ tạm để hiện được trong lúc soạn.
  // Gọi mỗi khi nạp nội dung vào trình soạn thảo, vì Decap có thể dựng lại ô sau khi chọn ảnh.
  function showTemp(ed) {
    if (!ed || !ed.editor) return;
    [].forEach.call(ed.editor.querySelectorAll('img:not([data-anh])'), function (img) {
      var src = img.getAttribute('src') || '';
      if (src.indexOf('blob:') === 0) return;
      var tmp = blobFor(src);
      if (tmp) { img.setAttribute('data-anh', src); img.setAttribute('src', tmp); }
    });
  }

  // Nút "Xem trước" đặt trên thanh trên cùng của Decap, cạnh nút Công bố.
  // Decap không có chỗ cắm nút riêng nên tự gắn vào và gắn lại nếu Decap vẽ lại thanh này.
  var activeControl = null, topTimer = null;
  function ensureTopButton() {
    var bar = document.querySelector('[class*="ToolbarSubSectionFirst"]');
    var btn = document.getElementById('vanban-top-preview');
    if (!activeControl) { if (btn) btn.remove(); return; }
    if (!bar || (btn && btn.parentNode === bar)) return;
    if (btn) btn.remove();
    btn = document.createElement('button');
    btn.id = 'vanban-top-preview';
    btn.type = 'button';
    btn.title = 'Xem bài sẽ hiển thị thế nào trên website (chưa đăng)';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Xem trước</span>';
    btn.addEventListener('click', function () {
      if (activeControl && activeControl.editor) activeControl.openPreview(activeControl.editor.value);
    });
    bar.appendChild(btn);
  }
  function watchTopButton() {
    ensureTopButton();
    clearInterval(topTimer);
    topTimer = setInterval(function () { ensureTopButton(); if (!activeControl) clearInterval(topTimer); }, 500);
  }

  // ID của lần mở thư viện ảnh đang chờ. Để ở ngoài component vì Decap có thể dựng lại ô soạn thảo sau khi đóng thư viện.
  var pendingMediaID = null;

  var Control = createClass({
    componentDidMount: function () {
      var self = this;
      this.last = toHtml(this.props.value);
      var editor = Jodit.make(this.el, {
        language: 'vi',
        i18n: { vi: VI },
        minHeight: 420,
        toolbarAdaptive: false,
        toolbarSticky: false,   // chế độ dính của Jodit bị giật trong khung cuộn của Decap; dùng position: sticky bằng CSS
        showXPathInStatusbar: false,
        showCharsCounter: false,
        showWordsCounter: true,
        askBeforePasteHTML: false,
        askBeforePasteFromWord: false,
        defaultActionOnPaste: 'insert_clear_html',
        placeholder: 'Soạn nội dung tại đây…',
        link: { openInNewTabCheckbox: true, noFollowCheckbox: false },
        controls: {
          anhThuVien: {
            name: 'anhThuVien', icon: 'image', tooltip: 'Chèn ảnh (tải lên hoặc chọn từ thư viện)',
            exec: function (ed) {
              ed.s.save();
              pendingMediaID = 'vanban-media-' + Date.now();
              self.props.onOpenMediaLibrary({
                controlID: pendingMediaID, forImage: true, privateUpload: false,
                value: '', allowMultiple: false, field: self.props.field
              });
              self.waitForMedia();
            }
          },
          fontsize: { list: Jodit.atom(['12', '14', '16', '18', '20', '24', '28', '32', '40']) },
          font: { list: Jodit.atom({ '': 'Mặc định (theo website)', 'Arial, Helvetica, sans-serif': 'Arial', "'Times New Roman', Times, serif": 'Times New Roman', 'Tahoma, Geneva, sans-serif': 'Tahoma', 'Verdana, Geneva, sans-serif': 'Verdana', 'Georgia, serif': 'Georgia', "'Courier New', Courier, monospace": 'Courier New' }) }
        },
        // Thứ tự nút giống thẻ Home của Word: Hoàn tác | Phông, cỡ | B I U… | Màu | Danh sách, thụt lề | Căn lề, giãn dòng | Kiểu | Chèn
        buttons: [
          'undo', 'redo', 'copyformat', '|',
          'font', 'fontsize', '|',
          'bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript', '|',
          'brush', 'eraser', '|',
          'ul', 'ol', 'outdent', 'indent', '|',
          'left', 'center', 'right', 'justify', 'lineHeight', '|',
          'paragraph', '|',
          'link', 'anhThuVien', 'table', 'video', 'symbols', 'hr', '|',
          'find', 'fullsize', 'source'
        ]
      });
      editor.value = this.last;
      showTemp(editor);
      editor.events.on('change', function (v) {
        var c = clean(v);
        if (c === self.last) return;
        self.last = c;
        self.props.onChange(c);
      });
      this.editor = editor;
      this.checkMedia();
      activeControl = this;
      watchTopButton();
      if (pendingMediaID) this.waitForMedia();
    },

    // Xem trước: dựng bài bằng đúng CSS của website trong một khung nổi
    openPreview: function (html) {
      var self = this;
      var get = function (k) { try { var v = self.props.entry.getIn(['data', k]); return v == null ? '' : v; } catch (e) { return ''; } };
      var title = get('title') || '(Chưa có tiêu đề)';
      var cover = get('anh_bia') || get('anh');
      if (cover) cover = blobFor(cover) || cover;
      var metaBits = [];
      ['danh_muc', 'phong_ban', 'linh_vuc'].forEach(function (k) { if (get(k)) metaBits.push('<span class="nd-badge">' + esc(String(get(k))) + '</span>'); });
      var d = get('date'); if (d) { try { metaBits.push('<span>' + new Date(d).toLocaleDateString('vi-VN') + '</span>'); } catch (e) {} }
      if (get('tac_gia')) metaBits.push('<span>' + esc(String(get('tac_gia'))) + '</span>');
      var facts = [];
      [['dia_diem', 'Địa điểm'], ['hinh_thuc', 'Hình thức'], ['muc_luong', 'Mức lương'], ['so_luong', 'Số lượng']].forEach(function (f) { if (get(f[0])) facts.push('<li><strong>' + f[1] + ':</strong> ' + esc(String(get(f[0]))) + '</li>'); });
      var doc = '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><base href="' + location.origin + '/" target="_blank">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">' +
        '<link rel="stylesheet" href="css/styles.css"><link rel="stylesheet" href="css/noi-dung.css"></head><body>' +
        '<article class="nd-article"><header class="nd-hero nd-hero--article"><div class="container nd-narrow">' +
        '<div class="nd-meta nd-meta--light">' + metaBits.join(' ') + '</div>' +
        '<h1 class="nd-hero-title">' + esc(String(title)) + '</h1>' +
        (get('tom_tat') ? '<p class="nd-hero-desc">' + esc(String(get('tom_tat'))) + '</p>' : '') +
        '</div></header><div class="container nd-narrow nd-article-body">' +
        (cover ? '<figure class="nd-cover"><img class="media__img" src="' + String(cover).replace(/"/g, '&quot;') + '" alt=""></figure>' : '') +
        (facts.length ? '<ul class="nd-job-facts" style="margin-bottom:24px">' + facts.join('') + '</ul>' : '') +
        '<div class="nd-prose">' + (html || '<p><em>(Chưa có nội dung)</em></p>') + '</div></div></article></body></html>';

      var old = document.getElementById('vanban-preview'); if (old) old.remove();
      var wrap = document.createElement('div');
      wrap.id = 'vanban-preview';
      wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Xem trước bài viết');
      wrap.innerHTML = '<div class="vp-bar"><strong>Xem trước — bài chưa được đăng</strong>' +
        '<span class="vp-sizes"><button type="button" data-w="100%" class="on">Máy tính</button><button type="button" data-w="390px">Điện thoại</button></span>' +
        '<button type="button" class="vp-close">Đóng ✕</button></div><div class="vp-body"><iframe title="Xem trước"></iframe></div>';
      document.body.appendChild(wrap);
      var frame = wrap.querySelector('iframe');
      frame.srcdoc = doc;
      var close = function () { wrap.remove(); document.removeEventListener('keydown', onKey); };
      var onKey = function (e) { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      wrap.querySelector('.vp-close').addEventListener('click', close);
      wrap.querySelectorAll('.vp-sizes button').forEach(function (b) {
        b.addEventListener('click', function () {
          wrap.querySelectorAll('.vp-sizes button').forEach(function (x) { x.classList.toggle('on', x === b); });
          frame.style.width = b.getAttribute('data-w');
        });
      });
      wrap.querySelector('.vp-close').focus();
    },

    // Decap chỉ vẽ lại ô nhập tự viết khi giá trị hoặc trạng thái "đang chọn" đổi, không vẽ lại khi người dùng
    // chọn ảnh xong. Vì vậy trong lúc chờ ảnh, bật/tắt trạng thái "đang chọn" để nhận được mediaPaths mới.
    waitForMedia: function () {
      var self = this, on = false, tries = 0;
      clearInterval(this.mediaTimer);
      this.mediaTimer = setInterval(function () {
        if (!pendingMediaID || !self.editor || ++tries > 1500) { clearInterval(self.mediaTimer); return; }
        on = !on;
        try { (on ? self.props.setActiveStyle : self.props.setInactiveStyle)(); } catch (e) {}
      }, 400);
    },

    // Ảnh vừa chọn trong thư viện tệp của Decap → chèn vào vị trí con trỏ (hoặc cuối bài)
    checkMedia: function () {
      var ed = this.editor;
      if (!ed || !pendingMediaID || !this.props.mediaPaths) return;
      var path = this.props.mediaPaths.get(pendingMediaID);
      if (!path) return;
      var id = pendingMediaID;
      pendingMediaID = null;
      if (path.toJS) path = path.toJS();
      if (Array.isArray(path)) path = path[0];
      try { ed.s.restore(); } catch (e) {}
      if (!ed.s.isInsideArea || !ed.s.sel || !ed.s.sel.rangeCount) { try { ed.s.setCursorIn(ed.editor, false); } catch (e) {} }
      var real = String(path).replace(/"/g, '&quot;');
      ed.s.insertHTML('<img src="' + real + '" alt="" style="max-width:100%">');
      // Ảnh mới chưa có trên website cho tới khi bài được đăng: hiện tạm bằng chính file vừa tải lên
      showTemp(ed);
      ed.synchronizeValues();
      if (this.props.onRemoveInsertedMedia) this.props.onRemoveInsertedMedia(id);
    },

    componentDidUpdate: function () {
      var ed = this.editor;
      if (!ed) return;
      this.checkMedia();
      // Giá trị đổi từ bên ngoài (mở bài khác, hoàn tác của CMS)
      var incoming = toHtml(this.props.value);
      if (incoming !== this.last && incoming !== clean(ed.value)) {
        this.last = incoming;
        ed.value = incoming;
        showTemp(ed);
      }
    },

    componentWillUnmount: function () {
      if (activeControl === this) { activeControl = null; ensureTopButton(); }
      clearInterval(this.mediaTimer);
      if (this.editor) { this.editor.destruct(); this.editor = null; }
    },

    render: function () {
      var self = this;
      return h('div', { className: this.props.classNameWrapper + ' vanban-wrap', style: { padding: 0, border: 0 } },
        h('textarea', { id: this.props.forID, ref: function (el) { self.el = el; } }));
    }
  });

  var Preview = createClass({
    render: function () {
      return h('div', { className: 'nd-prose', dangerouslySetInnerHTML: { __html: toHtml(this.props.value) } });
    }
  });

  CMS.registerWidget('vanban', Control, Preview);
})();
