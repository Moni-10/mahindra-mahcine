(function ($) {
    "use strict";

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });



    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-arrow-left"></i>',
            '<i class="fas fa-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });

    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    }); 

})(jQuery);


// Desktop: "Our Machines" opens on hover, so a click goes to the products page
document.querySelectorAll('.navbar .dropdown-toggle[href="/our-machines"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
        if (window.innerWidth >= 992) { e.preventDefault(); e.stopPropagation(); window.location.href = a.getAttribute('href'); }
    });
});

/* Enquiry social sidebar: open by default on wide screens (remembers if the visitor closed it), closed on smaller screens */
(function () {
    var dock = document.getElementById('mmwDock');
    if (!dock) return;
    var tab = dock.querySelector('.msd-tab');
    var desk = window.matchMedia('(min-width: 992px)');
    var wide = window.matchMedia('(min-width: 1280px)');
    function set(open) {
        dock.classList.toggle('is-open', open);
        tab.setAttribute('aria-expanded', open ? 'true' : 'false');
        tab.title = open ? 'Hide' : 'Enquire with us';
    }
    function saved() { try { return localStorage.getItem('mmwDock'); } catch (e) { return null; } }
    function init() { var v = saved(); set(desk.matches && (v === 'open' || (wide.matches && v !== 'closed'))); }
    init();
    if (desk.addEventListener) { desk.addEventListener('change', init); wide.addEventListener('change', init); }
    tab.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = !dock.classList.contains('is-open');
        set(open);
        if (desk.matches) { try { localStorage.setItem('mmwDock', open ? 'open' : 'closed'); } catch (err) {} }
    });
    document.addEventListener('click', function (e) {
        if (!desk.matches && dock.classList.contains('is-open') && !dock.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !desk.matches && dock.classList.contains('is-open')) { set(false); tab.focus(); }
    });
})();

/* ===== "Enquiry Now" modal (all pages) =====
   Opens from .js-enquiry buttons, footer product links and the search "quote" link.
   Machine list + photos come from the header products menu; the enquiry is emailed (sendmail.php). */
