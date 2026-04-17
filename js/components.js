/**
 * components.js — Shared UI interaction logic
 *
 * Exports (IIFE pattern, attaches to window.App):
 *   App.initOptions(gridEl)   — option card toggle + wish text + call btn
 *   App.initCallBtn(btnEl)    — call button tap animation + handler
 *   App.showToast(msg)        — ephemeral toast notification
 *   App.initImageFallbacks()  — replace broken <img> with fallback sibling
 */

(function (App) {
  'use strict';

  /* ------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------ */
  let _toastEl = null;
  let _toastTimer = null;

  App.showToast = function (msg) {
    if (!_toastEl) {
      _toastEl = document.createElement('div');
      _toastEl.className = 'toast';
      document.body.appendChild(_toastEl);
    }
    _toastEl.textContent = msg;
    _toastEl.style.opacity = '1';
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(function () {
      _toastEl.style.opacity = '0';
    }, 2200);
  };


  /* ------------------------------------------------------------------
     Option cards
     gridEl: the .options-grid element
     opts.wishBlankEl  — element whose text reflects selected labels
     opts.callBtnEl    — .call-btn element to update count
     opts.labelMap     — { checkboxId: '显示名称', ... }
     ------------------------------------------------------------------ */
  App.initOptions = function (gridEl, opts) {
    if (!gridEl) return;
    opts = opts || {};

    gridEl.addEventListener('change', function (e) {
      if (!e.target.matches('.option-checkbox')) return;
      var card = e.target.closest('.option-card');
      _animateCard(card);
      if (opts.wishBlankEl) _updateWishText(gridEl, opts.wishBlankEl, opts.labelMap);
      if (opts.callBtnEl)   _updateCallCount(gridEl, opts.callBtnEl);
    });
  };

  function _animateCard(card) {
    card.style.transform = 'scale(0.97)';
    setTimeout(function () { card.style.transform = ''; }, 150);
  }

  function _updateWishText(gridEl, wishEl, labelMap) {
    if (!labelMap) return;
    var selected = [];
    Object.entries(labelMap).forEach(function (_ref) {
      var id = _ref[0], label = _ref[1];
      var cb = document.getElementById(id);
      if (cb && cb.checked) selected.push(label);
    });
    if (selected.length === 0) {
      wishEl.textContent = '……';
    } else {
      wishEl.textContent = selected.slice(0, 2).join('、') + (selected.length > 2 ? '等' : '');
    }
  }

  function _updateCallCount(gridEl, callBtnEl) {
    var checked = gridEl.querySelectorAll('.option-checkbox:checked').length;
    var span = callBtnEl.querySelector('span') || callBtnEl;
    span.textContent = checked > 0 ? ('呼叫 (' + checked + ')') : '呼叫';
  }


  /* ------------------------------------------------------------------
     Call button
     ------------------------------------------------------------------ */
  App.initCallBtn = function (btnEl, onCall) {
    if (!btnEl) return;
    btnEl.addEventListener('click', function () {
      btnEl.style.transform = 'scale(0.95)';
      setTimeout(function () { btnEl.style.transform = ''; }, 120);
      if (typeof onCall === 'function') onCall();
    });
  };


  /* ------------------------------------------------------------------
     Image fallbacks
     Finds every <img data-fallback> and shows its next sibling on error
     ------------------------------------------------------------------ */
  App.initImageFallbacks = function () {
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        img.style.display = 'none';
        var fb = img.nextElementSibling;
        if (fb) fb.style.display = '';
      });
    });
  };

}(window.App = window.App || {}));
