(function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        burger.classList.remove('open');
      }
    });
  }

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Contact form -> opens WhatsApp with the message pre-filled
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var text = 'Hi Wasif, I would like to discuss a project.\n\n' +
        'Name: ' + (d.get('name') || '') + '\n' +
        'Project type: ' + (d.get('type') || '') + '\n' +
        'Details: ' + (d.get('message') || '');
      window.open('https://wa.me/923322100970?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    var mail = document.getElementById('send-email');
    if (mail) {
      mail.addEventListener('click', function () {
        var d = new FormData(form);
        var body = 'Name: ' + (d.get('name') || '') + '\nProject type: ' + (d.get('type') || '') + '\n\n' + (d.get('message') || '');
        window.location.href = 'mailto:mw159214@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + (d.get('name') || 'website')) + '&body=' + encodeURIComponent(body);
      });
    }
  }
})();
