(function () {
  var note = document.createElement('div');
  note.textContent = 'نسخه‌ی نمایشی: سفارش و جستجو غیرفعال است.';
  note.style.cssText = 'position:fixed;bottom:0;left:0;right:0;padding:8px;text-align:center;background:#222;color:#fff;z-index:999';
  document.body.appendChild(note);
  function stop(e) { e.preventDefault(); e.stopImmediatePropagation(); alert('این نسخه‌ی نمایشی است.'); }
  document.addEventListener('submit', stop, true);
  document.addEventListener('click', function (e) {
    if (e.target.closest('.add, .qk')) stop(e);
  }, true);
})();
