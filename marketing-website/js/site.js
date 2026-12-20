/* Mobile navigation: the menu button opens and closes the link list. */
(function () {
    var navbar = document.querySelector('.navbar');
    var toggle = document.querySelector('.nav-toggle');
    if (!navbar || !toggle) return;

    function setOpen(open) {
        navbar.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
        setOpen(!navbar.classList.contains('open'));
    });

    // Close after choosing a link, on Escape, on a tap outside, or when the
    // window grows back to the desktop layout.
    navbar.addEventListener('click', function (event) {
        if (event.target.closest('.nav-links a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navbar.classList.contains('open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener('click', function (event) {
        if (!navbar.contains(event.target)) setOpen(false);
    });

    window.matchMedia('(min-width: 861px)').addEventListener('change', function (event) {
        if (event.matches) setOpen(false);
    });
})();
