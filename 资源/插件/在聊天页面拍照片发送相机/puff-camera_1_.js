export default {
  manifest: {
    id: "puff-camera",
    name: "相机",
    engine: "puff",
    apiVersion: 1,
    version: "2.0.0",
    description: "加号菜单里的「拍照」：全屏取景，可缩放、开闪光灯、切前后置，压缩后发进对话",
    settings: [
      { key: "facing", label: "默认镜头", type: "select", default: "environment",
        options: [{ value: "environment", label: "后置" }, { value: "user", label: "前置" }] },
      { key: "maxSide", label: "长边最大像素", type: "number", default: 1600 },
      { key: "quality", label: "JPEG 质量(0.1~1)", type: "number", default: 0.8 },
      { key: "mirror", label: "前置镜像（取景和成图都镜像，像自拍）", type: "boolean", default: false },
    ],
  },
  setup(ctx) {
    var GOLD = "#f5c542";
    var activeFinish = null;
    var lastThumb = "";

    function pref(k, d) {
      var v = ctx.kit.prefs.get(k);
      return v === undefined || v === null || v === "" ? d : v;
    }

    function compress(src, w, h, flip, zoom) {
      var max = Number(pref("maxSide", 1600)) || 1600;
      var q = Math.min(1, Math.max(0.1, Number(pref("quality", 0.8)) || 0.8));
      var z = zoom && zoom > 1 ? zoom : 1;
      var sw = w / z, sh = h / z, sx = (w - sw) / 2, sy = (h - sh) / 2;
      var s = Math.min(1, max / Math.max(sw, sh));
      var c = document.createElement("canvas");
      c.width = Math.round(sw * s);
      c.height = Math.round(sh * s);
      var g = c.getContext("2d");
      if (flip) { g.translate(c.width, 0); g.scale(-1, 1); }
      g.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", q);
    }

    function ico(inner, size) {
      return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
        '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>";
    }
    var I_CLOSE = '<path d="M6 6l12 12M18 6L6 18"/>';
    var I_BOLT = '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>';
    var I_FLIP = '<path d="M20 11a8 8 0 0 0-14-4.5L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4.5L20 15"/><path d="M20 20v-5h-5"/>';

    function openCamera(sessionId) {
      if (!sessionId) { ctx.ui.toast("先打开一个对话再拍照"); return; }
      if (activeFinish) return;

      var facing = String(pref("facing", "environment"));
      var stream = null, track = null, caps = {};
      var zoomNow = 1, digital = false, torchOn = false, shot = "", alive = true, readoutTimer = 0;

      // ---------- 外壳 ----------
      var ov = document.createElement("div");
      ov.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483000;background:#000;color:#fff;" +
        "display:flex;flex-direction:column;box-sizing:border-box;font-family:inherit;-webkit-user-select:none;user-select:none;" +
        "padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);";

      function plainBtn(html) {
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = html;
        b.style.cssText = "border:0;background:transparent;color:#fff;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;";
        return b;
      }

      // 顶栏
      var top = document.createElement("div");
      top.style.cssText = "height:56px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 14px;";
      var btnClose = plainBtn(ico(I_CLOSE, 26));
      var btnFlash = plainBtn(ico(I_BOLT, 24));
      btnFlash.style.display = "none";
      top.appendChild(btnClose);
      top.appendChild(btnFlash);

      // 取景区
      var mid = document.createElement("div");
      mid.style.cssText = "flex:1;min-height:0;display:flex;align-items:center;justify-content:center;";
      var stage = document.createElement("div");
      stage.style.cssText = "position:relative;width:100%;max-height:100%;aspect-ratio:3/4;background:#0c0c0c;overflow:hidden;touch-action:none;";
      var video = document.createElement("video");
      video.setAttribute("playsinline", "");
      video.muted = true;
      video.autoplay = true;
      video.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;";
      var img = document.createElement("img");
      img.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:none;";
      var flashLayer = document.createElement("div");
      flashLayer.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;background:#fff;opacity:0;pointer-events:none;transition:opacity .22s ease-out;";
      var readout = document.createElement("div");
      readout.style.cssText = "position:absolute;left:50%;top:14px;transform:translateX(-50%);padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.45);color:" + GOLD + ";font-size:13px;font-weight:600;opacity:0;transition:opacity .25s;pointer-events:none;";
      var sizeTag = document.createElement("div");
      sizeTag.style.cssText = "position:absolute;left:12px;bottom:10px;font-size:11px;opacity:.85;text-shadow:0 1px 3px #000;display:none;";
      var pill = document.createElement("div");
      pill.style.cssText = "position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:none;gap:2px;padding:4px;border-radius:999px;background:rgba(0,0,0,.38);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);";
      stage.appendChild(video);
      stage.appendChild(img);
      stage.appendChild(flashLayer);
      stage.appendChild(readout);
      stage.appendChild(sizeTag);
      stage.appendChild(pill);
      mid.appendChild(stage);

      // 模式字
      var mode = document.createElement("div");
      mode.textContent = "拍照";
      mode.style.cssText = "flex:none;text-align:center;color:" + GOLD + ";font-size:14px;font-weight:600;letter-spacing:2px;padding:14px 0 6px;";

      // 底部控制行
      var ctrl = document.createElement("div");
      ctrl.style.cssText = "flex:none;height:112px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 28px;";
      var cellL = document.createElement("div");
      var cellC = document.createElement("div");
      var cellR = document.createElement("div");
      cellL.style.cssText = "justify-self:start;display:flex;align-items:center;";
      cellR.style.cssText = "justify-self:end;display:flex;align-items:center;";
      ctrl.appendChild(cellL);
      ctrl.appendChild(cellC);
      ctrl.appendChild(cellR);

      var thumb = document.createElement("div");
      thumb.style.cssText = "width:46px;height:46px;border-radius:10px;border:1px solid rgba(255,255,255,.28);background:#161616 center/cover no-repeat;";
      if (lastThumb) thumb.style.backgroundImage = "url(" + lastThumb + ")";

      var shutter = document.createElement("button");
      shutter.type = "button";
      shutter.style.cssText = "width:78px;height:78px;border-radius:50%;border:4px solid #fff;background:transparent;padding:4px;box-sizing:border-box;display:block;";
      var shutterIn = document.createElement("span");
      shutterIn.style.cssText = "display:block;width:100%;height:100%;border-radius:50%;background:#fff;transition:transform .12s;";
      shutter.appendChild(shutterIn);
      shutter.addEventListener("pointerdown", function () { shutterIn.style.transform = "scale(.86)"; });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) {
        shutter.addEventListener(n, function () { shutterIn.style.transform = "scale(1)"; });
      });

      var btnFlip = plainBtn(ico(I_FLIP, 26));
      btnFlip.style.cssText += "background:rgba(255,255,255,.14);width:52px;height:52px;";

      var btnRetake = document.createElement("button");
      btnRetake.type = "button";
      btnRetake.textContent = "重拍";
      btnRetake.style.cssText = "border:0;background:rgba(255,255,255,.14);color:#fff;font-size:16px;padding:12px 24px;border-radius:999px;";
      var btnSend = document.createElement("button");
      btnSend.type = "button";
      btnSend.textContent = "发送";
      btnSend.style.cssText = "border:0;background:" + GOLD + ";color:#111;font-size:16px;font-weight:600;padding:12px 30px;border-radius:999px;";

      ov.appendChild(top);
      ov.appendChild(mid);
      ov.appendChild(mode);
      ov.appendChild(ctrl);

      // ---------- 逻辑 ----------
      function stop() {
        if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; track = null; }
      }
      function finish() {
        alive = false;
        stop();
        clearTimeout(readoutTimer);
        if (ov.parentNode) ov.parentNode.removeChild(ov);
        activeFinish = null;
      }
      activeFinish = finish;

      function renderCtrl() {
        cellL.innerHTML = ""; cellC.innerHTML = ""; cellR.innerHTML = "";
        if (shot) {
          cellL.appendChild(btnRetake);
          cellC.style.width = "78px";
          cellR.appendChild(btnSend);
          mode.style.visibility = "hidden";
        } else {
          cellL.appendChild(thumb);
          cellC.style.width = "";
          cellC.appendChild(shutter);
          cellR.appendChild(btnFlip);
          mode.style.visibility = "visible";
        }
      }

      function fmt(z) { return (Math.round(z * 10) / 10) + "x"; }
      function showReadout(z) {
        readout.textContent = fmt(z);
        readout.style.opacity = "1";
        clearTimeout(readoutTimer);
        readoutTimer = setTimeout(function () { readout.style.opacity = "0"; }, 900);
      }

      var presets = [];
      function renderPill() {
        pill.innerHTML = "";
        if (!presets.length) { pill.style.display = "none"; return; }
        pill.style.display = shot ? "none" : "flex";
        presets.forEach(function (z) {
          var on = Math.abs(zoomNow - z) < 0.06;
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = on ? (z + "x") : String(z);
          b.style.cssText = "border:0;min-width:40px;height:34px;padding:0 6px;border-radius:999px;font-size:13px;font-weight:" + (on ? 700 : 500) + ";" +
            "color:" + (on ? GOLD : "#fff") + ";background:" + (on ? "rgba(255,255,255,.2)" : "transparent") + ";";
          b.onclick = function () { setZoom(z, false); };
          pill.appendChild(b);
        });
      }

      function setZoom(z, quiet) {
        if (!track || !caps.zoom) return;
        z = Math.min(caps.zoom.max, Math.max(caps.zoom.min, z));
        zoomNow = z;
        if (digital) applyTransform();
        else { try { track.applyConstraints({ advanced: [{ zoom: z }] }).catch(function () {}); } catch (e) {} }
        renderPill();
        if (!quiet) showReadout(z);
      }

      function setupCaps() {
        caps = {};
        try { caps = track && track.getCapabilities ? track.getCapabilities() : {}; } catch (e) { caps = {}; }
        var st = {};
        try { st = track.getSettings ? track.getSettings() : {}; } catch (e) {}
        digital = false;
        if (!(caps.zoom && caps.zoom.max > caps.zoom.min)) {
          caps = Object.assign({}, caps, { zoom: { min: 1, max: 5 } });
          digital = true;
        }
        zoomNow = digital ? 1 : (st.zoom || 1);
        presets = [];
        if (caps.zoom && caps.zoom.max > caps.zoom.min) {
          [0.6, 1, 2, 2.5, 5, 10].forEach(function (z) {
            if (z >= caps.zoom.min - 0.01 && z <= caps.zoom.max + 0.01) presets.push(z);
          });
          if (presets.length < 2) {
            var hi = Math.floor(caps.zoom.max * 10) / 10;
            if (hi > 1) presets = [1, hi];
          }
        }
        torchOn = false;
        btnFlash.style.display = caps.torch ? "flex" : "none";
        btnFlash.style.color = "#fff";
        btnFlash.firstChild.setAttribute("fill", "none");
        renderPill();
      }

      function applyTransform() {
        var m = facing === "user" && pref("mirror", false) === true ? "scaleX(-1) " : "";
        video.style.transform = m + "scale(" + (digital ? zoomNow : 1) + ")";
      }

      function showShot(url) {
        shot = url;
        img.src = url;
        img.style.display = "block";
        video.style.display = "none";
        sizeTag.textContent = "约 " + Math.round(url.length * 0.75 / 1024) + " KB";
        sizeTag.style.display = "block";
        pill.style.display = "none";
        btnFlash.style.visibility = "hidden";
        stop();
        renderCtrl();
      }

      function fileFallback() {
        var inp = document.createElement("input");
        inp.type = "file";
        inp.accept = "image/*";
        inp.setAttribute("capture", facing);
        inp.onchange = function () {
          var f = inp.files && inp.files[0];
          if (!f) return;
          var u = URL.createObjectURL(f);
          var im = new Image();
          im.onload = function () {
            var d = compress(im, im.naturalWidth, im.naturalHeight);
            URL.revokeObjectURL(u);
            showShot(d);
          };
          im.src = u;
        };
        inp.click();
      }

      async function start() {
        stop();
        btnFlash.style.visibility = "visible";
        sizeTag.style.display = "none";
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          ctx.ui.toast("不能直接开摄像头，改用系统相机");
          fileFallback();
          return;
        }
        try {
          var s = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1440 } },
            audio: false,
          });
          if (!alive) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
          stream = s;
          track = s.getVideoTracks()[0];
          video.srcObject = s;
          zoomNow = 1;
          digital = false;
          applyTransform();
          video.style.display = "block";
          img.style.display = "none";
          setupCaps();
          applyTransform();
          await video.play().catch(function () {});
        } catch (e) {
          ctx.ui.toast("摄像头打不开（" + (e && e.name ? e.name : "未知") + "），改用系统相机");
          fileFallback();
        }
      }

      // 双指缩放
      var pd = 0, pz = 1;
      function dist(t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); }
      stage.addEventListener("touchstart", function (e) {
        if (e.touches.length === 2) { pd = dist(e.touches); pz = zoomNow; }
      }, { passive: true });
      stage.addEventListener("touchmove", function (e) {
        if (e.touches.length === 2 && pd && caps.zoom) {
          e.preventDefault();
          setZoom(pz * dist(e.touches) / pd, false);
        }
      }, { passive: false });
      stage.addEventListener("touchend", function () { pd = 0; }, { passive: true });

      btnFlash.onclick = function () {
        if (!track || !caps.torch) return;
        torchOn = !torchOn;
        try { track.applyConstraints({ advanced: [{ torch: torchOn }] }).catch(function () {}); } catch (e) {}
        btnFlash.style.color = torchOn ? GOLD : "#fff";
        btnFlash.firstChild.setAttribute("fill", torchOn ? GOLD : "none");
      };
      btnFlip.onclick = function () {
        facing = facing === "user" ? "environment" : "user";
        start();
      };
      shutter.onclick = function () {
        if (!video.videoWidth) return;
        flashLayer.style.transition = "none";
        flashLayer.style.opacity = "0.75";
        requestAnimationFrame(function () {
          flashLayer.style.transition = "opacity .22s ease-out";
          flashLayer.style.opacity = "0";
        });
        showShot(compress(video, video.videoWidth, video.videoHeight, facing === "user" && pref("mirror", false) === true, digital ? zoomNow : 1));
      };
      btnRetake.onclick = function () { shot = ""; renderCtrl(); start(); };
      btnClose.onclick = finish;
      btnSend.onclick = async function () {
        btnSend.disabled = true;
        btnSend.textContent = "发送中…";
        try {
          var r = await ctx.rows.push({
            sessionId: sessionId,
            role: "user",
            content: "[图片]",
            mediaType: "image",
            mediaUrl: shot,
          });
          var id = r && (r.id || (r.message && r.message.id));
          var l = await ctx.rows.list(sessionId);
          if (!id) {
            var last = l && l[l.length - 1];
            if (last && last.role === "user") id = last.id;
          }
          var m = (l || []).filter(function (x) { return x.id === id; })[0];
          if (id && !(m && m.mediaUrl)) {
            await ctx.rows.patch(id, { mediaType: "image", mediaUrl: shot });
            l = await ctx.rows.list(sessionId);
            m = (l || []).filter(function (x) { return x.id === id; })[0];
          }
          lastThumb = shot;
          ctx.ui.toast(m && m.mediaUrl ? "已发送" : "消息进去了，但没带上图（id:" + (id || "无") + "）", { durationMs: 4000 });
        } catch (e) {
          ctx.ui.toast("发送失败：" + (e && e.message ? e.message : e), { durationMs: 4000 });
        }
        finish();
      };

      document.body.appendChild(ov);
      renderCtrl();
      start();
    }

    var curSession = "";
    ctx.watch("thread.open", function (p) { if (p && p.sessionId) curSession = p.sessionId; });
    // 只用来记下当前对话 id，本身不显示
    ctx.ui.place("composer.rail", function (el, props) {
      if (props && props.sessionId) curSession = props.sessionId;
      el.style.display = "none";
    });

    var TAG = "data-puff-camera";
    var CAM_PATHS =
      '<path style="fill:currentColor;stroke:none" d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z"/>' +
      '<path style="fill:currentColor;stroke:none" d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>';

    function injectMenu() {
      var grids = document.querySelectorAll(".chat-compose-actions");
      grids.forEach(function (grid) {
        if (grid.querySelector("[" + TAG + "]")) return;
        var items = grid.querySelectorAll(".chat-compose-action");
        if (!items.length) return;
        var tpl = items[0];
        for (var i = 0; i < items.length; i++) {
          if (/图片/.test(items[i].textContent)) { tpl = items[i]; break; }
        }
        var n = tpl.cloneNode(true);
        n.setAttribute(TAG, "1");
        n.removeAttribute("id");

        var done = false;
        n.querySelectorAll("span").forEach(function (sp) {
          if (!done && sp.children.length === 0 && sp.textContent.trim()) { sp.textContent = "拍照"; done = true; }
        });
        if (!done) {
          var tw = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
          var t;
          while ((t = tw.nextNode())) {
            if (t.nodeValue.trim()) { t.nodeValue = "拍照"; break; }
          }
        }

        var ns = "http://www.w3.org/2000/svg";
        var ic = document.createElementNS(ns, "svg");
        ic.setAttribute("viewBox", "0 0 24 24");
        ic.innerHTML = CAM_PATHS;
        var old = n.querySelector("svg");
        if (old) {
          ["class", "width", "height", "style"].forEach(function (k) {
            if (old.getAttribute(k)) ic.setAttribute(k, old.getAttribute(k));
          });
          old.replaceWith(ic);
        } else {
          ic.setAttribute("width", "24");
          ic.setAttribute("height", "24");
          n.insertBefore(ic, n.firstChild);
        }

        n.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var plus = document.querySelector(".chat-compose-plus.is-open");
          if (plus) plus.click();
          openCamera(curSession);
        }, true);

        grid.appendChild(n);
      });
    }

    var raf = 0;
    var mo = new MutationObserver(function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; injectMenu(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    injectMenu();

    return function () {
      mo.disconnect();
      if (activeFinish) activeFinish();
      document.querySelectorAll("[" + TAG + "]").forEach(function (x) { x.remove(); });
    };
  },
};
