const STORAGE_KEYS = {
  accounts: "ccbAccounts",
  session: "ccbSession",
};

const terrainTypes = ["学校", "駅前", "住宅地", "公園", "商業地", "川辺", "海辺", "山間部", "神社・寺", "工業地", "農地", "観光地"];
const rarities = ["N", "R", "SR", "SSR", "UR"];
const rarityCost = { N: 1, R: 2, SR: 3, SSR: 4, UR: 5 };
const rarityBudget = { N: 220, R: 240, SR: 260, SSR: 280, UR: 300 };
const rarityMp = { N: 8, R: 9, SR: 10, SSR: 11, UR: 12 };
const skillCostBase = { speed: 2, buff: 3, debuff: 3, defense: 3, heal: 4, attack: 5, special: 5 };
const roleByTerrain = {
  学校: "タンク",
  駅前: "スピード",
  住宅地: "ヒーラー",
  公園: "ヒーラー",
  商業地: "デバフ",
  川辺: "妨害",
  海辺: "タンク",
  山間部: "アタッカー",
  "神社・寺": "特殊",
  工業地: "アタッカー",
  農地: "バフ",
  観光地: "特殊",
};
const terrainRarity = {
  住宅地: 0,
  学校: 5,
  商業地: 5,
  公園: 10,
  工業地: 10,
  農地: 12,
  川辺: 15,
  "神社・寺": 20,
  山間部: 25,
  海辺: 25,
  駅前: 8,
  観光地: 30,
};
const terrainAttribute = {
  学校: "生活",
  駅前: "都市",
  住宅地: "生活",
  公園: "自然",
  商業地: "都市",
  川辺: "湿",
  海辺: "自然",
  山間部: "自然",
  "神社・寺": "特殊",
  工業地: "都市",
  農地: "自然",
  観光地: "特殊",
};
const attributeAdvantage = { 熱: "自然", 自然: "生活", 生活: "都市", 都市: "湿", 湿: "熱" };
const terrainAdvantage = {
  山間部: "学校",
  学校: "駅前",
  駅前: "公園",
  公園: "山間部",
  海辺: "工業地",
  工業地: "農地",
  農地: "商業地",
  商業地: "住宅地",
};
const climateWords = {
  hot: ["灼風", "陽炎", "熱砂"],
  cold: ["霜夜", "氷雨", "寒月"],
  humid: ["潮霧", "雨音", "水煙"],
  dry: ["乾風", "砂塵", "空澄"],
  mild: ["木陰", "薄雲", "朝凪"],
};
const landWords = {
  学校: "学舎",
  駅前: "駅前",
  住宅地: "住宅",
  公園: "公園",
  商業地: "市場",
  川辺: "川辺",
  海辺: "海辺",
  山間部: "高地",
  "神社・寺": "神域",
  工業地: "工廠",
  農地: "田園",
  観光地: "名所",
};
const speciesWords = ["竜", "精", "騎士", "忍", "獣", "守", "鳥", "狐"];
const skills = {
  学校: [{ name: "知識蓄積", type: "defense", description: "防御力を大きく上げる" }],
  駅前: [{ name: "高速往来", type: "speed", description: "このターンだけ素早さを大きく上げる" }],
  住宅地: [{ name: "帰巣回復", type: "heal", description: "HPを少し回復する" }],
  公園: [{ name: "木陰の休息", type: "heal", description: "HPを回復し、防御を少し上げる" }],
  商業地: [{ name: "値切り圧", type: "debuff", description: "相手の攻撃を下げる" }],
  川辺: [{ name: "流転の足止め", type: "debuff", description: "相手の素早さを下げる" }],
  海辺: [{ name: "潮風の守り", type: "defense", description: "防御と耐性を強化する" }],
  山間部: [{ name: "高地の圧", type: "attack", description: "高威力の攻撃を行う" }],
  "神社・寺": [{ name: "神域の兆し", type: "special", description: "攻撃しながら自分を少し回復する" }],
  工業地: [{ name: "機関加圧", type: "buff", description: "攻撃を上げる" }],
  農地: [{ name: "実りの構え", type: "buff", description: "攻撃と防御を少し上げる" }],
  観光地: [{ name: "名所の熱狂", type: "attack", description: "相性補正が少し強い攻撃を行う" }],
};

