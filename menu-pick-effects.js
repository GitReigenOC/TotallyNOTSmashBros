        (function () {
            if (window.__menuPickFxInstalled) return;
            window.__menuPickFxInstalled = true;
            const pickSelector = '.ui3-btn, .clean-btn, .hud-btn, .ui3-char, .ui3-stage, .roster-card, button, [role="button"]';
            document.addEventListener('pointerdown', function (ev) {
                const el = ev.target && ev.target.closest ? ev.target.closest(pickSelector) : null;
                if (!el) return;
                // selection pop on the control itself
                el.classList.remove('menu-pick-pop');
                void el.offsetWidth;
                el.classList.add('menu-pick-pop');
                el.addEventListener('animationend', function h() {
                    el.classList.remove('menu-pick-pop');
                    el.removeEventListener('animationend', h);
                });
                // a short burst at the exact press point
                const burst = document.createElement('div');
                burst.className = 'menu-pick-burst';
                const x = (ev.clientX || (el.getBoundingClientRect().left + el.getBoundingClientRect().width / 2));
                const y = (ev.clientY || (el.getBoundingClientRect().top + el.getBoundingClientRect().height / 2));
                burst.style.left = x + 'px';
                burst.style.top = y + 'px';
                let html = '<span class="mp-echo"></span><span class="mp-core"></span><span class="mp-ring"></span><span class="mp-ring r2"></span><span class="mp-slash"></span><span class="mp-slash s2"></span><span class="mp-cross"></span>';
                for (let i = 0; i < 10; i++) {
                    const a = (i / 10) * 360 + (Math.random() * 18 - 9);
                    const d = 30 + Math.random() * 34;
                    html += '<span class="mp-spark" style="--a:' + a + 'deg;--d:' + d + 'px;animation-delay:' + (i % 3) * 14 + 'ms"></span>';
                }
                burst.innerHTML = html;
                document.body.appendChild(burst);
                window.setTimeout(function () { burst.remove(); }, 760);
            }, { capture: true, passive: true });
        })();
    
