// Memilih halaman dari URL, lalu memuat HTML, CSS, dan JS miliknya
(function () {
  const views = { '/dashboard': 'dashboard', '/admin': 'admin' };
  const view = views[location.pathname] || 'login';
  const template = document.getElementById('view-' + view);

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = `/assets/css/${view}.css`;

  // Konten baru ditampilkan setelah CSS siap, supaya tidak "berkedip"
  css.onload = () => {
    document.title = template.dataset.title;
    document.getElementById('app').append(template.content.cloneNode(true));

    const script = document.createElement('script');
    script.src = `/assets/js/${view}.js`;
    document.body.append(script);

    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  };
  document.head.append(css);
})();