const elements = {
  authForm: document.querySelector("#auth-form"),
  authNickname: document.querySelector("#auth-nickname"),
  authPassphrase: document.querySelector("#auth-passphrase"),
  authStatus: document.querySelector("#auth-status"),
  logoutButton: document.querySelector("#logout-button"),
  terrainType: document.querySelector("#terrain-type"),
  cardForm: document.querySelector("#card-form"),
  locationName: document.querySelector("#location-name"),
  temperature: document.querySelector("#temperature"),
  humidity: document.querySelector("#humidity"),
  lat: document.querySelector("#lat"),
  lng: document.querySelector("#lng"),
  latestCard: document.querySelector("#latest-card"),
  cardList: document.querySelector("#card-list"),
  cardCount: document.querySelector("#card-count"),
  filterRarity: document.querySelector("#filter-rarity"),
  filterTerrain: document.querySelector("#filter-terrain"),
  deckCount: document.querySelector("#deck-count"),
  deckCost: document.querySelector("#deck-cost"),
  deckWarning: document.querySelector("#deck-warning"),
  deckSlots: document.querySelector("#deck-slots"),
  deckPicker: document.querySelector("#deck-card-picker"),
  saveDeck: document.querySelector("#save-deck-button"),
  startBattle: document.querySelector("#start-battle-button"),
  difficulty: document.querySelector("#cpu-difficulty"),
  battleStatus: document.querySelector("#battle-status"),
  battleArena: document.querySelector("#battle-arena"),
  battleActions: document.querySelector("#battle-actions"),
  playerActive: document.querySelector("#player-active"),
  enemyActive: document.querySelector("#enemy-active"),
  battleLog: document.querySelector("#battle-log"),
  createChallenge: document.querySelector("#create-challenge-button"),
  challengeStatus: document.querySelector("#challenge-status"),
  challengeCode: document.querySelector("#challenge-code"),
  challengeQr: document.querySelector("#challenge-qr"),
  challengePayload: document.querySelector("#challenge-payload"),
  importChallenge: document.querySelector("#import-challenge-button"),
  importedOpponent: document.querySelector("#imported-opponent"),
  friendBattleStatus: document.querySelector("#friend-battle-status"),
  startFriendBattle: document.querySelector("#start-friend-battle-button"),
  startScan: document.querySelector("#start-scan-button"),
  stopScan: document.querySelector("#stop-scan-button"),
  scanVideo: document.querySelector("#qr-scan-video"),
  historyList: document.querySelector("#history-list"),
  seedButton: document.querySelector("#seed-button"),
  resetButton: document.querySelector("#reset-button"),
};

let accounts = load(STORAGE_KEYS.accounts, {});
let session = load(STORAGE_KEYS.session, null);
let profile = null;
let cards = [];
let decks = [];
let history = [];
let selectedDeckIds = [];
let battle = null;
let friendChallenge = null;
let scanStream = null;
let scanTimer = null;

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function choose(values, seed) {
  return values[Math.abs(hash(seed)) % values.length];
}

function hash(value) {
  return [...String(value)].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) | 0, 7);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function currentAccount() {
  return session?.accountId ? accounts[session.accountId] || null : null;
}

function refreshAccountState() {
  const account = currentAccount();
  profile = account ? { playerId: account.id, nickname: account.nickname, createdAt: account.createdAt } : null;
  cards = account?.cards || [];
  decks = account?.decks || [];
  history = account?.history || [];
  selectedDeckIds = decks[0]?.order ? [...decks[0].order] : [];
}

function persistAccounts() {
  save(STORAGE_KEYS.accounts, accounts);
}

function persistCurrentAccount() {
  const account = currentAccount();
  if (!account) return;
  account.cards = cards;
  account.decks = decks;
  account.history = history;
  persistAccounts();
}

async function hashPassphrase(passphrase) {
  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(passphrase);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  return btoa(unescape(encodeURIComponent(passphrase)));
}

function init() {
  fillSelect(elements.terrainType, terrainTypes);
  fillSelect(elements.filterRarity, rarities, true);
  fillSelect(elements.filterTerrain, terrainTypes, true);
  refreshAccountState();
  renderAll();
}

function fillSelect(select, values, append = false) {
  const options = values.map((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    return option;
  });
  if (append) {
    select.append(...options);
  } else {
    select.replaceChildren(...options);
  }
}

function requireLogin(message = "先にログインしてください。") {
  if (profile) return true;
  elements.authStatus.textContent = message;
  return false;
}

function renderAll() {
  renderAuth();
  renderCards();
  renderDeck();
  renderHistory();
  renderFriendBattle();
  renderBattleButtons();
}

function renderAuth() {
  elements.authStatus.textContent = profile
    ? `${profile.nickname} でログイン中。カード、デッキ、戦績はこのアカウントに保存されます。`
    : "ニックネームと合言葉で登録またはログインしてください。";
  elements.logoutButton.classList.toggle("hidden", !profile);
}

function createCard(input) {
  const seed = `${input.locationName}-${input.temperature}-${input.humidity}-${input.terrainType}-${Date.now()}-${Math.random()}`;
  const attribute = decideAttribute(input.temperature, input.humidity, input.terrainType);
  const rarityScore = calcRarityScore(input);
  const rarity = decideRarity(rarityScore);
  const stats = createStats(input.temperature, input.humidity, rarity, seed);
  const terrainSkill = choose(skills[input.terrainType], seed);
  const card = {
    id: uid("card"),
    name: createCardName(input, seed),
    locationName: input.locationName || "名もなき地点",
    lat: input.lat || null,
    lng: input.lng || null,
    temperature: input.temperature,
    humidity: input.humidity,
    terrainType: input.terrainType,
    attribute,
    rarity,
    rarityScore,
    maxMp: rarityMp[rarity],
    skillCost: skillCostFor(terrainSkill.type, rarity),
    ...stats,
    skillName: terrainSkill.name,
    skillType: terrainSkill.type,
    skillDescription: terrainSkill.description,
    role: roleByTerrain[input.terrainType],
    createdAt: new Date().toISOString(),
    seed,
  };
  return card;
}

function skillCostFor(skillType, rarity) {
  return skillCostBase[skillType] + (["SSR", "UR"].includes(rarity) ? 1 : 0);
}

function decideAttribute(temp, humidity, terrain) {
  const hour = new Date().getHours();
  if (hour >= 20 || hour < 5 || terrainAttribute[terrain] === "特殊") return "特殊";
  if (temp >= 30) return "熱";
  if (humidity >= 78) return "湿";
  if (terrainAttribute[terrain]) return terrainAttribute[terrain];
  return "生活";
}