(function () {
    if (!window.bootstrap || !bootstrap.Modal) return;
    var machines = [];
    document.querySelectorAll('.mmw-mega .mmw-pitem').forEach(function (a) {
        var sp = a.querySelector('span'), im = a.querySelector('img');
        if (sp && im) machines.push({ name: (window.mmwText ? window.mmwText(sp) : sp.textContent.trim()), img: im.getAttribute('src').replace('/sm/', '/md/') });
    });
    if (!machines.length) return;
    var codes = [['+91', 'in'], ['+971', 'ae'], ['+966', 'sa'], ['+977', 'np'], ['+880', 'bd'], ['+94', 'lk'], ['+254', 'ke'], ['+234', 'ng'], ['+27', 'za'], ['+20', 'eg'], ['+62', 'id'], ['+84', 'vn'], ['+1', 'us'], ['+44', 'gb']];
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    var html =
        '<div class="modal fade mq-modal" id="mmwEnquiry" tabindex="-1" aria-labelledby="mqTitle" aria-hidden="true">' +
        '<div class="modal-dialog modal-dialog-centered"><div class="modal-content">' +
        '<button type="button" class="mq-close" data-bs-dismiss="modal" aria-label="Close"><i class="fas fa-times"></i></button>' +
        '<div class="mq-grid">' +
        '<div class="mq-form-side">' +
        '<div class="mq-mhead"><span>Mohindra Machine &middot; 40+ Years</span><h3>Get a Quick <b>Machine Enquiry</b></h3></div>' +
        '<form id="mqForm" class="mq-form" novalidate>' +
        '<div class="mq-f"><i class="fas fa-user"></i><input id="mqName" name="name" type="text" placeholder="Full Name *" autocomplete="name" required></div>' +
        '<div class="mq-f mq-phone"><div class="mq-cc"><img id="mqFlag" loading="lazy" src="https://flagcdn.com/w40/in.png" alt="Country flag" title="Country flag" width="22" height="15"><select id="mqCc" name="cc" aria-label="Country code">' +
        codes.map(function (c, i) { return '<option value="' + c[0] + '" data-f="' + c[1] + '"' + (i ? '' : ' selected') + '>' + c[0] + '</option>'; }).join('') +
        '</select><i class="fas fa-chevron-down"></i></div><input id="mqMobile" name="mobile" type="tel" inputmode="tel" placeholder="Mobile Number *" pattern="[0-9 ]{6,15}" autocomplete="tel-national" required></div>' +
        '<div class="mq-f"><i class="fas fa-envelope"></i><input id="mqEmail" name="email" type="email" placeholder="Email ID *" autocomplete="email" required></div>' +
        '<div class="mq-f"><i class="fas fa-building"></i><input id="mqCompany" name="company" type="text" placeholder="Company Name" autocomplete="organization"></div>' +
        '<div class="mq-f mq-sel"><i class="fas fa-cogs"></i><select id="mqMachine" name="machine" aria-label="Machine"><option value="" selected>Select Machine</option>' +
        machines.map(function (m) { return '<option>' + esc(m.name) + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="mq-f"><i class="fas fa-map-marker-alt"></i><input id="mqLoc" name="location" type="text" placeholder="Location (City, Country)"></div>' +
        '<div class="mq-f mq-area"><i class="far fa-comment-dots"></i><textarea id="mqMsg" name="message" rows="3" placeholder="Message (material, web width, speed, colours...)"></textarea></div>' +
        '<button type="submit" class="mq-submit"><i class="fas fa-paper-plane me-2"></i>Submit Enquiry</button>' +
        '<p class="mq-note" id="mqNote" role="alert"></p>' +
        '<p class="mq-alt">Prefer to talk? <a href="tel:+919988440777" title="Call Us"><i class="fas fa-phone-alt"></i> +91 99884 40777</a><span class="mq-alt-sep">|</span><a href="mailto:info@mohindraroto.com?subject=Machine%20Enquiry" title="Email Us"><i class="fas fa-envelope"></i> info@mohindraroto.com</a></p>' +
        '</form>' +
        '<div class="mq-done" id="mqDone" hidden><span class="mq-done-ico"><i class="fas fa-check"></i></span><h4>Thank you!</h4>' +
        '<p>Your enquiry has been sent. Our team will get back to you shortly.</p>' +
        '<button type="button" class="mq-submit" id="mqAgain">Send another enquiry</button></div>' +
        '</div>' +
        '<div class="mq-art">' +
        '<img class="mq-logo" loading="lazy" src="/images/logo-sm.webp" alt="Mohindra Machine" title="Mohindra Machine">' +
        '<span class="mq-eyebrow">Mohindra Machine</span>' +
        '<h2 id="mqTitle">Get a Quick <b>Machine Enquiry</b></h2>' +
        '<p>Share your requirements and our team will get back to you shortly.</p>' +
        '<figure class="mq-fig"><img id="mqImg" loading="lazy" src="' + esc(machines[0].img) + '" alt="' + esc(machines[0].name) + '" title="' + esc(machines[0].name) + '"><figcaption id="mqCap">' + esc(machines[0].name) + '</figcaption></figure>' +
        '<ul class="mq-badges"><li><i class="fas fa-award"></i>40+ Years Experience</li><li><i class="fas fa-clock"></i>Reply in 24 hrs</li><li><i class="fas fa-industry"></i>Built in New Delhi</li><li><i class="fas fa-globe-asia"></i>Export support</li></ul>' +
        '</div>' +
        '</div></div></div></div>';
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    var el = wrap.firstChild;
    document.body.appendChild(el);
    var modal = new bootstrap.Modal(el);
    var form = el.querySelector('#mqForm'), done = el.querySelector('#mqDone'), note = el.querySelector('#mqNote');
    var sel = el.querySelector('#mqMachine'), img = el.querySelector('#mqImg'), cap = el.querySelector('#mqCap');

    function words(t) {
        return t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z ]/g, ' ').split(/\s+/)
            .filter(function (w) { return w && ['machine', 'machines', 'and', 'making', 'the', 'for'].indexOf(w) < 0; });
    }
    function bestMatch(name) {
        var q = words(name), best = -1, score = 0;
        if (!q.length) return -1;
        machines.forEach(function (m, i) {
            var w = words(m.name), s = 0;
            q.forEach(function (x) { if (w.indexOf(x) >= 0) s++; });
            if (s && w[0] === q[0]) s += .5;
            if (s) s -= Math.abs(w.length - q.length) * .01;
            if (s > score) { score = s; best = i; }
        });
        return best;
    }
    function showMachine(i) {
        var m = machines[i] || machines[0];
        img.classList.remove('mq-swap'); void img.offsetWidth; img.classList.add('mq-swap');
        img.src = m.img; img.alt = img.title = m.name; cap.textContent = m.name;
    }
    sel.addEventListener('change', function () { showMachine(sel.selectedIndex - 1); });
    // Load every machine photo once the popup opens, so the photo changes instantly on select.
    var preloaded = false;
    el.addEventListener('show.bs.modal', function () {
        img.loading = 'eager';
        if (preloaded) return;
        preloaded = true;
        machines.forEach(function (m) { var p = new Image(); p.src = m.img; });
    });
    var cc = el.querySelector('#mqCc'), flag = el.querySelector('#mqFlag');
    cc.addEventListener('change', function () { flag.src = 'https://flagcdn.com/w40/' + cc.options[cc.selectedIndex].getAttribute('data-f') + '.png'; });
    if (window.mmwFlagPicker) window.mmwFlagPicker(cc);

    function open(machineName) {
        form.hidden = false; done.hidden = true; note.textContent = ''; form.classList.remove('was-validated');
        var i = machineName ? bestMatch(machineName) : -1;
        if (i >= 0) { sel.selectedIndex = i + 1; showMachine(i); }
        modal.show();
    }
    window.mmwOpenEnquiry = open;
    el.addEventListener('shown.bs.modal', function () { var f = el.querySelector('#mqName'); if (f && !form.hidden) f.focus(); });

    document.addEventListener('click', function (e) {
        var a = e.target.closest('.js-enquiry, .f2-products a[href$="#quote"], .mmw-sr-cta, a[href^="mailto:"]');
        if (!a || a.closest('#mmwEnquiry')) return;
        e.preventDefault();
        e.stopPropagation();
        var name = a.getAttribute('data-machine') || (a.closest('.f2-products') ? a.textContent : '');
        var search = document.getElementById('mmwSearchClose');
        if (search && a.closest('#mmwSearch')) search.click();
        open(name);
    }, true);

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            note.textContent = 'Please fill all required (*) fields correctly.';
            var bad = form.querySelector(':invalid'); if (bad) bad.focus();
            return;
        }
        window.mmwSendEnquiry(form, note);
    });
    el.querySelector('#mqAgain').addEventListener('click', function () { form.hidden = false; done.hidden = true; el.querySelector('#mqName').focus(); });
})();
