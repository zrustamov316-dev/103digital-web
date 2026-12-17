(function () {
  // ====== SOZLAMA: o'z botingiz username'ini yozing (@ belgisiz) ======
  var BOT_USERNAME = 'digital103_bot';
  // ===================================================================
  var link = 'https://t.me/t.me/digital103_bot' + BOT_USERNAME + '?start=site';
  var a = document.getElementById('botlink');
  a.href = link;

  var note = document.getElementById('botnote');
  if (BOT_USERNAME === 'digital103_bot') note.textContent = "Eslatma: js/register.js faylida BOT_USERNAME ni o'z botingizga almashtiring.";

  document.getElementById('copybtn').addEventListener('click', function () {
    var b = this;
    (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () {
      b.textContent = 'Nusxalandi';
    }, function () {
      window.prompt('Havolani nusxalang:', link);
    });
    setTimeout(function () { b.textContent = 'Havolani nusxalash'; }, 2000);
  });

  // ---- bot suhbati namunasi ----
  var chat = document.getElementById('chat');
  var script = [
    ['bot', "Assalomu alaykum! 103 Digital botiga xush kelibsiz. Ismingiz va familiyangizni yozing."],
    ['me', 'Aziz Karimov'],
    ['bot', "Rahmat, Aziz! Telefon raqamingizni yuboring."],
    ['me', '+998 90 123 45 67'],
    ['bot', 'Qaysi hududda yashaysiz?'],
    ['me', 'Toshkent shahri'],
    ['ok', "Ro'yxatdan o'tdingiz ✓ Endi chaqiruvda ma'lumotlaringiz avtomatik yuboriladi."]
  ];
  var run = 0;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function add(kind, text) {
    var d = document.createElement('div');
    d.className = 'msg ' + kind;
    d.textContent = text;
    chat.appendChild(d);
    while (chat.children.length > 6) chat.removeChild(chat.firstChild);
    return d;
  }
  async function play() {
    var id = ++run;
    chat.innerHTML = '';
    for (var i = 0; i < script.length; i++) {
      var m = script[i];
      if (m[0] !== 'me') {
        var t = document.createElement('div');
        t.className = 'typing';
        t.innerHTML = '<i></i><i></i><i></i>';
        chat.appendChild(t);
        await sleep(900);
        if (id !== run) return;
        chat.removeChild(t);
      } else {
        await sleep(800);
        if (id !== run) return;
      }
      add(m[0], m[1]);
      await sleep(500);
      if (id !== run) return;
    }
  }
  document.getElementById('replay').addEventListener('click', play);
  play();
})();
