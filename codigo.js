document.documentElement.classList.add('js');

      (function () {
        // --- Copiar correo / teléfono ---
        function copyText(text, btn) {
          function done() {
            var original = btn.getAttribute('data-label') || btn.textContent;
            btn.setAttribute('data-label', original);
            btn.textContent = '¡Copiado!';
            btn.classList.add('copied');
            setTimeout(function () {
              btn.textContent = original;
              btn.classList.remove('copied');
            }, 2000);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
          } else { fallback(); }
          function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); done(); } catch (e) { /* sin portapapeles: el dato sigue visible en pantalla */ }
            document.body.removeChild(ta);
          }
        }
        var copyBtns = document.querySelectorAll('[data-copy]');
        for (var i = 0; i < copyBtns.length; i++) {
          (function (btn) {
            btn.addEventListener('click', function () { copyText(btn.getAttribute('data-copy'), btn); });
          })(copyBtns[i]);
        }

        // --- Filtro de habilidades ---
        var filterBtns = document.querySelectorAll('.filter-btn');
        var groups = document.querySelectorAll('.skill-group');
        for (var j = 0; j < filterBtns.length; j++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var f = btn.getAttribute('data-filter');
              for (var a = 0; a < filterBtns.length; a++) {
                filterBtns[a].setAttribute('aria-pressed', filterBtns[a] === btn ? 'true' : 'false');
              }
              for (var b = 0; b < groups.length; b++) {
                var show = f === 'all' || groups[b].getAttribute('data-group') === f;
                groups[b].classList.toggle('hidden', !show);
              }
            });
          })(filterBtns[j]);
        }

        // --- Navegación activa según la sección visible ---
        var navLinks = document.querySelectorAll('[data-nav]');
        var map = {};
        navLinks.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
        if ('IntersectionObserver' in window) {
          var so = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting && map[e.target.id]) {
                navLinks.forEach(function (l) { l.classList.remove('active'); });
                map[e.target.id].classList.add('active');
              }
            });
          }, { rootMargin: '-40% 0px -55% 0px' });
          ['perfil', 'especialidades', 'experiencia', 'habilidades', 'certificaciones', 'contacto'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) so.observe(el);
          });
        }
      })();