function calcRarityScore({ temperature, humidity, terrainType, locationName }) {
  const tempRare = clamp(Math.abs(temperature - 22) * 2.2, 0, 28);
  const humidityRare = clamp(Math.abs(humidity - 55) * 0.7, 0, 22);
  const landRare = terrainRarity[terrainType] || 0;
  const nameRare = locationName && locationName.length >= 7 ? 8 : locationName ? 4 : 0;
  const hour = new Date().getHours();
  const timeBonus = hour >= 22 || hour < 5 ? 10 : hour <= 7 ? 6 : 0;
  return Math.round(clamp(tempRare + humidityRare + landRare + nameRare + timeBonus, 0, 100));
}

function decideRarity(score) {
  if (score >= 85) return "UR";
  if (score >= 65) return "SSR";
  if (score >= 45) return "SR";
  if (score >= 25) return "R";
  return "N";
}

function createStats(temp, humidity, rarity, seed) {
  const total = rarityBudget[rarity] + (Math.abs(hash(seed)) % 17) - 8;
  const attackBias = clamp((temp - 22) * 1.7, -20, 28);
  const defenseBias = clamp((22 - temp) * 1.5, -18, 24);
  const hpBias = clamp((humidity - 55) * 0.7, -14, 24);
  const speedBias = clamp((55 - humidity) * 0.8, -18, 28);
  const base = total / 4;
  const raw = [
    base + hpBias + (Math.abs(hash(seed + "hp")) % 9),
    base + attackBias + (Math.abs(hash(seed + "atk")) % 9),
    base + defenseBias + (Math.abs(hash(seed + "def")) % 9),
    base + speedBias + (Math.abs(hash(seed + "spd")) % 9),
  ].map((value) => Math.max(28, value));
  const scale = total / raw.reduce((sum, value) => sum + value, 0);
  return {
    hp: Math.round(raw[0] * scale),
    attack: Math.round(raw[1] * scale),
    defense: Math.round(raw[2] * scale),
    speed: Math.round(raw[3] * scale),
  };
}

function createCardName(input, seed) {
  const group =
    input.temperature >= 30 ? "hot" : input.temperature <= 8 ? "cold" : input.humidity >= 75 ? "humid" : input.humidity <= 38 ? "dry" : "mild";
  return `${choose(climateWords[group], seed)}の${landWords[input.terrainType]}${choose(speciesWords, seed + "species")}`;
}

function cardTemplate(card, options = {}) {
  const selectedClass = options.selected ? " selected" : "";
  return `
    <article class="climate-card${selectedClass}">
      <div class="card-topline">
        <span class="rarity ${card.rarity}">${card.rarity}</span>
        <strong>${card.attribute} / ${card.terrainType}</strong>
      </div>
      <h3>${card.name}</h3>
      <p class="meta">${card.locationName} / ${card.temperature}度 / 湿度${card.humidity}% / ${card.role}</p>
      <div class="stat-grid">
        <span>HP ${card.hp}</span>
        <span>攻 ${card.attack}</span>
        <span>防 ${card.defense}</span>
        <span>速 ${card.speed}</span>
      </div>
      <p class="skill-text"><strong>${card.skillName}</strong> (${card.skillCost}MP): ${card.skillDescription}</p>
      <p class="skill-text">最大MP ${card.maxMp}</p>
      ${options.buttonText ? `<button class="secondary-button" data-card-id="${card.id}" type="button">${options.buttonText}</button>` : ""}
    </article>
  `;
}

function renderCards() {
  const rarity = elements.filterRarity.value;
  const terrain = elements.filterTerrain.value;
  const filtered = cards.filter((card) => (!rarity || card.rarity === rarity) && (!terrain || card.terrainType === terrain));
  elements.cardCount.textContent = profile ? `${cards.length}枚所持中 / 表示 ${filtered.length}枚` : "ログインするとアカウントごとのカード図鑑を使えます。";
  elements.cardList.innerHTML = profile
    ? filtered.length
      ? filtered.map((card) => cardTemplate(card)).join("")
      : `<p class="muted">まだカードがありません。生成画面で作成してください。</p>`
    : `<p class="muted">ログインするとカードがここに表示されます。</p>`;
}

function renderDeck() {
  const selectedCards = selectedDeckIds.map((id) => cards.find((card) => card.id === id)).filter(Boolean);
  const validation = validateDeck(selectedCards);
  elements.deckCount.textContent = `${selectedCards.length} / 5`;
  elements.deckCost.textContent = `コスト ${validation.cost} / 12`;
  elements.deckWarning.textContent = profile ? validation.messages.join(" / ") : "ログインするとデッキを保存できます。";
  elements.saveDeck.disabled = !profile || !validation.valid;
  elements.deckSlots.innerHTML = Array.from({ length: 5 }, (_, index) => {
    const card = selectedCards[index];
    return card
      ? `<button class="deck-slot" data-remove-id="${card.id}" type="button"><strong>${index + 1}. ${card.name}</strong><br><span class="meta">${card.rarity} / ${card.role}</span></button>`
      : `<div class="deck-slot empty">${index + 1}番手</div>`;
  }).join("");
  elements.deckPicker.innerHTML = profile
    ? cards.length
      ? cards.map((card) => cardTemplate(card, { selected: selectedDeckIds.includes(card.id), buttonText: selectedDeckIds.includes(card.id) ? "選択中" : "デッキに入れる" })).join("")
      : `<p class="muted">デッキに入れるカードがありません。</p>`
    : `<p class="muted">ログインするとデッキ編成できます。</p>`;
}

