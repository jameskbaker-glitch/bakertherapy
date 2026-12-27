// Contact form: preselects the topic from the page the visitor came from,
// and sends the note without leaving the page.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var topic = form.elements.about;
  var button = form.querySelector('button[type="submit"]');

  var from = new URLSearchParams(location.search).get('about');
  Array.prototype.forEach.call(topic.options, function (option) {
    if (from && option.dataset.from === from) option.selected = true;
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var isGroup = /group/i.test(topic.value);
    form.elements._subject.value = isGroup ? 'Group interest inquiry' : 'Website inquiry';
    button.disabled = true;
    status.textContent = 'Sending...';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      if (!response.ok) throw new Error('Form error ' + response.status);
      var done = document.createElement('div');
      done.className = 'sent';
      done.tabIndex = -1;
      done.innerHTML = '<h2>Message received.</h2><p>Thanks for reaching out. I\'ll be in touch within one business day.</p>';
      form.replaceWith(done);
      done.focus();
    }).catch(function () {
      button.disabled = false;
      status.textContent = "Your note didn't send. What you wrote is still here, so please try again in a minute.";
    });
  });
})();
