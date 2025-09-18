// Kelime listeleri ve bilgi kartları
const WORDS = {
  flowers: {
    easy: [
      { word: 'gül', info: '🌹 Gül: Sevginin ve tutkunun simgesidir.' },
      { word: 'lale', info: '🌷 Lale: Zarafeti ve güzelliği temsil eder.' },
      { word: 'iris', info: '🌸 İris: Umudu ve inancı simgeler.' },
      { word: 'sümbül', info: '🌺 Sümbül: Baharın müjdecisidir.' },
      { word: 'papatya', info: '🌼 Papatya: Saflığı ve masumiyeti simgeler.' },
      { word: 'zambak', info: '🌻 Zambak: Temizliği ve saflığı simgeler.' },
      { word: 'çiğdem', info: '🌱 Çiğdem: İlkbaharın habercisidir.' },
      { word: 'kardelen', info: '❄️ Kardelen: Zorluğa karşı direnci simgeler.' },
      { word: 'mine', info: '🌿 Mine: Renkli ve dayanıklı bir çiçektir.' }
    ],
    medium: [
      { word: 'orkide', info: '🪷 Orkide: Asaletin ve zarafetin sembolüdür.' },
      { word: 'şebboy', info: '🌸 Şebboy: Hoş kokusu ile bilinir.' },
      { word: 'menekşe', info: '🟣 Menekşe: Alçakgönüllülüğü simgeler.' },
      { word: 'karanfil', info: '🌺 Karanfil: Sevgi ve dostluğun çiçeğidir.' },
      { word: 'kamelya', info: '🌸 Kamelya: Sonsuz sevgiyi simgeler.' },
      { word: 'begonvil', info: '🌺 Begonvil: Akdeniz’in renkli çiçeğidir.' },
      { word: 'ortanca', info: '🌸 Ortanca: Samimiyetin ve sadeliğin simgesidir.' },
      { word: 'nergis', info: '🌼 Nergis: Yeniden doğuşu simgeler.' },
      { word: 'fulya', info: '🌼 Fulya: Baharın neşesini taşır.' }
    ],
    hard: [
      { word: 'flamingo', info: '🦩 Flamingo: Nadir ve zarif bir çiçektir.' },
      { word: 'kamelya', info: '🌸 Kamelya: Sonsuz sevgiyi simgeler.' },
      { word: 'begonvil', info: '🌺 Begonvil: Akdeniz’in renkli çiçeğidir.' },
      { word: 'sarıçiçek', info: '🌼 Sarıçiçek: Doğanın enerjisini taşır.' },
      { word: 'gelincik', info: '🌺 Gelincik: Kırmızı rengiyle dikkat çeker.' },
      { word: 'kadife', info: '🌸 Kadife: Yumuşak dokusuyla bilinir.' },
      { word: 'kasımpatı', info: '🌼 Kasımpatı: Sonbaharın çiçeğidir.' },
      { word: 'safran', info: '🌸 Safran: Değerli ve nadir bir bitkidir.' },
      { word: 'çarkıfelek', info: '🌺 Çarkıfelek: Farklı yapısıyla dikkat çeker.' }
    ]
  },
  animals: {
    easy: [
      { word: 'kedi', info: '🐱 Kedi: Evcil ve sevimli bir hayvandır.' },
      { word: 'köpek', info: '🐶 Köpek: Sadakatin simgesidir.' },
      { word: 'balık', info: '🐟 Balık: Suda yaşayan bir canlıdır.' },
      { word: 'kuş', info: '🐦 Kuş: Özgürlüğü simgeler.' },
      { word: 'yılan', info: '🐍 Yılan: Esnek ve sessiz bir hayvandır.' },
      { word: 'fare', info: '🐭 Fare: Küçük ve çevik bir hayvandır.' },
      { word: 'tavşan', info: '🐰 Tavşan: Hızlı ve ürkek bir hayvandır.' },
      { word: 'ördek', info: '🦆 Ördek: Suda ve karada yaşayabilir.' },
      { word: 'inek', info: '🐮 İnek: Sütüyle bilinir.' }
    ],
    medium: [
      { word: 'yunus', info: '🐬 Yunus: En zeki deniz memelilerinden biridir.' },
      { word: 'kaplumbağa', info: '🐢 Kaplumbağa: Uzun ömrüyle bilinir.' },
      { word: 'aslan', info: '🦁 Aslan: Ormanın kralıdır.' },
      { word: 'zebra', info: '🦓 Zebra: Siyah-beyaz çizgileriyle tanınır.' },
      { word: 'tilki', info: '🦊 Tilki: Kurnazlığı ile bilinir.' },
      { word: 'maymun', info: '🐒 Maymun: Zekası ve hareketliliğiyle bilinir.' },
      { word: 'köstebek', info: '🐾 Köstebek: Toprağın altında yaşar.' },
      { word: 'martı', info: '🕊️ Martı: Deniz kenarında yaşar.' },
      { word: 'kartal', info: '🦅 Kartal: Güçlü ve yüksekten uçar.' }
    ],
    hard: [
      { word: 'flamingo', info: '🦩 Flamingo: Uzun bacaklı, pembe bir kuştur.' },
      { word: 'penguen', info: '🐧 Penguen: Kutup bölgelerinde yaşar.' },
      { word: 'bukalemun', info: '🦎 Bukalemun: Renk değiştirebilen bir hayvandır.' },
      { word: 'alpaka', info: '🦙 Alpaka: Yumuşak tüyleriyle bilinir.' },
      { word: 'çita', info: '🐆 Çita: Dünyanın en hızlı hayvanıdır.' },
      { word: 'şahin', info: '🦅 Şahin: Keskin görüşüyle bilinir.' },
      { word: 'karınca', info: '🐜 Karınca: Çalışkanlığı ile bilinir.' },
      { word: 'güvercin', info: '🕊️ Güvercin: Barışın simgesidir.' },
      { word: 'mürekkepbalığı', info: '🦑 Mürekkepbalığı: Denizlerin gizemli canlısıdır.' }
    ]
  }
};