function validateDeck(deckCards) {
  const messages = [];
  const cost = deckCards.reduce((sum, card) => sum + rarityCost[card.rarity], 0);
  const ur = deckCards.filter((card) => card.rarity === "UR").length;
  const ssrPlus = deckCards.filter((card) => ["SSR", "UR"].includes(card.rarity)).length;
  const heal = deckCards.filter((card) => card.skillType === "heal").length;
  const terrainCounts = countBy(deckCards, "terrainType");
  const roleCounts = countBy(deckCards, "role");
  if (deckCards.length !== 5) messages.push("5枚選んでください");
  if (cost > 12) messages.push("コスト上限超過");
  if (ur > 1) messages.push("URは最大1枚");
  if (ssrPlus > 2) messages.push("SSR以上は最大2枚");
  if (heal > 2) messages.push("回復スキルは最大2枚");
  if (Object.values(terrainCounts).some((count) => count > 2)) messages.push("同じ土地タイプは最大2枚");
  if (Object.values(roleCounts).some((count) => count > 3)) messages.push("同じ役割は最大3枚");
  return { valid: messages.length === 0, messages, cost };
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] = (acc[item[key]] || 0) + 1;
    return acc;
  }, {});
}

function startBattleSession(mode, opponentDeck, opponentName, difficulty = "normal") {
  const deck = selectedDeckIds.map((id) => cards.find((card) => card.id === id)).filter(Boolean);
  const validation = validateDeck(deck);
  if (!validation.valid) {
    return `${validation.messages.join(" / ")}`;
  }
  battle = {
    mode,
    opponentName,
    difficulty,
    playerDeck: deck.map(toFighter),
    enemyDeck: opponentDeck.map(toFighter),
    playerIndex: 0,
    enemyIndex: 0,
    turn: 1,
    ended: false,
  };
  elements.battleStatus.textContent = "";
  elements.battleArena.classList.remove("hidden");
  elements.battleActions.classList.remove("hidden");
  elements.battleLog.replaceChildren();
  addLog({ type: "system", title: "バトル開始", detail: `${mode === "friend" ? "友達デッキ" : "CPU"}との対戦を始めます。` });
  renderBattle();
  renderBattleButtons();
  return "";
}

function startCpuBattle() {
  if (!requireLogin()) return;
  const error = startBattleSession("cpu", createCpuDeck(elements.difficulty.value), "CPU", elements.difficulty.value);
  if (error) elements.battleStatus.textContent = `デッキを保存できる状態にしてください: ${error}`;
}

function startFriendBattle() {
  if (!requireLogin()) return;
  if (!friendChallenge?.deck?.length) {
    elements.friendBattleStatus.textContent = "先に友達のQRまたはコードを読み込んでください。";
    return;
  }
  const error = startBattleSession("friend", friendChallenge.deck, friendChallenge.nickname || "友達", "friend");
  if (error) {
    elements.friendBattleStatus.textContent = `対戦開始前にデッキを整えてください: ${error}`;
    return;
  }
  elements.friendBattleStatus.textContent = `${friendChallenge.nickname || "友達"}との簡易対戦を開始しました。`;
  document.querySelector('[data-view="battle"]').click();
}

function toFighter(card) {
  return {
    ...card,
    currentHp: card.hp,
    currentMp: Math.ceil(card.maxMp * 0.5),
    attackMod: 0,
    defenseMod: 0,
    speedMod: 0,
  };
}

function createCpuDeck(difficulty) {
  const presets = [
    { locationName: "CPU駅前", temperature: 28, humidity: 60, terrainType: "駅前", lat: null, lng: null },
    { locationName: "CPU公園", temperature: 22, humidity: 72, terrainType: "公園", lat: null, lng: null },
    { locationName: "CPU山道", temperature: 12, humidity: 48, terrainType: "山間部", lat: null, lng: null },
    { locationName: "CPU海岸", temperature: 26, humidity: 84, terrainType: "海辺", lat: null, lng: null },
    { locationName: "CPU神社", temperature: 18, humidity: 55, terrainType: "神社・寺", lat: null, lng: null },
  ];
  const deck = presets.map(createCard);
  if (difficulty === "easy") return deck.sort((a, b) => rarityCost[a.rarity] - rarityCost[b.rarity]);
  if (difficulty === "hard") return deck.sort((a, b) => b.speed - a.speed);
  return deck;
}

function getActive(side) {
  return battle[`${side}Deck`][battle[`${side}Index`] ];
}

function hasEnoughMp(fighter) {
  return fighter.currentMp >= fighter.skillCost;
}

function decideCpuAction(cpu, player) {
  const canSkill = hasEnoughMp(cpu);
  if (battle.mode === "friend") {
    return canSkill && cpu.skillType === "attack" ? "skill" : "attack";
  }
  if (battle.difficulty === "easy") return canSkill ? choose(["attack", "attack", "skill"], `${battle.turn}-${cpu.id}`) : "attack";
  if (!canSkill) return "attack";
  if (cpu.currentHp / cpu.hp < 0.45 && cpu.skillType === "heal") return "skill";
  if (attributeMultiplier(cpu.attribute, player.attribute) > 1 && ["attack", "special"].includes(cpu.skillType)) return "skill";
  if (canDefeat(cpu, player, "attack")) return "attack";
  if (battle.difficulty === "hard" && ["debuff", "buff", "speed", "attack", "special"].includes(cpu.skillType)) return "skill";
  return choose(["attack", "skill"], `${battle.turn}-${cpu.id}`);
}

function canDefeat(attacker, defender, action) {
  return calculateDamage(attacker, defender, action).damage >= defender.currentHp;
}

