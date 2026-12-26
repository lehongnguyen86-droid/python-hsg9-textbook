/* Interactive Python Textbook - HSG Tin hoc 9 (V1.1)
 * Centralized Google Drive Personal Submission Link Manager
 * - Stores student's personal folder link ONLY in browser localStorage.
 * - Never sends or stores student links/PII on GitHub, Vercel, or any server.
 * - Never changes Google Drive sharing permissions.
 */
window.DRIVE_CONFIG = {
  version: "1.1.0",
  status: "UNCONFIGURED",
  rootFolderName: "HSG_TIN9_2026-2027",
  folderUrl: "",
  storageKey: "hsg9_personal_drive_url_v1",
  updatedAt: "2026-12-26"
};

(function () {
  "use strict";
  const KEY = window.DRIVE_CONFIG.storageKey;

  function validateDriveUrl(raw) {
    const val = (raw || "").trim();
    if (!val) return { ok: false, error: "Vui lòng dán liên kết thư mục Google Drive của em." };
    let u;
    try {
      u = new URL(val);
    } catch (e) {
      return { ok: false, error: "Liên kết không hợp lệ. Phải bắt đầu bằng https://drive.google.com/..." };
    }
    if (u.protocol !== "https:") {
      return { ok: false, error: "Chỉ chấp nhận liên kết an toàn HTTPS (https://drive.google.com/...)." };
    }
    const host = u.hostname.toLowerCase();
    if (host !== "drive.google.com") {
      return { ok: false, error: "Liên kết phải thuộc tên miền Google Drive (drive.google.com)." };
    }
    const p = u.pathname || "/";
    if (p.length < 2 && !u.searchParams.get("id")) {
      return { ok: false, error: "Liên kết chưa trỏ tới thư mục cụ thể. Hãy dán link thư mục Thầy Giang đã cấp." };
    }
    return { ok: true, url: u.href };
  }

  function getSavedUrl() {
    try {
      const v = localStorage.getItem(KEY) || "";
      const res = validateDriveUrl(v);
      return res.ok ? res.url : "";
    } catch (e) {
      return "";
    }
  }

  function setSavedUrl(raw) {
    const res = validateDriveUrl(raw);
    if (!res.ok) return res;
    try {
      localStorage.setItem(KEY, res.url);
    } catch (e) {
      return { ok: false, error: "Trình duyệt đang chặn localStorage. Hãy tắt chế độ ẩn danh chặt hoặc cấp quyền lưu cục bộ." };
    }
    refreshDriveUI();
    return res;
  }

  function clearSavedUrl() {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {}
    refreshDriveUI();
  }

  function getEffectiveUrl() {
    const personal = getSavedUrl();
    if (personal) return { url: personal, source: "PERSONAL" };
    const cfg = window.DRIVE_CONFIG || {};
    if (cfg.status === "CONFIGURED" && cfg.folderUrl) {
      const r = validateDriveUrl(cfg.folderUrl);
      if (r.ok) return { url: r.url, source: "SHARED" };
    }
    return { url: "", source: "NONE" };
  }

  function shortUrl(url) {
    if (url.length <= 56) return url;
    return url.slice(0, 34) + "…" + url.slice(-18);
  }

  function injectStyles() {
    if (document.getElementById("gdrive-v11-style")) return;
    const st = document.createElement("style");
    st.id = "gdrive-v11-style";
    st.textContent = `
      .gd-inline-act { margin-left: 8px; border: 1px solid #0284c7; background: #fff; color: #0369a1; font-weight: 700; font-size: 0.9em; padding: 2px 9px; border-radius: 6px; cursor: pointer; font-family: inherit; }
      .gd-inline-act:hover { background: #e0f2fe; }
      .gd-inline-del { border-color: #e11d48; color: #be123c; }
      .gd-inline-del:hover { background: #ffe4e6; }
      .drive-state.gd-ok { background: #dcfce7 !important; border-color: #16a34a !important; color: #14532d !important; }
      .gd-panel { background: #f0f9ff; border: 2px solid #0284c7; border-radius: 12px; padding: 14px 16px; margin: 14px 0; color: #0f172a; font-size: 16px; line-height: 1.5; }
      .gd-panel.gd-panel-ok { background: #f0fdf4; border-color: #16a34a; }
      .gd-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
      .gd-btn { border: 1.5px solid #0284c7; background: #0284c7; color: #fff; font-weight: 700; font-size: 15px; padding: 7px 14px; border-radius: 8px; cursor: pointer; font-family: inherit; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; }
      .gd-btn:hover { background: #0369a1; }
      .gd-btn-sec { background: #fff; color: #0369a1; }
      .gd-btn-sec:hover { background: #e0f2fe; }
      .gd-btn-del { background: #fff; color: #be123c; border-color: #e11d48; }
      .gd-btn-del:hover { background: #ffe4e6; }
      .gd-btn-ok { background: #16a34a; border-color: #15803d; }
      .gd-btn-ok:hover { background: #15803d; }
      .gd-modal-bg { position: fixed; inset: 0; z-index: 99999; background: rgba(15,23,42,.68); backdrop-filter: blur(4px); display: none; align-items: center; justify-content: center; padding: 16px; }
      .gd-modal-bg.open { display: flex; }
      .gd-modal { width: min(640px, 100%); background: #fff; color: #0f172a; border-radius: 16px; padding: 20px 22px; box-shadow: 0 24px 60px rgba(0,0,0,.45); border: 2px solid #0284c7; font-family: "Segoe UI", Arial, sans-serif; font-size: 16.5px; line-height: 1.5; max-height: 92vh; overflow-y: auto; }
      .gd-modal h3 { margin: 0 0 8px; font-size: 21px; color: #0c4a6e; }
      .gd-input { width: 100%; padding: 10px 12px; border: 2px solid #94a3b8; border-radius: 9px; font-family: Consolas, monospace; font-size: 15px; margin: 8px 0 6px; box-sizing: border-box; }
      .gd-input:focus { outline: none; border-color: #0284c7; }
      .gd-msg { font-size: 14.5px; font-weight: 700; min-height: 22px; margin: 4px 0 8px; }
      .gd-msg.err { color: #be123c; }
      .gd-msg.ok { color: #15803d; }
      .gd-note { font-size: 14px; color: #475569; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 12px; margin: 8px 0; }
      .gd-cur { font-size: 14.5px; background: #f0fdf4; border: 1px solid #86efac; color: #14532d; padding: 8px 11px; border-radius: 8px; margin-bottom: 10px; word-break: break-all; }
    `;
    document.head.appendChild(st);
  }

  function ensureModal() {
    injectStyles();
    let bg = document.getElementById("gd-modal-bg");
    if (bg) return bg;
    bg = document.createElement("div");
    bg.id = "gd-modal-bg";
    bg.className = "gd-modal-bg";
    bg.setAttribute("role", "dialog");
    bg.setAttribute("aria-modal", "true");
    bg.innerHTML = `
      <div class="gd-modal" onclick="event.stopPropagation()">
        <h3>☁️ Thiết lập thư mục Google Drive cá nhân</h3>
        <div id="gd-modal-cur" class="gd-cur" style="display:none"></div>
        <p style="margin:6px 0">Dán liên kết thư mục Google Drive cá nhân do <strong>Thầy Giang</strong> đã cấp (ví dụ: <code>https://drive.google.com/drive/folders/...</code>):</p>
        <input id="gd-url-input" class="gd-input" type="url" placeholder="https://drive.google.com/drive/folders/..." autocomplete="off" spellcheck="false">
        <div id="gd-modal-msg" class="gd-msg"></div>
        <div class="gd-note">
          <strong>Bảo mật &amp; Quyền riêng tư:</strong> Liên kết này chỉ lưu cục bộ trong <code>localStorage</code> trên trình duyệt máy của em — <strong>không</strong> gửi lên máy chủ, <strong>không</strong> lưu trên GitHub công khai và <strong>không</strong> thay đổi quyền chia sẻ Google Drive.
        </div>
        <div class="gd-row" style="justify-content:flex-end;margin-top:12px">
          <button type="button" class="gd-btn gd-btn-del" id="gd-btn-clear" style="margin-right:auto;display:none">🗑 Xóa liên kết</button>
          <button type="button" class="gd-btn gd-btn-sec" id="gd-btn-open" style="display:none">↗ Mở Drive</button>
          <button type="button" class="gd-btn gd-btn-sec" id="gd-btn-close">Đóng</button>
          <button type="button" class="gd-btn gd-btn-ok" id="gd-btn-save">💾 Lưu liên kết</button>
        </div>
      </div>
    `;
    bg.addEventListener("click", closeDriveModal);
    document.body.appendChild(bg);

    document.getElementById("gd-btn-close").addEventListener("click", closeDriveModal);
    document.getElementById("gd-btn-save").addEventListener("click", function () {
      const inp = document.getElementById("gd-url-input");
      const msg = document.getElementById("gd-modal-msg");
      const res = setSavedUrl(inp.value);
      if (!res.ok) {
        msg.className = "gd-msg err";
        msg.textContent = "✗ " + res.error;
        inp.focus();
        return;
      }
      msg.className = "gd-msg ok";
      msg.textContent = "✓ Đã lưu và đồng bộ trên toàn bộ 168 bài thực hành!";
      updateModalState();
    });
    document.getElementById("gd-btn-clear").addEventListener("click", function () {
      clearSavedUrl();
      const inp = document.getElementById("gd-url-input");
      const msg = document.getElementById("gd-modal-msg");
      inp.value = "";
      msg.className = "gd-msg ok";
      msg.textContent = "✓ Đã xóa liên kết cá nhân đã lưu trên trình duyệt này.";
      updateModalState();
    });
    document.getElementById("gd-btn-open").addEventListener("click", function () {
      const eff = getEffectiveUrl();
      if (eff.url) window.open(eff.url, "_blank", "noopener,noreferrer");
    });
    document.getElementById("gd-url-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter") document.getElementById("gd-btn-save").click();
      if (e.key === "Escape") closeDriveModal();
    });
    return bg;
  }

  function updateModalState() {
    const saved = getSavedUrl();
    const cur = document.getElementById("gd-modal-cur");
    const btnClear = document.getElementById("gd-btn-clear");
    const btnOpen = document.getElementById("gd-btn-open");
    if (!cur) return;
    if (saved) {
      cur.style.display = "block";
      cur.innerHTML = "<strong>Đang lưu cục bộ:</strong> <span>" + escapeHtml(saved) + "</span>";
      btnClear.style.display = "inline-flex";
      btnOpen.style.display = "inline-flex";
    } else {
      cur.style.display = "none";
      btnClear.style.display = "none";
      btnOpen.style.display = "none";
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function openDriveModal(hintText) {
    const bg = ensureModal();
    const inp = document.getElementById("gd-url-input");
    const msg = document.getElementById("gd-modal-msg");
    inp.value = getSavedUrl();
    msg.className = "gd-msg";
    msg.textContent = hintText || "";
    updateModalState();
    bg.classList.add("open");
    setTimeout(function () { inp.focus(); }, 40);
  }

  function closeDriveModal() {
    const bg = document.getElementById("gd-modal-bg");
    if (bg) bg.classList.remove("open");
  }

  function refreshDriveUI() {
    injectStyles();
    const eff = getEffectiveUrl();
    // 1. Sync every problem card .drive-state banner (168 problems)
    document.querySelectorAll(".drive-state").forEach(function (el) {
      if (eff.source === "PERSONAL") {
        el.classList.add("gd-ok");
        el.innerHTML =
          '✅ <strong>Đã gắn Drive cá nhân</strong> (<code>' + escapeHtml(shortUrl(eff.url)) + '</code>)' +
          '<button type="button" class="gd-inline-act" onclick="window.DriveManager.openModal()">Đổi link</button>' +
          '<button type="button" class="gd-inline-act gd-inline-del" onclick="window.DriveManager.clear()">Xóa</button>';
      } else if (eff.source === "SHARED") {
        el.classList.add("gd-ok");
        el.innerHTML =
          '✅ <strong>Đã cấu hình liên kết chung</strong>' +
          '<button type="button" class="gd-inline-act" onclick="window.DriveManager.openModal()">Dùng link cá nhân</button>';
      } else {
        el.classList.remove("gd-ok");
        el.innerHTML =
          '⚠️ <strong>Chưa thiết lập Google Drive cá nhân</strong> — dán link thư mục Thầy Giang đã cấp.' +
          '<button type="button" class="gd-inline-act" onclick="window.DriveManager.openModal()">Thiết lập ngay</button>';
      }
    });
    // 2. Sync every problem card submit button label
    document.querySelectorAll(".subm-btn-drive").forEach(function (btn) {
      if (eff.url) {
        btn.textContent = "↗ Nộp bài Google Drive";
        btn.title = "Mở thư mục: " + eff.url;
      } else {
        btn.textContent = "☁️ Nộp bài Google Drive";
        btn.title = "Chưa có link — nhấn để thiết lập thư mục Google Drive cá nhân";
      }
    });
    // 3. Sync homepage / guide dedicated panel(s)
    document.querySelectorAll("[data-gd-panel]").forEach(function (box) {
      if (eff.source === "PERSONAL") {
        box.classList.add("gd-panel-ok");
        box.innerHTML =
          '<div>✅ <strong>Google Drive cá nhân đã thiết lập (lưu cục bộ trên máy này):</strong> <code>' + escapeHtml(shortUrl(eff.url)) + '</code></div>' +
          '<div class="gd-row">' +
          '<a class="gd-btn gd-btn-ok" href="' + escapeHtml(eff.url) + '" target="_blank" rel="noopener noreferrer">↗ Mở thư mục Google Drive</a>' +
          '<button type="button" class="gd-btn gd-btn-sec" onclick="window.DriveManager.openModal()">✏️ Đổi liên kết</button>' +
          '<button type="button" class="gd-btn gd-btn-del" onclick="window.DriveManager.clear()">🗑 Xóa liên kết</button>' +
          '</div>';
      } else {
        box.classList.remove("gd-panel-ok");
        box.innerHTML =
          '<div>⚠️ <strong>Chưa thiết lập liên kết Google Drive cá nhân.</strong> Nhập link thư mục Thầy Giang đã cấp để nút <em>Nộp bài Google Drive</em> trên cả 168 bài tự động mở đúng thư mục của em. (Chỉ lưu trên trình duyệt, không gửi đi đâu.)</div>' +
          '<div class="gd-row">' +
          '<button type="button" class="gd-btn" onclick="window.DriveManager.openModal()">☁️ Thiết lập liên kết Google Drive</button>' +
          '</div>';
      }
    });
  }

  // Global hook used by all 168 problem cards
  window.openDriveSubmit = function () {
    const eff = getEffectiveUrl();
    if (eff.url) {
      window.open(eff.url, "_blank", "noopener,noreferrer");
    } else {
      openDriveModal("Em chưa lưu liên kết thư mục. Hãy dán link thư mục Google Drive cá nhân do Thầy Giang đã cấp bên dưới:");
    }
  };

  window.DriveManager = {
    validate: validateDriveUrl,
    get: getSavedUrl,
    set: setSavedUrl,
    clear: clearSavedUrl,
    getEffective: getEffectiveUrl,
    openModal: openDriveModal,
    closeModal: closeDriveModal,
    refresh: refreshDriveUI
  };

  window.addEventListener("storage", function (e) {
    if (e.key === KEY) refreshDriveUI();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshDriveUI);
  } else {
    refreshDriveUI();
  }
})();
