        (function () {
            var pages = Array.prototype.slice.call(document.querySelectorAll('[data-page]'));
            var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-page-tab]'));
            var names = pages.map(function (p) { return p.getAttribute('data-page'); });
            var current = 'try';

            function show(name, scroll) {
                if (names.indexOf(name) === -1) name = 'try';
                current = name;
                pages.forEach(function (p) {
                    if (p.getAttribute('data-page') === name) p.removeAttribute('hidden');
                    else p.setAttribute('hidden', '');
                });
                tabs.forEach(function (t) {
                    if (t.getAttribute('data-page-tab') === name) t.setAttribute('aria-current', 'page');
                    else t.removeAttribute('aria-current');
                });
                if (scroll) window.scrollTo(0, 0);
                window.dispatchEvent(new CustomEvent('rtrvr:page', { detail: name }));
            }

            function fromHash() {
                var h = decodeURIComponent((location.hash || '').slice(1));
                if (!h) { show(current, false); return; }
                if (names.indexOf(h) !== -1) { show(h, true); return; }
                var el = document.getElementById(h);
                if (el) {
                    var pg = el.closest('[data-page]');
                    if (pg) show(pg.getAttribute('data-page'), false);
                    window.requestAnimationFrame(function () { el.scrollIntoView({ block: 'start' }); });
                    return;
                }
                show('try', true);
            }

            tabs.forEach(function (t) {
                t.addEventListener('click', function (e) {
                    e.preventDefault();
                    var n = t.getAttribute('data-page-tab');
                    if (history.pushState) history.pushState(null, '', '#' + n);
                    else location.hash = n;
                    show(n, true);
                    var menu = document.getElementById('mobile-menu');
                    var btn = document.getElementById('mobile-menu-btn');
                    if (menu && !menu.classList.contains('hidden')) {
                        menu.classList.add('hidden');
                        if (btn) btn.setAttribute('aria-expanded', 'false');
                    }
                });
            });

            window.addEventListener('hashchange', fromHash);
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash);
            else fromHash();
        })();