async function runTurn(playerAction) {
  if (!battle || battle.ended) return;
  if (battle.processing) return;
  battle.processing = true;
  const player = getActive("player");
  if (playerAction === "skill" && !hasEnoughMp(player)) {
    elements.battleStatus.textContent = `MP不足です。${player.skillName} には ${player.skillCost}MP 必要です。`;
    battle.processing = false;
    return;
  }
  elements.battleStatus.textContent = "";
  const enemy = getActive("enemy");
  const enemyAction = decideCpuAction(enemy, player);
  addLog({
    type: "turn",
    title: `${battle.turn}ターン目`,
    detail: `あなた: ${actionLabel(playerAction)} / ${battle.opponentName}: ${actionLabel(enemyAction)}`,
  });
  const playerSpeed = player.speed + player.speedMod + (playerAction === "skill" && player.skillType === "speed" ? 40 : 0);
  const enemySpeed = enemy.speed + enemy.speedMod + (enemyAction === "skill" && enemy.skillType === "speed" ? 40 : 0);
  const order = playerSpeed >= enemySpeed ? [["player", playerAction], ["enemy", enemyAction]] : [["enemy", enemyAction], ["player", playerAction]];
  for (const [side, action] of order) {
    if (battle.ended) break;
    const actor = getActive(side);
    const target = getActive(side === "player" ? "enemy" : "player");
    if (actor.currentHp <= 0) continue;
    resolveAction(side, actor, target, action);
    await checkKnockout();
  }
  if (!battle.ended) {
    recoverMp(getActive("player"));
    recoverMp(getActive("enemy"));
    battle.turn += 1;
    renderBattle();
  }
  battle.processing = false;
}

function recoverMp(fighter) {
  if (!fighter) return;
  fighter.currentMp = Math.min(fighter.maxMp, fighter.currentMp + 2);
}

function resolveAction(side, actor, target, action) {
  const actorName = side === "player" ? "あなた" : battle.opponentName;
  if (action === "skill" && hasEnoughMp(actor)) {
    actor.currentMp -= actor.skillCost;
    resolveSkill(actorName, actor, target);
    return;
  }
  const result = calculateDamage(actor, target, "attack");
  target.currentHp = Math.max(0, target.currentHp - result.damage);
  addLog({
    type: "attack",
    actor: actorName,
    cardName: actor.name,
    title: "通常攻撃",
    detail: `${target.name}に ${result.damage} ダメージ`,
    meta: result.note,
  });
}

function resolveSkill(actorName, actor, target) {
  if (actor.skillType === "heal") {
    const amount = Math.round(actor.hp * 0.22);
    actor.currentHp = Math.min(actor.hp, actor.currentHp + amount);
    actor.defenseMod += 3;
    addLog({
      type: "skill",
      actor: actorName,
      cardName: actor.name,
      title: `${actor.skillName} (-${actor.skillCost}MP)`,
      detail: `HPを ${amount} 回復`,
      meta: "回復 + 防御微増",
    });
    return;
  }
  if (actor.skillType === "defense") {
    actor.defenseMod += 10;
    addLog({
      type: "skill",
      actor: actorName,
      cardName: actor.name,
      title: `${actor.skillName} (-${actor.skillCost}MP)`,
      detail: "防御が上がった",
      meta: "耐久強化",
    });
    return;
  }
  if (actor.skillType === "buff") {
    actor.attackMod += 8;
    actor.defenseMod += 4;
    addLog({
      type: "skill",
      actor: actorName,
      cardName: actor.name,
      title: `${actor.skillName} (-${actor.skillCost}MP)`,
      detail: "攻撃と防御が上がった",
      meta: "自己強化",
    });
    return;
  }
  if (actor.skillType === "debuff") {
    target.attackMod -= 7;
    target.speedMod -= 5;
    addLog({
      type: "skill",
      actor: actorName,
      cardName: actor.name,
      title: `${actor.skillName} (-${actor.skillCost}MP)`,
      detail: `${target.name}の攻撃と素早さを下げた`,
      meta: "弱体化",
    });
    return;
  }
  if (actor.skillType === "speed") {
    actor.speedMod += 14;
    const result = calculateDamage(actor, target, "skill");
    target.currentHp = Math.max(0, target.currentHp - result.damage);
    addLog({
      type: "skill",
      actor: actorName,
      cardName: actor.name,
      title: `${actor.skillName} (-${actor.skillCost}MP)`,
      detail: `${target.name}に ${result.damage} ダメージ`,
      meta: "加速しながら攻撃",
    });
    return;
  }
  const result = calculateDamage(actor, target, "skill");
  target.currentHp = Math.max(0, target.currentHp - result.damage);
  if (actor.skillType === "special") actor.currentHp = Math.min(actor.hp, actor.currentHp + Math.round(result.damage * 0.25));
  addLog({
    type: "skill",
    actor: actorName,
    cardName: actor.name,
    title: `${actor.skillName} (-${actor.skillCost}MP)`,
    detail: `${target.name}に ${result.damage} ダメージ`,
    meta: result.note,
  });
}

function calculateDamage(attacker, defender, action) {
  const skillPower = action === "skill" ? (attacker.skillType === "attack" ? 1.35 : attacker.skillType === "special" ? 1.28 : 1.18) : 1;
  const attribute = attributeMultiplier(attacker.attribute, defender.attribute);
  const terrain = terrainMultiplier(attacker.terrainType, defender.terrainType);
  const random = 0.9 + (Math.abs(hash(`${battle?.turn}-${attacker.id}-${defender.id}`)) % 21) / 100;
  const base = Math.max(1, attacker.attack + attacker.attackMod - (defender.defense + defender.defenseMod) * 0.5);
  const damage = Math.max(1, Math.round(base * attribute * terrain * random * skillPower));
  const note = `${attribute > 1 ? "属性有利" : attribute < 1 ? "属性不利" : "属性等倍"} / ${terrain > 1 ? "土地有利" : terrain < 1 ? "土地不利" : "土地等倍"}`;
  return { damage, note };
}

