/* index.js — 选择偏好页交互逻辑 */

var LABELS = {
  'cb-pet':    '宠物友好',
  'cb-speed':  '速度优先',
  'cb-air':    '空气清新',
  'cb-luggage':'大件行李',
  'cb-gender': '同性司机',
  'cb-biz':    '商务用车',
};

document.getElementById('optGrid').addEventListener('change', function(e) {
  if (!e.target.matches('.opt-checkbox')) return;
  updateWish();
  updateBtn();
});

function updateWish() {
  var sel = Object.entries(LABELS)
    .filter(function(r) { var el = document.getElementById(r[0]); return el && el.checked; })
    .map(function(r) { return r[1]; });
  var el = document.getElementById('wishBlank');
  el.textContent = sel.length === 0 ? '______' : sel.slice(0,2).join('、') + (sel.length > 2 ? '等' : '');
}

function updateBtn() {
  var n = document.querySelectorAll('.opt-checkbox:checked').length;
  document.querySelector('#callBtn span').textContent = n > 0 ? '呼叫(' + n + ')' : '呼叫';
}

document.getElementById('callBtn').addEventListener('click', function() {
  var sel = Object.entries(LABELS)
    .filter(function(r) { var el = document.getElementById(r[0]); return el && el.checked; })
    .map(function(r) { return r[1]; });
  showToast(sel.length > 0 ? '正在为你呼叫' + sel.join('、') + '的司机…' : '正在为你呼叫附近司机…');
});

var _tt;
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg; t.style.opacity = '1';
  clearTimeout(_tt);
  _tt = setTimeout(function() { t.style.opacity = '0'; }, 2200);
}
