        (function () {
            window.rtCopyText = function (text) {
                if (navigator.clipboard && window.isSecureContext) {
                    return navigator.clipboard.writeText(text);
                }
                return new Promise(function (resolve, reject) {
                    var a = document.createElement('textarea');
                    a.value = text;
                    a.setAttribute('readonly', '');
                    a.style.position = 'fixed';
                    a.style.top = '-1000px';
                    document.body.appendChild(a);
                    a.select();
                    try {
                        var ok = document.execCommand('copy');
                        a.remove();
                        if (ok) { resolve(); } else { reject(new Error('copy failed')); }
                    } catch (e) {
                        a.remove();
                        reject(e);
                    }
                });
            };
        }());