function attributeMultiplier(attacker, defender) {
  if (attacker === "特殊") return 1.08;
  if (defender === "特殊") return 1;
  if (attributeAdvantage[attacker] === defender) return 1.3;
  if (attributeAdvantage[defender] === attacker) return 0.7;
  return 1;
}

function terrainMultiplier(attacker, defender) {
  if (terrainAdvantage[attacker] === defender) return 1.15;
  if (terrainAdvantage[defender] === attacker) return 0.9;
  return 1;
}

async function checkKnockout() {
  for (const side of ["player", "enemy"]) {
    const active = getActive(side);
    if (active.currentHp > 0) continue;
    renderBattle();
    markFighterDefeated(side);
    addLog({
      type: "knockout",
      actor: side === "player" ? "あなた" : battle.opponentName,
      cardName: active.name,
      title: "戦闘不能",
      detail: `${active.name}が倒れた`,
      meta: "DOWN",
    });
    await wait(650);
    battle[`${side}Index`] += 1;
    if (battle[`${side}Index`] >= 5) {
      endBattle(side === "enemy" ? "win" : "lose");
      return;
    }
    addLog({
      type: "system",
      title: "次のカード",
      detail: `${side === "player" ? "あなた" : battle.opponentName}は次のカードを繰り出した`,
    });
  }
}

function endBattle(result) {
  battle.ended = true;
  elements.battleActions.classList.add("hidden");
  addLog({
    type: result === "win" ? "win" : "lose",
    title: result === "win" ? "勝利" : "敗北",
    detail: result === "win" ? `${battle.opponentName}の5体をすべて倒しました。` : "こちらの5体が倒されました。",
  });
  history.unshift({
    id: uid("battle"),
    date: new Date().toISOString(),
    type: battle.mode === "friend" ? "Friend" : "CPU",
    result,
    difficulty: battle.mode === "friend" ? "challenge" : battle.difficulty,
    opponentName: battle.opponentName,
    deckName: decks[0]?.name || "メインデッキ",
  });
  persistCurrentAccount();
  renderHistory();
  renderBattle();
}

function renderBattle() {
  if (!battle) return;
  elements.playerActive.classList.remove("defeated");
  elements.enemyActive.classList.remove("defeated");
  elements.playerActive.innerHTML = fighterTemplate(getActive("player"), "あなた", battle.playerIndex);
  elements.enemyActive.innerHTML = fighterTemplate(getActive("enemy"), battle.opponentName, battle.enemyIndex);
  renderBattleButtons();
}

function renderBattleButtons() {
  const attackButton = elements.battleActions.querySelector('[data-action="attack"]');
  const skillButton = elements.battleActions.querySelector('[data-action="skill"]');
  if (!attackButton || !skillButton) return;
  if (!battle || battle.ended) {
    attackButton.disabled = true;
    skillButton.disabled = true;
    skillButton.textContent = "スキル";
    return;
  }
  const player = getActive("player");
  attackButton.disabled = false;
  skillButton.disabled = !player || !hasEnoughMp(player);
  skillButton.textContent = player ? `スキル (${player.skillCost}MP)` : "スキル";
}

function fighterTemplate(card, label, index) {
  if (!card) return `<h3>${label}</h3><p>残りなし</p>`;
  const hpRate = `${Math.round((card.currentHp / card.hp) * 100)}%`;
  const mpRate = `${Math.round((card.currentMp / card.maxMp) * 100)}%`;
  const attackDelta = card.attackMod || 0;
  const defenseDelta = card.defenseMod || 0;
  const speedDelta = card.speedMod || 0;
  return `
    <div class="fighter-header">
      <p class="eyebrow">${label} ${index + 1}番手</p>
      ${card.currentHp <= 0 ? '<span class="down-badge">DOWN</span>' : ""}
    </div>
    <h3>${card.name}</h3>
    <div class="hp-row"><strong>HP ${card.currentHp} / ${card.hp}</strong><span>${card.attribute} / ${card.terrainType}</span></div>
    <div class="hp-bar"><div class="hp-fill" style="--hp:${hpRate}"></div></div>
    <div class="hp-row"><strong>MP ${card.currentMp} / ${card.maxMp}</strong><span>スキル消費 ${card.skillCost}MP</span></div>
    <div class="mp-bar"><div class="mp-fill" style="--mp:${mpRate}"></div></div>
    <div class="live-stats">
      <span>攻 ${card.attack + attackDelta} <b class="${modifierClass(attackDelta)}">${formatDelta(attackDelta)}</b></span>
      <span>防 ${card.defense + defenseDelta} <b class="${modifierClass(defenseDelta)}">${formatDelta(defenseDelta)}</b></span>
      <span>速 ${card.speed + speedDelta} <b class="${modifierClass(speedDelta)}">${formatDelta(speedDelta)}</b></span>
    </div>
    <p class="skill-text">${card.skillName}: ${card.skillDescription}</p>
  `;
}

function formatDelta(value) {
  if (!value) return "+0";
  return value > 0 ? `+${value}` : `${value}`;
}

function modifierClass(value) {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "flat";
}

