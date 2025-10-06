// pro.js (module)
const MAX_ATTEMPTS = 6;
let attempts = 0;
let target = null;
let history = [];

const gridEl = document.getElementById('grid');
const attemptNumEl = document.getElementById('attemptNum');
const maxAttemptsEl = document.getElementById('maxAttempts');
const hintTeamEl = document.getElementById('hintTeam');
const hintCountryEl = document.getElementById('hintCountry');
const hintRoleEl = document.getElementById('hintRole');
const hintAgentEl = document.getElementById('hintAgent');
const hintAgeEl = document.getElementById('hintAge');
const guessInput = document.getElementById('guessInput');
const submitGuess = document.getElementById('submitGuess');
const newGameBtn = document.getElementById('newGameBtn');
const resultPanel = document.getElementById('resultPanel');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const playAgain = document.getElementById('playAgain');
const shareBtn = document.getElementById('shareBtn');

maxAttemptsEl.innerText = MAX_ATTEMPTS;

// ===== Banco de jogadores (simplificado para demonstração, preencha com dados reais)
const players = [
  // Sentinels 🇺🇸 (Região: América do Norte)
  { nick: 'Zellsis', team: 'Sentinels', role: 'Duelist/Flash', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'johnqt', team: 'Sentinels', role: 'Recon/IGL', country: '🇲🇦', region: 'América do Norte' },
  { nick: 'bang', team: 'Sentinels', role: 'Recon/IGL', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'zekken', team: 'Sentinels', role: 'Duelist/Flash', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'N4RRATE', team: 'Sentinels', role: 'Recon/Jett', country: '🇺🇸', region: 'América do Norte' },

  // G2 Esports 🇺🇸 (Região: América do Norte)
  { nick: 'BABYBAY', team: 'G2 Esports', role: 'Sentinela', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'valyn', team: 'G2 Esports', role: 'Smoke', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'jawgemo', team: 'G2 Esports', role: 'Duelista', country: '🇰🇭', region: 'América do Norte' },
  { nick: 'JonahP', team: 'G2 Esports', role: 'Flex', country: '🇨🇦', region: 'América do Norte' },
  { nick: 'trent', team: 'G2 Esports', role: 'Iniciador', country: '🇺🇸', region: 'América do Norte' },

  // Cloud9 🇺🇸 (Região: América do Norte)
  { nick: 'mitch', team: 'Cloud9', role: 'Iniciador', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'neT', team: 'Cloud9', role: 'Flex', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'Xeppaa', team: 'Cloud9', role: 'Sentinela', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'v1c', team: 'Cloud9', role: 'Smoke', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'OXY', team: 'Cloud9', role: 'Duelista', country: '🇺🇸', region: 'América do Norte' },

  // Evil Geniuses 🇺🇸 (Região: América do Norte)
  { nick: 'supamen', team: 'Evil Geniuses', role: 'Smoke', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'yay', team: 'Evil Geniuses', role: 'Flex', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'Derrek', team: 'Evil Geniuses', role: 'Flex', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'NaturE', team: 'Evil Geniuses', role: 'Iniciador', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'icy', team: 'Evil Geniuses', role: 'Duelista', country: '🇺🇸', region: 'América do Norte' },

  // NRG 🇺🇸 (Região: América do Norte)
  { nick: 'brawk', team: 'NRG', role: 'Iniciador', country: '🇺🇸', region: 'América do Norte' },
  { nick: 's0m', team: 'NRG', role: 'Smokes', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'mada', team: 'NRG', role: 'Duelist', country: '🇨🇦', region: 'América do Norte' },
  { nick: 'skuba', team: 'NRG', role: 'Sentinela', country: '🇺🇸', region: 'América do Norte' },
  { nick: 'Ethan', team: 'NRG', role: 'Flex', country: '🇺🇸', region: 'América do Norte' },

  // Leviatán 🇦🇷 (Região: LATAM Sul)
  { nick: 'C0M', team: 'Leviatán', role: 'Iniciador', country: '🇦🇷', region: 'LATAM Sul' },
  { nick: 'tex', team: 'Leviatán', role: 'Sentinela', country: '🇺🇸', region: 'LATAM Sul' },
  { nick: 'Okeanos', team: 'Leviatán', role: 'Flex', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'kiNgg', team: 'Leviatán', role: 'Smoke', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'Sato', team: 'Leviatán', role: 'Duelista', country: '🇧🇷', region: 'LATAM Sul' },

  // LOUD 🇧🇷 (Região: Brasil)
  { nick: 'pANcada', team: 'LOUD', role: 'Smoke', country: '🇧🇷', region: 'Brasil' },
  { nick: 'Virtyy', team: 'LOUD', role: 'Duelista', country: '🇩🇴', region: 'Brasil' },
  { nick: 'RobbieBk', team: 'LOUD', role: 'Flex', country: '🇳🇱', region: 'Brasil' },
  { nick: 'cauanzin', team: 'LOUD', role: 'Iniciador', country: '🇧🇷', region: 'Brasil' },
  { nick: 'lukxo', team: 'LOUD', role: 'Sentinela', country: '🇧🇷', region: 'Brasil' },

  // KRÜ 🇨🇱 (Região: LATAM Sul)
  { nick: 'Melser', team: 'KRÜ Esports', role: 'Smoke', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'keznit', team: 'KRÜ Esports', role: 'Flex', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'Mazino', team: 'KRÜ Esports', role: 'Iniciador', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'Shyy', team: 'KRÜ Esports', role: 'Sentinela', country: '🇨🇱', region: 'LATAM Sul' },
  { nick: 'Dantedeu5', team: 'KRÜ Esports', role: 'Duelista', country: '🇦🇷', region: 'LATAM Sul' },

  // MIBR 🇧🇷 (Região: Brasil)
  { nick: 'cortezia', team: 'MIBR', role: 'Sentinela', country: '🇧🇷', region: 'Brasil' },
  { nick: 'artzin', team: 'MIBR', role: 'Flex', country: '🇧🇷', region: 'Brasil' },
  { nick: 'aspas', team: 'MIBR', role: 'Duelista', country: '🇧🇷', region: 'Brasil' },
  { nick: 'xenom', team: 'MIBR', role: 'Smoke', country: '🇧🇷', region: 'Brasil' },
  { nick: 'Verno', team: 'MIBR', role: 'Iniciador', country: '🇺🇸', region: 'Brasil' },

  // FURIA 🇧🇷 (Região: Brasil)
  { nick: 'tuyz', team: 'FURIA', role: 'Smoke', country: '🇧🇷', region: 'Brasil' },
  { nick: 'adverso', team: 'FURIA', role: 'Iniciador', country: '🇦🇷', region: 'Brasil' },
  { nick: 'Urango', team: 'FURIA', role: 'Sentinela', country: '🇧🇷', region: 'Brasil' },
  { nick: 'heat', team: 'FURIA', role: 'Flex', country: '🇧🇷', region: 'Brasil' },
  { nick: 'Palla', team: 'FURIA', role: 'Duelista', country: '🇧🇷', region: 'Brasil' },

  // 2Game 🇧🇷 (Região: Brasil)
  { nick: 'gobera', team: '2Game Esports', role: 'Sentinela', country: '🇧🇷', region: 'Brasil' },
  { nick: 'spikezin', team: '2Game Esports', role: 'Duelista', country: '🇧🇷', region: 'Brasil' },
  { nick: 'silentz', team: '2Game Esports', role: 'Flex', country: '🇧🇷', region: 'Brasil' },
  { nick: 'lz', team: '2Game Esports', role: 'Smoke', country: '🇧🇷', region: 'Brasil' },
  { nick: 'pryze', team: '2Game Esports', role: 'Iniciador', country: '🇧🇷', region: 'Brasil' },
];


