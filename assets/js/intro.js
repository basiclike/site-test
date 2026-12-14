/* 홈 화면의 시작 움직임. _layouts/default.html이 홈 화면에만 싣는다.
   <head>의 짧은 스크립트가 처음 들어온 사람(저장소 키 site-intro가 off가 아님)이나 주소에 ?intro=again이 있을 때 <html>에 intro-on을 붙이고,
   이 파일은 intro-on이 있을 때만 움직인다. 덮개와 움직임의 모양은 assets/css/intro.css에 있다.
   한 번 뜨면 site-intro에 off를 적어 다음부터는 뜨지 않는다(로그아웃하면 theme.js가 이 키를 지워 다시 뜬다). 화면을 누르거나 키를 누르면 바로 끝난다. */
(function () {
  var root = document.documentElement, made = [], done = false;
  if (!root.classList.contains('intro-on')) return;
  try { localStorage.setItem('site-intro', 'off'); } catch (e) {}

  function finish() {
    if (done) return;
    done = true;
    made.forEach(function (c) { c.remove(); });
    root.classList.remove('intro-on', 'intro-go');
    // 다시 보기(?intro=again)로 왔으면 주소에서 그 값을 지워, 새로 고칠 때 다시 뜨지 않게 한다
    try {
      if (/[?&]intro=again/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    } catch (e) {}
  }
  function shown(list) {
    for (var i = 0; i < list.length; i++) if (list[i].getBoundingClientRect().width > 0) return list[i];
    return null;
  }
  // 진짜와 같은 클래스의 사본을 진짜의 제자리에 놓고, 화면 가운데에서 세로로 offset만큼 떨어진 곳까지의 거리를 적는다
  function clone(src, offset) {
    var r = src.getBoundingClientRect(), img = src.tagName === 'IMG', c = document.createElement(img ? 'img' : 'div');
    c.className = src.className + ' intro-clone';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    made.push(c);
    if (img) {
      var m = new DOMMatrix(getComputedStyle(src).transform);
      c.src = src.currentSrc || src.src;
      c.alt = '';
      c.style.setProperty('--rot', (Math.atan2(m.b, m.a) * 180 / Math.PI) + 'deg');
      c.style.left = (r.left + r.width / 2 - src.offsetWidth / 2) + 'px';
      c.style.top = (r.top + r.height / 2 - src.offsetHeight / 2) + 'px';
    } else {
      // 너비를 진짜와 같게 두어야 줄바꿈과 너비에 걸친 글자색(헥사 테마의 제목)이 진짜와 같다. 가운데는 칸이 아니라 글자의 자리로 잰다
      c.textContent = src.textContent;
      c.style.left = r.left + 'px';
      c.style.top = r.top + 'px';
      c.style.width = r.width + 'px';
    }
    var w = c.getBoundingClientRect();
    if (!img) {
      var range = document.createRange();
      range.selectNodeContents(c);
      w = range.getBoundingClientRect();
    }
    c.style.setProperty('--dx', 'calc(50vw - ' + (w.left + w.width / 2) + 'px)');
    c.style.setProperty('--dy', 'calc(50vh + ' + (offset - (w.top + w.height / 2)) + 'px)');
    return c;
  }
  function start() {
    if (done) return;
    var title = document.querySelector('.hero .hero-title'), desc = document.querySelector('.hero .hero-desc'), logo = shown(document.querySelectorAll('.hero .hero-avatar'));
    if (!title) return finish();
    window.scrollTo(0, 0);
    if (logo) clone(logo, -92);   // 좁은 화면의 홈에는 로고가 없다
    var last = clone(title, 14);
    if (desc) clone(desc, 62);
    last.addEventListener('animationend', finish);
    setTimeout(finish, 4000);   // 움직임이 끝났다는 신호가 오지 않아도 4초 뒤에는 끝낸다
    root.classList.add('intro-go');
  }

  ['pointerdown', 'keydown'].forEach(function (n) { addEventListener(n, finish, { once: true }); });
  // 글꼴이 바뀌면 글자의 자리가 달라지므로 글꼴이 준비된 뒤에 시작한다. 글꼴이 늦어도 1.2초 뒤에는 시작한다
  var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([ready, new Promise(function (ok) { setTimeout(ok, 1200); })]).then(start, start);
})();