function markFighterDefeated(side) {
  const element = side === "player" ? elements.playerActive : elements.enemyActive;
  element.classList.add("defeated");
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function addLog(message) {
  const item = document.createElement("li");
  const type = message.type || "system";
  item.className = `battle-log-item ${type}`;
  item.innerHTML = `
    <div class="log-topline">
      <span class="log-badge ${type}">${logLabel(type)}</span>
      ${message.actor ? `<span class="log-actor">${message.actor}</span>` : ""}
      ${message.cardName ? `<strong class="log-card-name">${message.cardName}</strong>` : ""}
    </div>
    <p class="log-title">${message.title || ""}</p>
    ${message.detail ? `<p class="log-detail">${message.detail}</p>` : ""}
    ${message.meta ? `<p class="log-meta">${message.meta}</p>` : ""}
  `;
  elements.battleLog.prepend(item);
}

function logLabel(type) {
  return {
    system: "SYSTEM",
    turn: "TURN",
    attack: "ATTACK",
    skill: "SKILL",
    knockout: "KO",
    win: "WIN",
    lose: "LOSE",
  }[type] || "LOG";
}

function actionLabel(action) {
  return { attack: "通常攻撃", skill: "スキル" }[action];
}

function renderHistory() {
  elements.historyList.innerHTML = profile
    ? history.length
      ? history
          .map(
            (item) =>
              `<article class="history-item"><strong>${item.result === "win" ? "勝利" : "敗北"}</strong> / ${item.type} / ${
                item.opponentName || item.difficulty
              } / ${new Date(item.date).toLocaleString("ja-JP")}</article>`,
          )
          .join("")
      : `<p class="muted">まだ戦績がありません。</p>`
    : `<p class="muted">ログインすると戦績が保存されます。</p>`;
}

function encodePayload(data) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodePayload(encoded) {
  const normalized = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4 || 4)) % 4);
  return JSON.parse(decodeURIComponent(escape(atob(padded))));
}

function sanitizeCardForShare(card) {
  return {
    id: card.id,
    name: card.name,
    locationName: card.locationName,
    temperature: card.temperature,
    humidity: card.humidity,
    terrainType: card.terrainType,
    attribute: card.attribute,
    rarity: card.rarity,
    hp: card.hp,
    attack: card.attack,
    defense: card.defense,
    speed: card.speed,
    skillName: card.skillName,
    skillType: card.skillType,
    skillDescription: card.skillDescription,
    role: card.role,
    skillCost: card.skillCost,
    maxMp: card.maxMp,
  };
}

