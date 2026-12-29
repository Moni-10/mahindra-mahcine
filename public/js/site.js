/* Mohindra Machine - shared page scripts (was inline in every .html page) */
(function () {
var HOME = location.pathname === '/' || location.pathname === '';
var P = HOME ? '' : '/';
function txt(el) { if (!el) return ''; var c = el.cloneNode(true); c.querySelectorAll('.mmw-soon').forEach(function (s) { s.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); }
window.mmwText = txt;
/* Sends an enquiry form (fields: name, cc, mobile, email, company, machine, location, message) to
   /sendmail.php, which emails it to the sales team. On success the visitor goes to /thank-you.
   note: element for messages. Returns a Promise of true/false. */
window.mmwSendEnquiry = function (form, note) {
    var f = form.elements, btn = form.querySelector('[type="submit"]');
    if (form.dataset.sending) return Promise.resolve(false);
    if (!form.querySelector('[name="mmw_contact_url"]')) {
        // spam trap: hidden from people, bots fill it in
        var trap = document.createElement('input');
        trap.type = 'text'; trap.name = 'mmw_contact_url'; trap.tabIndex = -1; trap.autocomplete = 'off';
        trap.setAttribute('aria-hidden', 'true');
        trap.style.cssText = 'position:absolute!important;left:-9999px;width:1px;height:1px;opacity:0';
        form.appendChild(trap);
    }
    var data = new FormData();
    data.append('name', f.name.value.trim());
    data.append('country_code', f.cc ? f.cc.value : '+91');
    data.append('phone', f.mobile.value.trim());
    data.append('email', f.email.value.trim());
    data.append('company', f.company ? f.company.value.trim() : '');
    data.append('product_name', f.machine ? f.machine.value : '');
    data.append('location', f.location ? f.location.value.trim() : '');
    data.append('message', f.message ? f.message.value.trim() : '');
    data.append('product_url', location.origin + location.pathname);
    data.append('mmw_contact_url', f.mmw_contact_url.value);
    form.dataset.sending = '1';
    var label = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...'; }
    if (note) note.textContent = '';
    function fail(msg) {
        delete form.dataset.sending;
        if (btn) { btn.disabled = false; btn.innerHTML = label; }
        if (note) note.textContent = msg || 'Sorry, the enquiry could not be sent. Please call +91 99884 40777 or WhatsApp us.';
        return false;
    }
    return fetch('/sendmail.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return { success: false }; }); })
        .then(function (res) {
            if (!res || !res.success) return fail(res && res.message);
            location.href = '/thank-you';
            return true;
        }, function () { return fail(); });
};

/* ---------- Country code picker with flags ----------
   A browser's own dropdown cannot show pictures, so the list is drawn here. The real
   <select name="cc"> stays in the form (keyboard and form value still use it). */
var MMW_COUNTRIES = { in: 'India', ae: 'UAE', sa: 'Saudi Arabia', np: 'Nepal', bd: 'Bangladesh', lk: 'Sri Lanka', ke: 'Kenya',
    ng: 'Nigeria', za: 'South Africa', eg: 'Egypt', id: 'Indonesia', vn: 'Vietnam', us: 'USA / Canada', gb: 'United Kingdom' };
function mmwFlagUrl(f) { return 'https://flagcdn.com/w40/' + f + '.png'; }
var mmwOpenPanel = null;
function mmwClosePanel() { if (mmwOpenPanel) { mmwOpenPanel.remove(); mmwOpenPanel = null; } }
window.mmwFlagPicker = function (sel) {
    if (!sel || sel.dataset.picker) return;
    sel.dataset.picker = '1';
    var box = sel.parentElement;
    box.classList.add('mmw-ccpick');
    box.addEventListener('click', function (e) {
        e.preventDefault();
        if (mmwOpenPanel && mmwOpenPanel._sel === sel) { mmwClosePanel(); return; }
        mmwClosePanel();
        var panel = document.createElement('div');
        panel.className = 'mmw-ccpanel';
        panel._sel = sel;
        panel.setAttribute('role', 'listbox');
        panel.innerHTML = Array.prototype.map.call(sel.options, function (o, i) {
            var f = o.getAttribute('data-f') || '';
            return '<div class="mmw-ccopt' + (i === sel.selectedIndex ? ' on' : '') + '" role="option" data-i="' + i + '">' +
                (f ? '<img src="' + mmwFlagUrl(f) + '" alt="' + (MMW_COUNTRIES[f] || 'Country') + ' flag" title="' + (MMW_COUNTRIES[f] || 'Country') + ' flag" width="22" height="15">' : '') +
                '<b>' + o.value + '</b><span>' + (MMW_COUNTRIES[f] || '') + '</span></div>';
        }).join('');
        // Inside the popup the list must sit in the modal, else the modal's focus trap and stacking hide it.
        (box.closest('.modal') || document.body).appendChild(panel);
        var r = box.getBoundingClientRect(), h = Math.min(320, panel.scrollHeight);
        var below = window.innerHeight - r.bottom - 8;
        panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - panel.offsetWidth - 8)) + 'px';
        panel.style.top = (below >= h || below >= r.top ? r.bottom + 4 : Math.max(8, r.top - h - 4)) + 'px';
        var on = panel.querySelector('.on'); if (on) panel.scrollTop = on.offsetTop - 60;
        panel.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
        panel.addEventListener('click', function (ev) {
            var opt = ev.target.closest('.mmw-ccopt');
            if (!opt) return;
            sel.selectedIndex = +opt.getAttribute('data-i');
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            mmwClosePanel();
            var mob = sel.form && sel.form.elements.mobile;
            if (mob) { mob.focus(); if (mob.dataset.touched) mmwCheckField(mob); }
        });
        mmwOpenPanel = panel;
    });
};
document.addEventListener('click', function (e) {
    if (mmwOpenPanel && !e.target.closest('.mmw-ccpanel') && !e.target.closest('.mmw-ccpick')) mmwClosePanel();
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') mmwClosePanel(); });
window.addEventListener('resize', mmwClosePanel);
document.addEventListener('scroll', function (e) { if (mmwOpenPanel && !mmwOpenPanel.contains(e.target)) mmwClosePanel(); }, true);
document.querySelectorAll('select[name="cc"]').forEach(window.mmwFlagPicker);

/* ---------- Form checks: name, mobile, email (same rules as sendmail.php) ---------- */
function mmwGibberish(word) {
    var w = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return false;
    return /(.)\1{3,}/.test(w) || /[bcdfghjklmnpqrstvwxz]{5,}/.test(w) || (w.length >= 4 && !/[aeiouy]/.test(w)) || w.length > 22;
}
var MMW_TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmil.com': 'gmail.com', 'gmail.co': 'gmail.com',
    'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gnail.com': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahoo.co': 'yahoo.com',
    'yahooo.com': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'rediffmial.com': 'rediffmail.com' };
var MMW_TEMP_MAIL = ['mailinator.com', 'yopmail.com', 'guerrillamail.com', 'sharklasers.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org',
    'trashmail.com', 'getnada.com', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com', 'mintemail.com', 'emailondeck.com', 'mohmal.com'];
/** Returns an error message for the field, or '' when it is fine. */
function mmwFieldError(el) {
    var v = (el.value || '').trim();
    if (!v) return el.required ? (el.tagName === 'SELECT' ? 'Please select an option.' : 'Please fill this field.') : '';
    if (el.name === 'name') {
        v = v.replace(/\s+/g, ' ');
        if (v.length < 2 || v.length > 60) return 'Name should be 2 to 60 letters.';
        if (!/^[A-Za-z\u00C0-\u024F\u0900-\u097F][A-Za-z\u00C0-\u024F\u0900-\u097F .'\-]*$/.test(v)) return 'Please use letters only in your name.';
        if (v.split(' ').some(mmwGibberish)) return 'Please enter your real name.';
    } else if (el.name === 'mobile') {
        var d = v.replace(/[\s\-()]/g, '');
        if (!/^\+?\d+$/.test(d)) return 'Please use digits only.';
        d = d.replace(/^\+/, '');
        var cc = el.form && el.form.elements.cc ? el.form.elements.cc.value.replace(/\D/g, '') : '91';
        if (cc && d.indexOf(cc) === 0 && d.length > cc.length + 6) d = d.slice(cc.length);
        d = d.replace(/^0+/, '');
        if (cc === '91') { if (!/^[6-9]\d{9}$/.test(d)) return 'Enter a valid 10-digit mobile number (starts with 6, 7, 8 or 9).'; }
        else if (!/^\d{6,14}$/.test(d)) return 'Enter a valid mobile number (6 to 14 digits, without country code).';
        if (/^(\d)\1+$/.test(d) || ['1234567890', '0123456789', '9876543210', '1234567', '12345678', '123456789'].indexOf(d) >= 0) return 'Please enter your real mobile number.';
    } else if (el.name === 'email') {
        v = v.toLowerCase();
        if (v.length > 100 || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(v)) return 'Please enter a valid email address (e.g. name@company.com).';
        var dom = v.split('@')[1];
        if (MMW_TYPOS[dom]) return 'Please check your email. Did you mean ' + v.split('@')[0] + '@' + MMW_TYPOS[dom] + '?';
        if (MMW_TEMP_MAIL.indexOf(dom) >= 0) return 'Please use your regular email (temporary emails are not accepted).';
    }
    return '';
}
function mmwCheckField(el) {
    var msg = mmwFieldError(el);
    el.setCustomValidity(msg);
    var wrap = el.closest('.mmw-field, .mq-f') || el;
    var err = wrap.nextElementSibling && wrap.nextElementSibling.classList.contains('mmw-err') ? wrap.nextElementSibling : null;
    if (msg) {
        if (!err) { err = document.createElement('small'); err.className = 'mmw-err'; err.setAttribute('role', 'alert'); wrap.after(err); }
        err.textContent = msg;
        wrap.classList.add('mmw-bad');
    } else {
        if (err) err.remove();
        wrap.classList.remove('mmw-bad');
    }
    return !msg;
}
window.mmwCheckField = mmwCheckField;
var MMW_FORMS = 'form#mqForm, form#quoteForm, form#pdForm, form.mmw-form';
function mmwFormField(el) { return el && el.form && el.form.matches(MMW_FORMS) && el.name && el.name !== 'cc' && el.name !== 'mmw_contact_url'; }
// Check a field when the visitor leaves it; once checked, re-check as they type so the message clears when fixed.
document.addEventListener('focusout', function (e) {
    var el = e.target;
    if (!mmwFormField(el) || !(el.value || '').trim() && !el.dataset.touched) return;
    el.dataset.touched = '1';
    mmwCheckField(el);
});
document.addEventListener('input', function (e) {
    var el = e.target;
    if (!mmwFormField(el)) return;
    if (el.name === 'mobile') {
        var clean = el.value.replace(/[^\d\s+\-()]/g, '');
        if (clean !== el.value) el.value = clean;
    }
    if (el.dataset.touched) mmwCheckField(el);
});
document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'cc' && el.form && el.form.elements.mobile && el.form.elements.mobile.dataset.touched) mmwCheckField(el.form.elements.mobile);
    else if (mmwFormField(el) && el.tagName === 'SELECT') { el.dataset.touched = '1'; mmwCheckField(el); }
});
// On submit (runs before each form's own handler): check every field and show all messages.
document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches(MMW_FORMS)) return;
    var first = null;
    Array.prototype.forEach.call(form.elements, function (el) {
        if (!mmwFormField(el) || el.type === 'submit' || el.type === 'button' || el.type === 'hidden') return;
        el.dataset.touched = '1';
        if (!mmwCheckField(el) && !first) first = el;
    });
    if (first) setTimeout(function () { first.focus(); }, 0);
}, true);
        (function () {
            // Quote form -> emails the enquiry (sendmail.php)
            var cc = document.getElementById('ccSelect'), flag = document.getElementById('ccFlag');
            if (cc) cc.addEventListener('change', function () {
                flag.src = 'https://flagcdn.com/w40/' + cc.options[cc.selectedIndex].getAttribute('data-f') + '.png';
            });
            var qf = document.getElementById('quoteForm');
            if (qf) qf.addEventListener('submit', function (e) {
                e.preventDefault();
                var note = document.getElementById('formNote');
                if (!qf.checkValidity()) {
                    qf.classList.add('was-validated');
                    note.textContent = 'Please fill all required (*) fields correctly.';
                    return;
                }
                window.mmwSendEnquiry(qf, note);
            });
            // Hero: sync thumbnails with slides
            var hc = document.getElementById('carouselId');
            if (hc) hc.addEventListener('slide.bs.carousel', function (e) {
                var th = document.querySelectorAll('.hx-thumb');
                th.forEach(function (t, i) { t.classList.toggle('active', i === e.to); });
                var row = document.querySelector('.hx-thumbs'), t = th[e.to];
                if (row && t) row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
            });
            // Other slides' photos load after the page, one slide ahead, so they are ready when shown
            if (hc) {
                var slides = hc.querySelectorAll('.carousel-item');
                var ahead = function (i) { slides[i % slides.length].querySelectorAll('img').forEach(function (m) { m.loading = 'eager'; }); };
                setTimeout(function () { ahead(1); }, 2500);
                hc.addEventListener('slide.bs.carousel', function (e) { ahead(e.to); ahead(e.to + 1); });
            }
            // Machine links -> pre-select that machine in the quote form
            document.addEventListener('click', function (e) {
                var a = e.target.closest('a[href="#quote"], a[href="/#quote"]');
                if (!a) return;
                var name = txt(a.querySelector('span')) ||
                    (a.closest('.carousel-item') ? a.closest('.carousel-item').querySelector('.hx-frame img').alt : '') ||
                    (a.closest('li') ? a.textContent : '');
                var sel = document.querySelector('#quoteForm select[name="machine"]');
                if (!sel || !name) return;
                var key = name.trim().toLowerCase().replace(/&/g, 'and').split(' ')[0];
                for (var i = 0; i < sel.options.length; i++) {
                    if (sel.options[i].value && sel.options[i].text.toLowerCase().indexOf(key) === 0) { sel.selectedIndex = i; break; }
                }
            });
            // Exhibition photos carousel
            if (window.jQuery && jQuery.fn.owlCarousel) {
                var exo = jQuery('.ex-photos').owlCarousel({
                    rewind: true, loop: false, margin: 16, dots: false, nav: false, autoplay: true, autoplayTimeout: 3500,
                    autoplayHoverPause: true, smartSpeed: 700,
                    responsive: { 0: { items: 1 }, 576: { items: 2 }, 992: { items: 3 }, 1200: { items: 4 } }
                });
                jQuery('.ex-prev').on('click', function () { exo.trigger('prev.owl.carousel'); });
                jQuery('.ex-next').on('click', function () { exo.trigger('next.owl.carousel'); });
            }
            // ---------- Search ----------
            var sx = document.getElementById('mmwSearch'), si = document.getElementById('mmwSearchInput'),
                sr = document.getElementById('mmwSearchResults'), sh = document.getElementById('mmwSearchHint');
            var idx = [];
            document.querySelectorAll('.mmw-pitem').forEach(function (a) {
                var im = a.querySelector('img');
                idx.push({ t: txt(a.querySelector('span')), k: 'Machine', h: a.getAttribute('href'), img: im.getAttribute('src'), m: im.getAttribute('data-m') });
            });
            [['About Us', 'Company', '/about', 'fa-info-circle', 'about company mohindra machine delhi'],
            ['Our Machines', 'Page', '/our-machines', 'fa-cogs', 'products machines rotogravure lamination coating slitting flexographic paper bag embossing rewinding tissue pouch'],
            ['Exhibitions & Events', 'Section', '/exhibition-events', 'fa-calendar-alt', 'exhibition events expo pharmatech chandigarh trade show photos video'],
            ['Industries We Serve', 'Section', P + '#industries', 'fa-industry', 'industries packaging pharma food fmcg paper tissue labels tapes'],
            ['Machine Videos', 'Section', P + '#videos', 'fa-video', 'videos youtube machine running demo'],
            ['How We Work', 'Section', P + '#process', 'fa-tasks', 'process installation design quotation manufacturing support'],
            ['Request a Quote', 'Form', P + '#quote', 'fa-file-signature', 'quote enquiry price form contact'],
            ['Our Gallery', 'Page', '/gallery', 'fa-images', 'gallery photos images'],
            ['Contact Us', 'Page', '/contact', 'fa-phone-alt', 'contact phone email whatsapp address']
            ].forEach(function (x) { idx.push({ t: x[0], k: x[1], h: x[2], ic: x[3], kw: x[4] }); });
            function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
            function render(q) {
                q = (q || '').trim().toLowerCase();
                var words = q.split(/\s+/).filter(Boolean);
                var list = !words.length ? idx.filter(function (x) { return x.k === 'Machine'; }).slice(0, 6) :
                    idx.filter(function (x) {
                        var hay = (x.t + ' ' + x.k + ' ' + (x.kw || '')).toLowerCase();
                        return words.every(function (w) { return hay.indexOf(w) > -1; });
                    });
                sh.textContent = !words.length ? 'Popular machines' : (list.length ? list.length + ' result' + (list.length > 1 ? 's' : '') : '');
                sr.innerHTML = list.length ? list.map(function (x) {
                    var media = x.img ? '<img loading="lazy" src="' + x.img + '" alt="' + esc(x.t) + '" title="' + esc(x.t) + '">' : '<span class="ic"><i class="fas ' + x.ic + '"></i></span>';
                    return '<a href="' + x.h + '" class="mmw-sr" title="' + esc(x.t) + '">' + media + '<span>' + esc(x.t) + '</span><small>' + x.k + '</small><i class="fas fa-arrow-right"></i></a>';
                }).join('') : '<div class="mmw-sr-empty"><i class="fas fa-search"></i><p>No results for "<b>' + esc(q) + '</b>"</p><a href="' + P + '#quote" class="mmw-sr-cta">Ask us on the quote form</a></div>';
            }
            function openSearch() { sx.classList.add('open'); sx.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; render(si.value); setTimeout(function () { si.focus(); }, 50); }
            function closeSearch() { sx.classList.remove('open'); sx.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
            document.getElementById('mmwSearchOpen').addEventListener('click', openSearch);
            document.getElementById('mmwSearchClose').addEventListener('click', closeSearch);
            sx.addEventListener('click', function (e) { if (e.target === sx) closeSearch(); if (e.target.closest('.mmw-sr, .mmw-sr-cta')) closeSearch(); });
            si.addEventListener('input', function () { render(si.value); });
            si.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = sr.querySelector('.mmw-sr'); if (f) f.click(); } });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && sx.classList.contains('open')) closeSearch();
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
            });

            // ---------- Translate (Google Translate) ----------
            function getLang() { var m = document.cookie.match(/googtrans=\/[^\/]+\/([^;]+)/); return m ? decodeURIComponent(m[1]) : 'en'; }
            function setLang(code) {
                var host = location.hostname;
                if (code === 'en') {
                    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                    if (host) document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + host;
                    if (host && host.indexOf('.') > -1) document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + host.replace(/^www\./, '');
                } else {
                    document.cookie = 'googtrans=/en/' + code + '; path=/';
                }
                location.reload();
            }
            var cur = getLang(), langLink = document.querySelector('.mmw-lang [data-lang="' + cur + '"]');
            if (langLink) {
                document.querySelector('.mmw-lang-label').textContent = langLink.textContent.replace(/\s*\(.*\)/, '');
                langLink.classList.add('active');
            }
            var ml = document.getElementById('mmwLangMobile'); if (ml) ml.value = cur;
            document.querySelectorAll('.mmw-lang [data-lang]').forEach(function (a) {
                a.addEventListener('click', function (e) { e.preventDefault(); setLang(a.getAttribute('data-lang')); });
            });
            if (ml) ml.addEventListener('change', function () { setLang(ml.value); });

            // close mobile menu after tapping a link
            document.querySelectorAll('#navbarCollapse a.dropdown-item, #navbarCollapse > .navbar-nav > a.nav-link').forEach(function (a) {
                a.addEventListener('click', function () {
                    var c = document.getElementById('navbarCollapse');
                    if (c.classList.contains('show')) (bootstrap.Collapse.getInstance(c) || new bootstrap.Collapse(c, { toggle: false })).hide();
                });
            });
        })();
        /* Counter: count up when visible */
        (function () {
            var nums = document.querySelectorAll('.cn-num');
            if (!nums.length) return;
            function run(el) {
                var end = +el.dataset.count, t0 = null, dur = 1800;
                function step(ts) {
                    if (!t0) t0 = ts;
                    var p = Math.min((ts - t0) / dur, 1), v = Math.floor(end * (1 - Math.pow(1 - p, 3)));
                    el.textContent = v.toLocaleString('en-IN');
                    if (p < 1) requestAnimationFrame(step); else el.textContent = end.toLocaleString('en-IN');
                }
                requestAnimationFrame(step);
            }
            if (!('IntersectionObserver' in window)) { nums.forEach(function (n) { n.textContent = (+n.dataset.count).toLocaleString('en-IN'); }); return; }
            var io = new IntersectionObserver(function (es) {
                es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
            }, { threshold: .4 });
            nums.forEach(function (n) { io.observe(n); });
        })();
        /* Video thumbnails: swap in the YouTube player on click */
        document.addEventListener('click', function (e) {
            var b = e.target.closest('.yv-play');
            if (!b) return;
            var f = document.createElement('iframe');
            f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
            f.title = b.getAttribute('aria-label');
            f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            f.referrerPolicy = 'strict-origin-when-cross-origin';
            f.setAttribute('allowfullscreen', '');
            if (window.jQuery) jQuery(b).closest('.owl-carousel').trigger('stop.owl.autoplay');
            b.replaceWith(f);
        });
        /* Industries + videos sliders */
        (function ($) {
            if (!$ || !$.fn.owlCarousel) return;
            function make(sel, prev, next, opts) {
                var $c = $(sel);
                if (!$c.length) return;
                $c.owlCarousel($.extend({ margin: 24, dots: true, nav: false, autoplay: true, autoplayTimeout: 3500, autoplayHoverPause: true, smartSpeed: 700 }, opts));
                $(prev).on('click', function () { $c.trigger('prev.owl.carousel'); });
                $(next).on('click', function () { $c.trigger('next.owl.carousel'); });
            }
            make('.in-carousel', '.in-prev', '.in-next', { loop: true, responsive: { 0: { items: 1 }, 576: { items: 2 }, 992: { items: 3 }, 1200: { items: 4 } } });
            make('.yv-carousel', '.yv-prev', '.yv-next', { rewind: true, autoplayTimeout: 5000, responsive: { 0: { items: 1 }, 768: { items: 2 }, 1200: { items: 3 } } });
        })(window.jQuery);
        /* Gallery playlists: swap in YouTube's own player (full controls, next/previous, full screen) on click */
        document.querySelectorAll('button.gv-frame').forEach(function (b) {
            b.addEventListener('click', function () {
                var w = document.createElement('div'); w.className = 'gv-frame gv-live';
                var f = document.createElement('iframe');
                f.src = 'https://www.youtube-nocookie.com/embed/videoseries?list=' + b.dataset.list + '&autoplay=1&rel=0&playsinline=1';
                f.title = b.getAttribute('aria-label');
                f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                f.referrerPolicy = 'strict-origin-when-cross-origin';
                f.setAttribute('allowfullscreen', '');
                w.appendChild(f);
                b.replaceWith(w);
            });
        });
        (function () {
            var n = parseInt(new URLSearchParams(location.search).get('machine'), 10);
            var sel = document.getElementById('qMachine');
            if (sel && n > 0 && n < sel.options.length) sel.selectedIndex = n;
        })();
    // Exhibition page: "View Photos" opens the first photo in the lightbox
    document.querySelectorAll('[data-click]').forEach(function (a) {
        a.addEventListener('click', function (e) { e.preventDefault(); var t = document.querySelector(a.getAttribute('data-click')); if (t) t.click(); });
    });
    // Hero carousel: Bootstrap only auto-starts data-bs-ride carousels on window load, which has
    // already fired by the time these scripts run, so start them here.
    if (window.bootstrap && bootstrap.Carousel) document.querySelectorAll('[data-bs-ride="carousel"]').forEach(function (el) {
        (bootstrap.Carousel.getInstance(el) || new bootstrap.Carousel(el)).cycle();
    });
    // ---------- Machine product pages ----------
    (function () {
        // photo gallery: thumbnails + arrows (photos, a sample image and the YouTube video)
        document.querySelectorAll('.pd-gallery').forEach(function (g) {
            var box = g.querySelector('.pd-main'), main = box.querySelector('img'), thumbs = [].slice.call(g.querySelectorAll('.pd-thumb')), cur = 0;
            if (!thumbs.length) return;
            function stopVideo() { var f = box.querySelector('iframe'); if (f) f.remove(); main.style.visibility = ''; }
            function show(i, play) {
                cur = (i + thumbs.length) % thumbs.length;
                var t = thumbs[cur];
                thumbs.forEach(function (x, k) { x.classList.toggle('active', k === cur); });
                stopVideo();
                main.classList.add('pd-fade');
                setTimeout(function () {
                    main.src = t.getAttribute('data-src'); main.classList.remove('pd-fade');
                    box.style.setProperty('--pd-bg', 'url("' + main.src + '")');
                    if (t.getAttribute('data-type') === 'yt' && play) {
                        var id = t.getAttribute('data-yt'), list = t.getAttribute('data-list'), f = document.createElement('iframe');
                        f.src = 'https://www.youtube-nocookie.com/embed/' + (id ? id + '?' : 'videoseries?list=' + list + '&') + 'autoplay=1&rel=0&playsinline=1';
                        f.title = t.getAttribute('title');
                        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                        f.setAttribute('allowfullscreen', '');
                        f.className = 'pd-main-video';
                        box.appendChild(f); main.style.visibility = 'hidden';
                    }
                }, 150);
            }
            // keep the active thumbnail visible in the one-row strip (scrolls the strip only, not the page)
            var strip = g.querySelector('.pd-thumbs');
            function reveal() {
                var t = thumbs[cur], l = t.offsetLeft - strip.offsetLeft;
                if (l < strip.scrollLeft || l + t.offsetWidth > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = l;
            }
            var go = show;
            show = function (i, play) { go(i, play); reveal(); };
            // on click, also bring the big image into view if it is scrolled off the top (e.g. on mobile)
            thumbs.forEach(function (t, k) { t.addEventListener('click', function () {
                show(k, true); restart();
                if (box.getBoundingClientRect().top < 90) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }); });
            g.querySelector('.pd-prev').addEventListener('click', function () { show(cur - 1, true); restart(); });
            g.querySelector('.pd-next').addEventListener('click', function () { show(cur + 1, true); restart(); });
            var tp = g.querySelector('.pd-t-prev'), tn = g.querySelector('.pd-t-next');
            if (tp) tp.addEventListener('click', function () { strip.scrollLeft -= strip.clientWidth; restart(); });
            if (tn) tn.addEventListener('click', function () { strip.scrollLeft += strip.clientWidth; restart(); });
            // auto slide every 4s: pauses on hover, skips videos, stops while a video is playing
            var timer = null, hover = false;
            function tick() {
                if (hover || box.querySelector('iframe')) return;
                var n = cur;
                do { n = (n + 1) % thumbs.length; } while (thumbs[n].getAttribute('data-type') === 'yt' && n !== cur);
                show(n, false);
            }
            function restart() { clearInterval(timer); timer = setInterval(tick, 4000); }
            g.addEventListener('mouseenter', function () { hover = true; });
            g.addEventListener('mouseleave', function () { hover = false; });
            restart();
        });
        // video slider: auto slides every 5s (paused on hover), prev/next + dots.
        // YouTube loads only when a video is clicked (keeps the page fast); sliding stops once one plays.
        document.querySelectorAll('.pd-vslider').forEach(function (sl) {
            var vids = [].slice.call(sl.querySelectorAll('.pd-video')), dots = [].slice.call(sl.querySelectorAll('.pd-vdots button'));
            var cur = 0, timer = null, playing = false;
            var cache = vids.map(function (b) { return b.innerHTML; });
            function reset(b, k) { if (b.querySelector('iframe')) { b.innerHTML = cache[k]; b.style.cursor = ''; } }
            function show(i) {
                vids.forEach(reset);
                playing = false;
                cur = (i + vids.length) % vids.length;
                vids.forEach(function (b, k) {
                    var on = k === cur;
                    b.classList.toggle('active', on);
                    if (on) { b.removeAttribute('aria-hidden'); b.removeAttribute('tabindex'); }
                    else { b.setAttribute('aria-hidden', 'true'); b.setAttribute('tabindex', '-1'); }
                });
                dots.forEach(function (d, k) { d.classList.toggle('active', k === cur); });
            }
            function stop() { clearInterval(timer); timer = null; }
            function start() { stop(); if (vids.length > 1 && !playing) timer = setInterval(function () { show(cur + 1); }, 5000); }
            vids.forEach(function (b) {
                b.addEventListener('click', function () {
                    if (b.querySelector('iframe')) return;
                    var id = b.getAttribute('data-yt'), list = b.getAttribute('data-list');
                    var f = document.createElement('iframe');
                    f.src = 'https://www.youtube-nocookie.com/embed/' + (id ? id + '?' : 'videoseries?list=' + list + '&') + 'autoplay=1&rel=0&playsinline=1';
                    f.title = b.getAttribute('aria-label');
                    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                    f.setAttribute('allowfullscreen', '');
                    b.innerHTML = ''; b.appendChild(f); b.style.cursor = 'default';
                    playing = true; stop();
                });
            });
            var prev = sl.querySelector('.pd-v-prev'), next = sl.querySelector('.pd-v-next');
            if (prev) prev.addEventListener('click', function () { show(cur - 1); start(); });
            if (next) next.addEventListener('click', function () { show(cur + 1); start(); });
            dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); start(); }); });
            sl.addEventListener('mouseenter', stop);
            sl.addEventListener('mouseleave', start);
            start();
        });
        // sample images slider
        if (window.jQuery && jQuery.fn.owlCarousel) {
            var $s = jQuery('.pd-samples');
            if ($s.length) {
                var duo = $s.closest('.pd-duo-2').length > 0; // beside the video: 2 photos at a time
                $s.owlCarousel({ margin: 16, dots: !duo, nav: false, rewind: true, autoplay: true, autoplayTimeout: 3500, autoplayHoverPause: true, smartSpeed: 600,
                    responsive: duo ? { 0: { items: 2 }, 768: { items: 3 }, 992: { items: 2 } }
                        : { 0: { items: 2 }, 768: { items: 3 }, 992: { items: 4 }, 1200: { items: 5 } } });
                // measure again once fonts/images have settled
                [300, 1200].forEach(function (t) { setTimeout(function () { $s.trigger('refresh.owl.carousel'); }, t); });
                if (document.readyState !== 'complete') jQuery(window).on('load', function () { $s.trigger('refresh.owl.carousel'); });
                jQuery('.pd-s-prev').on('click', function () { $s.trigger('prev.owl.carousel'); });
                jQuery('.pd-s-next').on('click', function () { $s.trigger('next.owl.carousel'); });
            }
        }
        // enquiry form -> emails the enquiry (same fields as the enquiry popup)
        var pf = document.getElementById('pdForm');
        if (pf) {
            var pcc = pf.elements.cc, pflag = pf.querySelector('.pd-flag');
            pcc.addEventListener('change', function () { pflag.src = 'https://flagcdn.com/w40/' + pcc.options[pcc.selectedIndex].getAttribute('data-f') + '.png'; });
            pf.addEventListener('submit', function (e) {
                e.preventDefault();
                var note = pf.querySelector('.pd-note');
                if (!pf.checkValidity()) {
                    pf.classList.add('was-validated');
                    note.textContent = 'Please fill all required (*) fields correctly.';
                    var bad = pf.querySelector(':invalid'); if (bad) bad.focus();
                    return;
                }
                window.mmwSendEnquiry(pf, note);
            });
        }
    })();
})();

/* Content protection: no right-click menu, text selection, copying, image dragging/saving
   or view-source / save / print shortcuts. Form fields, phone numbers and e-mail stay usable. */
(function () {
    var free = 'input, textarea, select, [contenteditable], a[href^="tel:"], a[href^="mailto:"]';
    function allowed(t) { return t && t.closest && t.closest(free); }
    document.addEventListener('contextmenu', function (e) { if (!allowed(e.target)) e.preventDefault(); });
    document.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG' || !allowed(e.target)) e.preventDefault(); });
    ['copy', 'cut'].forEach(function (ev) {
        document.addEventListener(ev, function (e) { if (!allowed(e.target)) e.preventDefault(); });
    });
    document.addEventListener('keydown', function (e) {
        var k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey;
        if (e.key === 'F12' ||
            (c && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) ||
            (c && (k === 'u' || k === 's' || k === 'p')) ||
            (c && (k === 'c' || k === 'x' || k === 'a') && !allowed(e.target))) {
            e.preventDefault();
        }
    });
})();