const POINTS = { easy: 10, medium: 20, hard: 40 };
const MAX_LIVES = 9;
let state = {};

// Yardımcı fonksiyonlar
function shuffle(str) {
  const arr = [...str];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join('');
}

function show(element) { element.classList.remove('hidden'); }
function hide(element) { element.classList.add('hidden'); }
function setText(id, text) { document.getElementById(id).textContent = text; }

function pickWord() {
  const { category, difficulty } = state;
  const list = WORDS[category][difficulty];
  let pool = list.filter(item => !state.usedWords?.includes(item.word));
  if (pool.length === 0) pool = list;
  const item = pool[Math.floor(Math.random() * pool.length)];
  return item;
}

function startGame(timed = false) {
  state = {
    category: document.getElementById('category').value,
    difficulty: document.getElementById('difficulty').value,
    score: 0,
    lives: MAX_LIVES,
    usedWords: [],
    timed,
    timeLeft: 60,
    timerId: null
  };
  hide(document.getElementById('main-menu'));
  hide(document.getElementById('game-over'));
  show(document.getElementById('game'));
  setText('score', 'Puan: 0');
  setText('lives', 'Can: ' + MAX_LIVES);
  document.getElementById('timer').classList.toggle('hidden', !timed);
  if (timed) {
    setText('timer', 'Süre: 60');
    state.timerId = setInterval(() => {
      state.timeLeft--;
      setText('timer', 'Süre: ' + state.timeLeft);
      if (state.timeLeft <= 0) {
        endGame(true);
      }
    }, 1000);
  }
  nextWord();
}

function nextWord() {
  hide(document.getElementById('info-card'));
  const item = pickWord();
  state.currentWord = item.word;
  state.currentInfo = item.info;
  state.shuffled = shuffle(item.word);
  document.getElementById('shuffled-letters').innerHTML = '';
  for (const ch of state.shuffled) {
    const box = document.createElement('span');
    box.className = 'letter-box';
    box.textContent = ch;
    document.getElementById('shuffled-letters').appendChild(box);
  }
  document.getElementById('guess-input').value = '';
  document.getElementById('guess-input').focus();
}

function checkGuess() {
  const guess = document.getElementById('guess-input').value.trim().toLowerCase();
  if (guess === state.currentWord) {
    state.score += POINTS[state.difficulty] + state.currentWord.length;
    setText('score', 'Puan: ' + state.score);
    state.usedWords.push(state.currentWord);
    showInfoCard(state.currentWord, state.currentInfo);
    setTimeout(() => {
      if (state.lives > 0 && (!state.timed || state.timeLeft > 0)) nextWord();
    }, 1800);
  } else {
    state.lives--;
    setText('lives', 'Can: ' + state.lives);
    if (state.lives <= 0) {
      endGame(false);
    } else {
      document.getElementById('guess-input').value = '';
      document.getElementById('guess-input').focus();
    }
  }
}

function showInfoCard(word, info) {
  const card = document.getElementById('info-card');
  card.innerHTML = `<strong>${word.toUpperCase()}</strong><br>${info}`;
  show(card);
  if (typeof launchConfetti === 'function') launchConfetti();
}

function endGame(timedOut) {
  hide(document.getElementById('game'));
  show(document.getElementById('game-over'));
  if (timedOut) {
    setText('final-word', 'Süre doldu!');
    setText('final-info', '');
  } else {
    setText('final-word', 'Kelime: ' + state.currentWord);
    setText('final-info', state.currentInfo);
  }
  setText('final-score', 'Toplam Puan: ' + state.score);
  if (state.timerId) clearInterval(state.timerId);
}

function goMenu() {
  hide(document.getElementById('game'));
  hide(document.getElementById('game-over'));
  show(document.getElementById('main-menu'));
  if (state.timerId) clearInterval(state.timerId);
}

function restartGame() {
  startGame(state.timed);
}

// Eventler
window.onload = function() {
  document.getElementById('start-btn').onclick = () => startGame(false);
  document.getElementById('timed-btn').onclick = () => startGame(true);
  document.getElementById('submit-btn').onclick = checkGuess;
  document.getElementById('restart-btn').onclick = restartGame;
  document.getElementById('restart-btn2').onclick = restartGame;
  document.getElementById('menu-btn').onclick = goMenu;
  document.getElementById('menu-btn2').onclick = goMenu;
  document.getElementById('guess-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') checkGuess();
  });
};