function createFriendChallenge() {
  if (!requireLogin()) return;
  const deck = selectedDeckIds.map((id) => cards.find((card) => card.id === id)).filter(Boolean);
  const validation = validateDeck(deck);
  if (!validation.valid) {
    elements.challengeStatus.textContent = `QR作成前にデッキを整えてください: ${validation.messages.join(" / ")}`;
    return;
  }
  const payload = {
    version: 1,
    type: "climate-card-battle-challenge",
    nickname: profile.nickname,
    createdAt: new Date().toISOString(),
    deck: deck.map(sanitizeCardForShare),
  };
  const code = encodePayload(payload);
  const qrData = encodeURIComponent(code);
  elements.challengeCode.value = code;
  elements.challengePayload.value = code;
  elements.challengeQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}`;
  elements.challengeQr.alt = `${profile.nickname} の対戦QR`;
  elements.challengeStatus.textContent = "QRコードを友達に読み取ってもらってください。";
}

function importFriendChallenge(code) {
  try {
    const payload = decodePayload(code.trim());
    if (payload.type !== "climate-card-battle-challenge" || !Array.isArray(payload.deck) || payload.deck.length !== 5) {
      throw new Error("invalid payload");
    }
    friendChallenge = payload;
    renderFriendBattle();
    elements.friendBattleStatus.textContent = `${payload.nickname} のデッキを読み込みました。`;
  } catch {
    elements.friendBattleStatus.textContent = "QRコードまたはコードの読み込みに失敗しました。";
  }
}

function renderFriendBattle() {
  elements.importedOpponent.innerHTML = friendChallenge
    ? `<article class="history-item"><strong>${friendChallenge.nickname}</strong><br><span class="meta">5枚デッキ / 作成 ${new Date(friendChallenge.createdAt).toLocaleString("ja-JP")}</span></article>`
    : `<p class="muted">まだ友達デッキを読み込んでいません。</p>`;
  elements.startFriendBattle.disabled = !profile || !friendChallenge;
}

async function startScan() {
  if (!("BarcodeDetector" in window)) {
    elements.friendBattleStatus.textContent = "このブラウザはQRスキャンAPI未対応です。コード貼り付けを使ってください。";
    return;
  }
  try {
    stopScan();
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    elements.scanVideo.srcObject = scanStream;
    elements.scanVideo.classList.remove("hidden");
    elements.stopScan.classList.remove("hidden");
    const detector = new BarcodeDetector({ formats: ["qr_code"] });
    scanTimer = window.setInterval(async () => {
      if (!elements.scanVideo.videoWidth) return;
      const codes = await detector.detect(elements.scanVideo);
      if (!codes.length) return;
      elements.challengePayload.value = codes[0].rawValue;
      importFriendChallenge(codes[0].rawValue);
      stopScan();
    }, 600);
  } catch {
    elements.friendBattleStatus.textContent = "カメラ起動に失敗しました。権限設定を確認してください。";
  }
}

function stopScan() {
  if (scanTimer) {
    clearInterval(scanTimer);
    scanTimer = null;
  }
  if (scanStream) {
    scanStream.getTracks().forEach((track) => track.stop());
    scanStream = null;
  }
  elements.scanVideo.srcObject = null;
  elements.scanVideo.classList.add("hidden");
  elements.stopScan.classList.add("hidden");
}

function seedCards() {
  const samples = [
    ["神山まるごと高専", 24, 68, "学校"],
    ["駅前ロータリー", 29, 58, "駅前"],
    ["清流の道", 26, 65, "川辺"],
    ["杉の山道", 18, 55, "山間部"],
    ["朝の公園", 21, 74, "公園"],
  ];
  cards.push(...samples.map(([locationName, temperature, humidity, terrainType]) => createCard({ locationName, temperature, humidity, terrainType, lat: null, lng: null })));
  persistCurrentAccount();
  renderAll();
}

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((tab) => tab.classList.toggle("active", tab === button));
    document.querySelectorAll(".view").forEach((view) => view.classList.toggle("hidden", view.id !== `view-${button.dataset.view}`));
  });
});

elements.authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const action = event.submitter?.value;
  const nickname = elements.authNickname.value.trim();
  const passphrase = elements.authPassphrase.value.trim();
  if (!nickname || !passphrase) {
    elements.authStatus.textContent = "ニックネームと合言葉を入力してください。";
    return;
  }
  const accountId = nickname.toLowerCase();
  const passHash = await hashPassphrase(passphrase);
  if (action === "register") {
    if (accounts[accountId]) {
      elements.authStatus.textContent = "そのニックネームは既に登録されています。ログインしてください。";
      return;
    }
    accounts[accountId] = {
      id: accountId,
      nickname,
      passHash,
      createdAt: new Date().toISOString(),
      cards: [],
      decks: [],
      history: [],
    };
    session = { accountId };
    persistAccounts();
    save(STORAGE_KEYS.session, session);
    refreshAccountState();
    renderAll();
    return;
  }
  const account = accounts[accountId];
  if (!account || account.passHash !== passHash) {
    elements.authStatus.textContent = "ログインに失敗しました。ニックネームまたは合言葉を確認してください。";
    return;
  }
  session = { accountId };
  save(STORAGE_KEYS.session, session);
  refreshAccountState();
  renderAll();
});

elements.logoutButton.addEventListener("click", () => {
  stopScan();
  session = null;
  battle = null;
  friendChallenge = null;
  save(STORAGE_KEYS.session, session);
  refreshAccountState();
  renderAll();
});

elements.cardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!requireLogin()) return;
  const card = createCard({
    locationName: elements.locationName.value.trim(),
    temperature: Number(elements.temperature.value),
    humidity: Number(elements.humidity.value),
    terrainType: elements.terrainType.value,
    lat: elements.lat.value ? Number(elements.lat.value) : null,
    lng: elements.lng.value ? Number(elements.lng.value) : null,
  });
  cards.unshift(card);
  persistCurrentAccount();
  elements.latestCard.classList.remove("empty");
  elements.latestCard.innerHTML = cardTemplate(card);
  renderAll();
});

document.querySelector("#geo-button").addEventListener("click", () => {
  if (!navigator.geolocation) {
    elements.latestCard.textContent = "このブラウザでは位置情報を利用できません。";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      elements.lat.value = position.coords.latitude.toFixed(6);
      elements.lng.value = position.coords.longitude.toFixed(6);
      elements.locationName.value ||= "現在地周辺";
    },
    () => {
      elements.latestCard.textContent = "位置情報の取得に失敗しました。手入力でもカード生成できます。";
    },
  );
});

[elements.filterRarity, elements.filterTerrain].forEach((select) => select.addEventListener("change", renderCards));

elements.deckPicker.addEventListener("click", (event) => {
  if (!requireLogin()) return;
  const button = event.target.closest("[data-card-id]");
  if (!button) return;
  const id = button.dataset.cardId;
  if (selectedDeckIds.includes(id) || selectedDeckIds.length >= 5) return;
  selectedDeckIds.push(id);
  renderDeck();
});

elements.deckSlots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-id]");
  if (!button) return;
  selectedDeckIds = selectedDeckIds.filter((id) => id !== button.dataset.removeId);
  renderDeck();
});

elements.saveDeck.addEventListener("click", () => {
  if (!requireLogin()) return;
  const selectedCards = selectedDeckIds.map((id) => cards.find((card) => card.id === id)).filter(Boolean);
  const validation = validateDeck(selectedCards);
  if (!validation.valid) return;
  decks = [{ deckId: "deck_1", name: "メインデッキ", cards: [...selectedDeckIds], order: [...selectedDeckIds], cost: validation.cost }];
  persistCurrentAccount();
  elements.deckWarning.textContent = "メインデッキを保存しました。";
});

elements.startBattle.addEventListener("click", startCpuBattle);
elements.battleActions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) runTurn(button.dataset.action);
});
elements.createChallenge.addEventListener("click", createFriendChallenge);
elements.importChallenge.addEventListener("click", () => importFriendChallenge(elements.challengePayload.value));
elements.startFriendBattle.addEventListener("click", startFriendBattle);
elements.startScan.addEventListener("click", startScan);
elements.stopScan.addEventListener("click", stopScan);
elements.seedButton.addEventListener("click", () => {
  if (!requireLogin()) return;
  seedCards();
});
elements.resetButton.addEventListener("click", () => {
  stopScan();
  localStorage.removeItem(STORAGE_KEYS.accounts);
  localStorage.removeItem(STORAGE_KEYS.session);
  location.reload();
});

init();
