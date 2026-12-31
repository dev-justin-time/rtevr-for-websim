        (function () {
            var code = 'JUSTINTIME';
            var btn = document.getElementById('copy-promo-btn');
            var status = document.getElementById('copy-promo-status');
            if (!btn || !status) return;
            btn.addEventListener('click', function () {
                (window.rtCopyText ? window.rtCopyText(code) : navigator.clipboard.writeText(code)).then(function () {
                    status.textContent = 'Promo code copied: ' + code;
                }).catch(function () {
                    var range = document.createRange();
                    range.selectNodeContents(document.getElementById('promo-code'));
                    var sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                    status.textContent = 'Promo code selected. Press Ctrl+C to copy.';
                });
            });
        }());