function startNewGame(){
  attempts=0; history=[];
  resultPanel.classList.add('hide');
  gridEl.innerHTML="";
  target = players[Math.floor(Math.random()*players.length)];
  updateHints();
}

function updateHints(){
  hintTeamEl.innerText="—"; hintCountryEl.innerText="—"; hintRoleEl.innerText="—";
  hintAgentEl.innerText="—"; hintAgeEl.innerText="—";
  attemptNumEl.innerText = attempts+1;
}

function createRow(guessObj){
  const rowEl = document.createElement('div');
  rowEl.classList.add('row');
  ['team','country','role','region'].forEach(attr=>{
    const cell = document.createElement('div');
    cell.classList.add('cell');
    let val = guessObj[attr];
    cell.innerText=val;

    if(val===target[attr]) cell.classList.add('correct');
    else if(attr==='age' && Math.abs(val-target[attr])<=2) cell.classList.add('close');
    else cell.classList.add('wrong');

    rowEl.appendChild(cell);
  });
  gridEl.appendChild(rowEl);
}

submitGuess.addEventListener('click',()=>{
  const nick = guessInput.value.trim();
  const player = players.find(p=>p.nick.toLowerCase()===nick.toLowerCase());
  if(!player){alert("Jogador não encontrado!"); return;}
  attempts++;
  history.push(player);
  createRow(player);
  guessInput.value="";

  if(player.nick===target.nick){
    showResult(true);
  }else if(attempts>=MAX_ATTEMPTS){
    showResult(false);
  }
});

function showResult(win){
  resultPanel.classList.remove('hide');
  resultTitle.innerText=win?"Você acertou! 🎉":"Fim de jogo! 😢";
  resultMessage.innerText=win?`Parabéns! O jogador era ${target.nick}`:`O jogador era ${target.nick} (${target.team}, ${target.country})`;
}

newGameBtn.addEventListener('click',startNewGame);
playAgain.addEventListener('click',startNewGame);
shareBtn.addEventListener('click',()=>{navigator.clipboard.writeText(`Tentei adivinhar ${target.nick} no modo Pro!`); alert("Copiado!");});

startNewGame();
