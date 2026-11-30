(function() {
  let audioPlayed = false;
  function playStartupMelody() {
    if (audioPlayed) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();
      audioPlayed = true;
      const now = ctx.currentTime;
      const notes = [
        { freq: 261.63, start: 0.05, dur: 0.70, vol: 0.14 },
        { freq: 329.63, start: 0.65, dur: 0.70, vol: 0.14 },
        { freq: 392.00, start: 1.25, dur: 0.75, vol: 0.15 },
        { freq: 493.88, start: 1.90, dur: 0.75, vol: 0.15 },
        { freq: 523.25, start: 2.55, dur: 0.90, vol: 0.17 },
        { freq: 392.00, start: 3.30, dur: 0.65, vol: 0.13 },
        { freq: 523.25, start: 3.85, dur: 1.15, vol: 0.18 }
      ];
      notes.forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.start);
        gain.gain.setValueAtTime(0.0001, now + n.start);
        gain.gain.exponentialRampToValueAtTime(n.vol, now + n.start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.05);
      });
    } catch (e) {}
  }

  playStartupMelody();
  const unlockAudio = () => {
    playStartupMelody();
    document.removeEventListener('pointerdown', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
  };
  document.addEventListener('pointerdown', unlockAudio, { once: true });
  document.addEventListener('touchstart', unlockAudio, { once: true });

  const soundBtn = document.getElementById("soundToggleBtn");
  if (soundBtn) {
    soundBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      audioPlayed = false;
      playStartupMelody();
    });
  }

  const splash = document.getElementById("appSplashScreen");
  const stepText = document.getElementById("splashStepText");
  if (splash) {
    setTimeout(() => { if (stepText) stepText.textContent = "Indicizzazione manuali d'uso La Nordica..."; }, 1600);
    setTimeout(() => { if (stepText) stepText.textContent = "Inizializzazione lettura ottica errori & targhette..."; }, 3300);
    setTimeout(() => {
      splash.style.opacity = "0";
      splash.style.pointerEvents = "none";
      setTimeout(() => { splash.style.display = "none"; }, 600);
    }, 4500);
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();

const NORDICA_MODELS = {
  "Stufa ad Aria": [
    "Teorema Plus", "Marilena Plus", "Dorina", "Giusy Plus", "Tosca Plus",
    "Iside", "Viviana Plus", "Rosy", "Ketty", "Souvenir Lux", "Souvenir Steel",
    "Serena", "Terry Plus", "Falo 1CP", "Leyla", "Costanza", "Gemma",
    "Annalisa", "Raffaella", "Fedora", "Debby", "Amika", "Noemi",
    "Dahiana Plus", "Candy", "Sweet", "Tania Plus", "Alba", "Lisa Plus"
  ],
  "Stufa Idro": [
    "Marilena Plus Idro", "Giusy Plus Idro", "Tosca Plus Idro", "Iside Idro",
    "Viviana Plus Idro", "Costanza Idro", "Raffaella Idro", "Lucrezia Idro",
    "Duchessa Idro", "Duchessa Idro Steel", "Melinda Idro", "Melinda Idro Steel",
    "Graziosa Lux Plus Idro", "Emma Plus Idro", "Virna Idro", "HP15", "HP22",
    "HP30", "LP14", "LP20", "LP30", "TermoRossella Plus", "TermoSuprema"
  ]
};

const quotaControlBar = document.getElementById("quotaControlInner");
const quotaDot = document.getElementById("quotaDot");
const quotaTitleText = document.getElementById("quotaTitleText");
const quotaSubText = document.getElementById("quotaSubText");
const toggleQuotaPauseBtn = document.getElementById("toggleQuotaPauseBtn");
const pauseBtnIcon = document.getElementById("pauseBtnIcon");
const pauseBtnLabel = document.getElementById("pauseBtnLabel");

const stoveCategorySelect = document.getElementById("stoveCategorySelect");
const stoveModelSelect = document.getElementById("stoveModelSelect");
const customModelContainer = document.getElementById("customModelContainer");
const customModelInput = document.getElementById("customModelInput");
const brandSubtitle = document.getElementById("brandSubtitle");

const liveCameraBox = document.getElementById("liveCameraBox");
const liveCameraVideo = document.getElementById("liveCameraVideo");
const liveCameraBtn = document.getElementById("liveCameraBtn");
const liveCameraBtnText = document.getElementById("liveCameraBtnText");
const cameraPhotoInput = document.getElementById("cameraPhotoInput");
const galleryPhotoInput = document.getElementById("galleryPhotoInput");
const photoPreviewBox = document.getElementById("photoPreviewBox");
const photoPreviewImg = document.getElementById("photoPreviewImg");
const clearPhotoBtn = document.getElementById("clearPhotoBtn");

const manualFaultInput = document.getElementById("manualFaultInput");
const searchManualBtn = document.getElementById("searchManualBtn");
const contactCatBtn = document.getElementById("contactCatBtn");
const resetAllBtn = document.getElementById("resetAllBtn");

const alertBox = document.getElementById("alertBox");
const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");
const alertActionBtn = document.getElementById("alertActionBtn");
const closeAlertBtn = document.getElementById("closeAlertBtn");
const loadingBox = document.getElementById("loadingBox");

const resultSection = document.getElementById("resultSection");
const resBrandBadge = document.getElementById("resBrandBadge");
const resModelTitle = document.getElementById("resModelTitle");
const resTechSpecs = document.getElementById("resTechSpecs");
const resVisionBox = document.getElementById("resVisionBox");
const resVisionNote = document.getElementById("resVisionNote");
const resManualSummary = document.getElementById("resManualSummary");
const officialManualLink = document.getElementById("officialManualLink");
const googlePdfSearchLink = document.getElementById("googlePdfSearchLink");
const resFaultTitle = document.getElementById("resFaultTitle");
const resFaultExplanation = document.getElementById("resFaultExplanation");
const resUserChecksList = document.getElementById("resUserChecksList");
const resultCatBtn = document.getElementById("resultCatBtn");
const shareResultBtn = document.getElementById("shareResultBtn");
const shareResultText = document.getElementById("shareResultText");

const catModal = document.getElementById("catModal");
const closeCatModalBtn = document.getElementById("closeCatModalBtn");
const catModalModelText = document.getElementById("catModalModelText");
const catModalFaultText = document.getElementById("catModalFaultText");
const copyCatSummaryBtn = document.getElementById("copyCatSummaryBtn");
const copyCatSummaryText = document.getElementById("copyCatSummaryText");

const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const demoModeToggle = document.getElementById("demoModeToggle");
const apiKeyInput = document.getElementById("apiKeyInput");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const clearKeyBtn = document.getElementById("clearKeyBtn");

const historyBtn = document.getElementById("historyBtn");
const historyBadge = document.getElementById("historyBadge");
const historyModal = document.getElementById("historyModal");
const closeHistoryBtn = document.getElementById("closeHistoryBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const historyList = document.getElementById("historyList");

const infoBtn = document.getElementById("infoBtn");
const infoModal = document.getElementById("infoModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const gotItBtn = document.getElementById("gotItBtn");

let liveStream = null;
let isLiveCameraOpen = false;
let uploadedPhotoBase64 = "";
let uploadedPhotoMime = "image/jpeg";
let inMemoryApiKey = "";
let lastSearchReport = null;

function safeGetItem(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function safeSetItem(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function safeRemoveItem(k) { try { localStorage.removeItem(k); } catch (e) {} }

function populateModelsForCategory(category, savedModel = "") {
  const models = NORDICA_MODELS[category] || [];
  stoveModelSelect.innerHTML = "";
  models.forEach(m => stoveModelSelect.add(new Option(m, m)));
  stoveModelSelect.add(new Option("+ Inserire modello", "__CUSTOM__"));
  if (savedModel && models.includes(savedModel)) {
    stoveModelSelect.value = savedModel;
    customModelContainer.classList.add("hidden");
  } else if (savedModel === "__CUSTOM__") {
    stoveModelSelect.value = "__CUSTOM__";
    customModelContainer.classList.remove("hidden");
  } else {
    stoveModelSelect.selectedIndex = 0;
    customModelContainer.classList.add("hidden");
  }
  updateHeaderSubtitle();
}

function getSelectedModelName() {
  return stoveModelSelect.value === "__CUSTOM__"
    ? ((customModelInput.value || "").trim() || "Modello Custom")
    : (stoveModelSelect.value || "Teorema Plus");
}

function getFullStoveName() {
  return "LA NORDICA " + getSelectedModelName();
}

function updateHeaderSubtitle() {
  if (brandSubtitle) brandSubtitle.textContent = "Modello: " + getSelectedModelName() + " • Manuali";
}

// CONTATORE QUOTA GIORNALIERA
const DAILY_QUOTA_LIMIT = 20;
function getTodayDateKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function getUsedQuotaToday() {
  const savedDate = safeGetItem("nordica_manual_quota_date");
  const today = getTodayDateKey();
  if (savedDate !== today) {
    safeSetItem("nordica_manual_quota_date", today);
    safeSetItem("nordica_manual_quota_used", "0");
    return 0;
  }
  return parseInt(safeGetItem("nordica_manual_quota_used") || "0", 10) || 0;
}
function incrementUsedQuotaToday() {
  safeSetItem("nordica_manual_quota_date", getTodayDateKey());
  safeSetItem("nordica_manual_quota_used", String(getUsedQuotaToday() + 1));
  updateQuotaUI();
}
function updateQuotaUI() {
  const used = getUsedQuotaToday();
  const remaining = Math.max(0, DAILY_QUOTA_LIMIT - used);
  const isPaused = demoModeToggle.checked;
  if (!quotaControlBar) return;
  if (isPaused) {
    quotaControlBar.className = "rounded-2xl px-3.5 py-3 bg-amber-950/90 border-2 border-amber-400 flex items-center justify-between gap-2 shadow-xl transition";
    quotaDot.className = "w-3.5 h-3.5 rounded-full bg-amber-400 animate-pulse shrink-0";
    quotaTitleText.textContent = "⏸ Pausa • Usate: " + used + "/" + DAILY_QUOTA_LIMIT + " (" + remaining + " disp.)";
    quotaTitleText.className = "text-[11px] sm:text-xs font-extrabold text-amber-200 leading-tight break-words";
    quotaSubText.textContent = "Risparmio attivo (Demo)";
    toggleQuotaPauseBtn.className = "shrink-0 px-2.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] sm:text-[11px] font-extrabold flex items-center gap-1 shadow transition";
    pauseBtnIcon.textContent = "▶";
    pauseBtnLabel.textContent = "Riprendi AI";
  } else {
    quotaControlBar.className = "rounded-2xl px-3.5 py-3 bg-emerald-950/90 border-2 border-emerald-400 flex items-center justify-between gap-2 shadow-xl transition";
    quotaDot.className = remaining > 6 ? "w-3.5 h-3.5 rounded-full bg-emerald-400 shrink-0" : (remaining > 0 ? "w-3.5 h-3.5 rounded-full bg-amber-400 shrink-0" : "w-3.5 h-3.5 rounded-full bg-red-500 shrink-0");
    quotaTitleText.textContent = "Analisi oggi: " + used + "/" + DAILY_QUOTA_LIMIT + " (" + remaining + " disp.)";
    quotaTitleText.className = "text-[11px] sm:text-xs font-extrabold text-white leading-tight break-words";
    quotaSubText.textContent = remaining > 0 ? "AI attiva • Reset 24h" : "Quota finita • Usa Risparmio";
    toggleQuotaPauseBtn.className = "shrink-0 px-2.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-[10px] sm:text-[11px] font-extrabold flex items-center gap-1 shadow transition";
    pauseBtnIcon.textContent = "⏸";
    pauseBtnLabel.textContent = "Pausa / Risparmio";
  }
}

// INIZIALIZZAZIONE STATO
const initialCategory = safeGetItem("nordica_manual_category") || "Stufa ad Aria";
stoveCategorySelect.value = initialCategory;
if (safeGetItem("nordica_manual_custom_model")) customModelInput.value = safeGetItem("nordica_manual_custom_model");
populateModelsForCategory(initialCategory, safeGetItem("nordica_manual_model") || "");
demoModeToggle.checked = safeGetItem("nordica_manual_demo_mode") === "true";
updateQuotaUI();

toggleQuotaPauseBtn.addEventListener("click", () => {
  demoModeToggle.checked = !demoModeToggle.checked;
  safeSetItem("nordica_manual_demo_mode", demoModeToggle.checked ? "true" : "false");
  updateQuotaUI();
});

stoveCategorySelect.addEventListener("change", () => {
  safeSetItem("nordica_manual_category", stoveCategorySelect.value);
  populateModelsForCategory(stoveCategorySelect.value, "");
  safeSetItem("nordica_manual_model", stoveModelSelect.value);
});

stoveModelSelect.addEventListener("change", () => {
  safeSetItem("nordica_manual_model", stoveModelSelect.value);
  if (stoveModelSelect.value === "__CUSTOM__") {
    customModelContainer.classList.remove("hidden");
    customModelInput.focus();
  } else {
    customModelContainer.classList.add("hidden");
  }
  updateHeaderSubtitle();
});

customModelInput.addEventListener("input", () => {
  safeSetItem("nordica_manual_custom_model", customModelInput.value);
  updateHeaderSubtitle();
});

// PULSANTI RAPIDI GUASTO
document.querySelectorAll(".quick-fault-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    manualFaultInput.value = btn.getAttribute("data-quick-fault") || "";
    manualFaultInput.focus();
  });
});

// FOTOCAMERA DIRETTA IN APP + SCATTO/GALLERIA
function stopLiveCamera() {
  if (liveStream) {
    liveStream.getTracks().forEach(t => t.stop());
    liveStream = null;
  }
  isLiveCameraOpen = false;
  liveCameraVideo.srcObject = null;
  liveCameraBox.classList.add("hidden");
  liveCameraBtnText.textContent = "Attiva Fotocamera (Errore / Targhetta)";
  liveCameraBtn.className = "col-span-2 py-2.5 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-orange-300 font-bold text-xs border border-orange-500/40 flex items-center justify-center gap-2 transition";
}

async function openLiveCamera() {
  hideAlert();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showAlert("Fotocamera diretta non disponibile in questa finestra. Usa il tasto 'Scatta da Sistema' qui sotto.", false, "📷 Fotocamera non disponibile");
    return;
  }
  try {
    try {
      liveStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
    } catch (e) {
      liveStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    liveCameraVideo.srcObject = liveStream;
    await liveCameraVideo.play();
    isLiveCameraOpen = true;
    photoPreviewBox.classList.add("hidden");
    liveCameraBox.classList.remove("hidden");
    liveCameraBtnText.textContent = "📸 Scatta Foto Adesso";
    liveCameraBtn.className = "col-span-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition";
  } catch (err) {
    showAlert("Permesso fotocamera negato sul telefono! Vai in Impostazioni > App > Nordica Manual AI > Autorizzazioni > Fotocamera e seleziona Consenti, oppure usa 'Scatta da Sistema'.", false, "📷 Attiva permesso Fotocamera");
  }
}

function captureFromLiveCamera() {
  if (!liveCameraVideo.videoWidth) return;
  const canvas = document.createElement("canvas");
  const maxW = 900;
  const scale = liveCameraVideo.videoWidth > maxW ? maxW / liveCameraVideo.videoWidth : 1;
  canvas.width = Math.round(liveCameraVideo.videoWidth * scale);
  canvas.height = Math.round(liveCameraVideo.videoHeight * scale);
  canvas.getContext("2d").drawImage(liveCameraVideo, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
  uploadedPhotoBase64 = dataUrl.split(",")[1];
  uploadedPhotoMime = "image/jpeg";
  photoPreviewImg.src = dataUrl;
  stopLiveCamera();
  photoPreviewBox.classList.remove("hidden");
  clearPhotoBtn.classList.remove("hidden");
}

liveCameraBtn.addEventListener("click", () => {
  if (!isLiveCameraOpen) openLiveCamera();
  else captureFromLiveCamera();
});

function handlePhotoSelected(file) {
  if (!file) return;
  stopLiveCamera();
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxW = 900;
      const scale = img.width > maxW ? maxW / img.width : 1;
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL("image/jpeg", 0.82);
      uploadedPhotoBase64 = compressed.split(",")[1];
      uploadedPhotoMime = "image/jpeg";
      photoPreviewImg.src = compressed;
      photoPreviewBox.classList.remove("hidden");
      clearPhotoBtn.classList.remove("hidden");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

cameraPhotoInput.addEventListener("change", e => { handlePhotoSelected(e.target.files[0]); cameraPhotoInput.value = ""; });
galleryPhotoInput.addEventListener("change", e => { handlePhotoSelected(e.target.files[0]); galleryPhotoInput.value = ""; });
clearPhotoBtn.addEventListener("click", () => {
  stopLiveCamera();
  uploadedPhotoBase64 = "";
  photoPreviewImg.src = "";
  photoPreviewBox.classList.add("hidden");
  clearPhotoBtn.classList.add("hidden");
});

// AVVISI & MODALI
function showAlert(msg, showKeyBtn = false, title = "⚠️ Attenzione") {
  alertTitle.textContent = title;
  alertMessage.textContent = msg;
  alertBox.classList.remove("hidden");
  if (showKeyBtn) alertActionBtn.classList.remove("hidden");
  else alertActionBtn.classList.add("hidden");
}
function hideAlert() {
  alertBox.classList.add("hidden");
  alertActionBtn.classList.add("hidden");
}
closeAlertBtn.addEventListener("click", hideAlert);
alertActionBtn.addEventListener("click", () => settingsModal.classList.remove("hidden"));

function openCatModal() {
  const model = lastSearchReport ? lastSearchReport.fullModel : getFullStoveName();
  const fault = (manualFaultInput.value || "").trim() || (lastSearchReport ? lastSearchReport.faultTitle : "Richiesta assistenza / verifica tecnica");
  catModalModelText.textContent = model;
  catModalFaultText.textContent = "Segnalazione: " + fault;
  catModal.classList.remove("hidden");
}
contactCatBtn.addEventListener("click", openCatModal);
resultCatBtn.addEventListener("click", openCatModal);
closeCatModalBtn.addEventListener("click", () => catModal.classList.add("hidden"));

copyCatSummaryBtn.addEventListener("click", () => {
  const model = catModalModelText.textContent;
  const fault = catModalFaultText.textContent;
  const txt = "RICHIESTA ASSISTENZA C.A.T. - " + model + " | " + fault;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  copyCatSummaryText.textContent = "✅ Riepilogo Copiato!";
  setTimeout(() => { copyCatSummaryText.textContent = "📋 Copia Riepilogo Guasto per il Tecnico"; }, 2200);
});

settingsBtn.addEventListener("click", () => settingsModal.classList.remove("hidden"));
closeSettingsBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
function getActiveApiKey() { return (inMemoryApiKey || safeGetItem("nordica_manual_api_key") || "").trim(); }
if (getActiveApiKey()) apiKeyInput.value = getActiveApiKey();

saveKeyBtn.addEventListener("click", () => {
  const val = apiKeyInput.value.trim();
  safeSetItem("nordica_manual_demo_mode", demoModeToggle.checked ? "true" : "false");
  updateQuotaUI();
  if (val) {
    inMemoryApiKey = val;
    safeSetItem("nordica_manual_api_key", val);
  }
  settingsModal.classList.add("hidden");
  hideAlert();
});
clearKeyBtn.addEventListener("click", () => {
  inMemoryApiKey = "";
  safeRemoveItem("nordica_manual_api_key");
  apiKeyInput.value = "";
});

infoBtn.addEventListener("click", () => infoModal.classList.remove("hidden"));
closeModalBtn.addEventListener("click", () => infoModal.classList.add("hidden"));
gotItBtn.addEventListener("click", () => infoModal.classList.add("hidden"));

// STORICO RICERCHE
function getHistory() { try { return JSON.parse(safeGetItem("nordica_manual_history") || "[]"); } catch { return []; } }
function saveToHistory(report) {
  const h = getHistory();
  h.unshift({
    id: Date.now(),
    date: new Date().toLocaleString("it-IT", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }),
    report
  });
  if (h.length > 20) h.pop();
  safeSetItem("nordica_manual_history", JSON.stringify(h));
  updateHistoryUI();
}
function updateHistoryUI() {
  const h = getHistory();
  if (h.length > 0) {
    historyBadge.textContent = h.length;
    historyBadge.classList.remove("hidden");
  } else {
    historyBadge.classList.add("hidden");
  }
  historyList.innerHTML = h.length === 0 ? '<p class="text-xs text-slate-400 text-center py-8">Nessuna ricerca salvata.</p>' : "";
  h.forEach(item => {
    const div = document.createElement("div");
    div.className = "p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-orange-500/40 cursor-pointer transition";
    div.innerHTML = '<div class="flex justify-between text-[10px] text-slate-400 mb-1"><span class="font-bold text-orange-300">' + item.report.fullModel + '</span><span>' + item.date + '</span></div><p class="text-xs font-bold text-white">' + item.report.faultTitle + '</p>';
    div.addEventListener("click", () => {
      renderReport(item.report);
      historyModal.classList.add("hidden");
    });
    historyList.appendChild(div);
  });
}
updateHistoryUI();
historyBtn.addEventListener("click", () => { updateHistoryUI(); historyModal.classList.remove("hidden"); });
closeHistoryBtn.addEventListener("click", () => historyModal.classList.add("hidden"));
clearHistoryBtn.addEventListener("click", () => { safeRemoveItem("nordica_manual_history"); updateHistoryUI(); });

// RISPOSTA DEMO / RISPARMIO
function buildDemoReport(category, modelName, faultText, hasPhoto) {
  const fullModel = "LA NORDICA " + modelName;
  const cleanFault = faultText || "Consultazione generale manuale d'uso e manutenzione ordinaria";
  let faultTitle = "Consultazione Manuale & Manutenzione Ordinaria";
  let faultExplanation = "Per " + fullModel + " (" + category + ") il libretto d'uso prevede la pulizia quotidiana del braciere a stufa fredda, il controllo del cassetto cenere e l'impiego di pellet certificato ENplus A1.";
  let checks = [
    "Verificare a stufa completamente fredda che i fori del braciere siano liberi da residui",
    "Controllare che il serbatoio contenga pellet asciutto e privo di segatura eccessiva sul fondo",
    "In caso di allarme persistente sul display, contattare un C.A.T. autorizzato La Nordica"
  ];

  const low = cleanFault.toLowerCase();
  if (low.includes("acc") || low.includes("al5") || low.includes("accensione")) {
    faultTitle = "Allarme Mancata Accensione (AL5 / NO ACC)";
    faultExplanation = "La stufa " + fullModel + " non ha rilevato l'aumento della temperatura fumi entro il tempo previsto in fase di avvio.";
    checks = [
      "A stufa fredda, svuotare completamente il braciere e verificare che appoggi correttamente nella sua sede",
      "Assicurarsi che nel serbatoio sia presente pellet e che non ci sia umidità",
      "Se il problema si ripete al riavvio, rivolgersi a un C.A.T. La Nordica per la verifica della candeletta o della sonda fumi"
    ];
  } else if (low.includes("dep") || low.includes("depression") || low.includes("tiraggio")) {
    faultTitle = "Allarme Depressione / Tiraggio Canna Fumaria (DEP)";
    faultExplanation = "Il pressostato di sicurezza di " + fullModel + " ha rilevato una depressione insufficiente in camera di combustione.";
    checks = [
      "Controllare a stufa fredda che la porta fuoco e il cassetto cenere siano chiusi ermeticamente",
      "Verificare la pulizia ordinaria della camera di combustione",
      "Contattare un C.A.T. abilitato per il controllo dei condotti fumi e del pressostato"
    ];
  } else if (low.includes("pellet") || low.includes("caric")) {
    faultTitle = "Mancato Carico Pellet nel Braciere";
    faultExplanation = "Durante il ciclo di lavoro il pellet non scende regolarmente nel crogiolo di " + fullModel + ".";
    checks = [
      "Controllare il livello nel serbatoio ed eliminare eventuale segatura accumulata sul fondo",
      "Verificare che non vi siano pellet troppo lunghi o corpi estranei nella tramoggia superiore",
      "Non aprire pannelli posteriori: se la coclea non gira rivolgersi al C.A.T. La Nordica"
    ];
  } else if (faultText) {
    faultTitle = "Analisi Segnalazione: " + faultText;
    faultExplanation = "In base alla documentazione tecnica per " + fullModel + ", la segnalazione indicata richiede il controllo delle condizioni di pulizia ordinaria e tiraggio prima di richiedere assistenza tecnica.";
  }

  return {
    fullModel,
    modelName,
    category,
    visionNote: hasPhoto ? "Analisi ottica eseguita sull'immagine acquisita: incrocio dati display/targhetta con il catalogo " + fullModel + "." : "",
    techSpecs: category + " • Documentazione Tecnica La Nordica-Extraflame",
    manualSummary: "Manuale d'uso e installazione per " + fullModel + ": istruzioni di accensione, regolazione potenza, pulizia ordinaria a freddo e tabella allarmi display.",
    faultTitle,
    faultExplanation,
    userChecks: checks
  };
}

function parseJsonSafe(rawText) {
  const cleaned = String(rawText || "").replace(/```json/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Risposta AI non in formato JSON valido");
  }
}

// RICERCA CON AI O MODALITA' DEMO
async function runManualAndFaultSearch() {
  hideAlert();
  stopLiveCamera();
  const category = stoveCategorySelect.value;
  const modelName = getSelectedModelName();
  const faultText = (manualFaultInput.value || "").trim();

  if (demoModeToggle.checked) {
    loadingBox.classList.remove("hidden");
    resultSection.classList.add("hidden");
    await new Promise(r => setTimeout(r, 650));
    const report = buildDemoReport(category, modelName, faultText, Boolean(uploadedPhotoBase64));
    renderReport(report);
    saveToHistory(report);
    loadingBox.classList.add("hidden");
    return;
  }

  const key = getActiveApiKey();
  if (!key) {
    showAlert("Chiave API non inserita. Tocca il tasto 🔑 in alto per inserirla oppure attiva Pausa / Risparmio per usare subito l'app in modalità Demo.", true, "🔑 Chiave API richiesta");
    return;
  }

  loadingBox.classList.remove("hidden");
  resultSection.classList.add("hidden");

  const prompt = "Sei un perito tecnico del servizio assistenza ufficiale La Nordica-Extraflame. " +
    "L'utente usa l'app proprietaria NORDICA MANUAL AI. " +
    "Dati inseriti dall'utente: Costruttore=LA NORDICA, Tipologia=" + category + ", Modello selezionato=" + modelName + ", " +
    "Guasto/Errore scritto manualmente='" + (faultText || "Nessun errore scritto a mano") + "'. " +
    (uploadedPhotoBase64
      ? "È ALLEGATA UNA FOTO: esaminala con massima attenzione. Può mostrare: " +
        "1) Un display/pannello comandi con un codice errore o LED accesi (leggi il codice anche se parziale o sfocato); " +
        "2) Una targhetta matricola rovinata, graffiata o sbiadita (ricostruisci il modello La Nordica dai frammenti di sigla, matricola o kW ancora leggibili); " +
        "3) Il frontale/estetica della stufa se la targhetta manca (identifica il modello La Nordica dalla forma del vetro, rivestimento e bocchette). " +
        "Spiega nel campo 'visionNote' cosa hai letto nella foto (codice display, dettagli targhetta rovinata o riconoscimento estetico stufa). "
      : "") +
    "REGOLE OBBLIGATORIE: Non consigliare MAI all'utente di aprire pannelli interni, toccare schede elettroniche, sensori o componenti interni; per ogni intervento interno rimanda sempre a un Centro Assistenza Tecnica (C.A.T.) abilitato La Nordica. " +
    "Rispondi SOLO in JSON valido con questa struttura esatta: " +
    '{"modelName":"...","visionNote":"...","techSpecs":"...","manualSummary":"...","faultTitle":"...","faultExplanation":"...","userChecks":["...","...","..."]}';

  const parts = [{ text: prompt }];
  if (uploadedPhotoBase64) {
    parts.push({ inlineData: { mimeType: uploadedPhotoMime, data: uploadedPhotoBase64 } });
  }

  try {
    const modelsPool = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
    let result = null;
    let lastErr = null;
    for (const m of modelsPool) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 22000);
      try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent?key=" + encodeURIComponent(key), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: { responseMimeType: "application/json" }
          })
        });
        clearTimeout(timer);
        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}));
          throw new Error(errJson?.error?.message || "Errore risposta server AI");
        }
        result = await res.json();
        if (result) break;
      } catch (e) {
        clearTimeout(timer);
        lastErr = e && e.name === "AbortError" ? new Error("Tempo di attesa scaduto durante la risposta AI.") : e;
      }
    }
    if (!result) throw lastErr || new Error("Connessione AI non riuscita.");

    const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = parseJsonSafe(rawText);
    incrementUsedQuotaToday();

    const finalModel = (parsed.modelName || modelName).trim();
    const report = {
      fullModel: finalModel.toUpperCase().startsWith("LA NORDICA") ? finalModel : ("LA NORDICA " + finalModel),
      modelName: finalModel,
      category,
      visionNote: (parsed.visionNote || "").trim(),
      techSpecs: parsed.techSpecs || (category + " • La Nordica-Extraflame"),
      manualSummary: parsed.manualSummary || ("Manuale d'uso e manutenzione per LA NORDICA " + finalModel),
      faultTitle: parsed.faultTitle || (faultText ? ("Analisi: " + faultText) : "Consultazione Manuale d'Uso"),
      faultExplanation: parsed.faultExplanation || "Verifica i parametri di pulizia ordinaria riportati nel libretto dell'apparecchio.",
      userChecks: Array.isArray(parsed.userChecks) && parsed.userChecks.length > 0 ? parsed.userChecks : [
        "Verificare a stufa fredda la pulizia del braciere",
        "Controllare la qualità del pellet utilizzato",
        "Contattare un C.A.T. autorizzato La Nordica per controlli tecnici"
      ]
    };

    renderReport(report);
    saveToHistory(report);
  } catch (err) {
    if (err && (err.message.includes("quota") || err.message.includes("Quota") || err.message.includes("429"))) {
      safeSetItem("nordica_manual_quota_used", String(DAILY_QUOTA_LIMIT));
      updateQuotaUI();
      showAlert("Quota giornaliera raggiunta! Attiva Pausa / Risparmio qui sopra per continuare subito in Modalità Demo.", true, "⏳ Quota AI Raggiunta");
    } else {
      showAlert(err ? err.message : "Errore durante la ricerca.", true, "⚠️ Errore Ricerca");
    }
  } finally {
    loadingBox.classList.add("hidden");
  }
}

function renderReport(report) {
  lastSearchReport = report;
  resBrandBadge.textContent = "LA NORDICA • " + report.category.toUpperCase();
  resModelTitle.textContent = report.fullModel;
  resTechSpecs.textContent = report.techSpecs;
  resManualSummary.textContent = report.manualSummary;

  if (report.visionNote) {
    resVisionNote.textContent = report.visionNote;
    resVisionBox.classList.remove("hidden");
  } else {
    resVisionNote.textContent = "";
    resVisionBox.classList.add("hidden");
  }

  const query = encodeURIComponent("manuale uso " + report.fullModel + " pdf");
  googlePdfSearchLink.href = "https://www.google.com/search?q=" + query;

  resFaultTitle.textContent = report.faultTitle;
  resFaultExplanation.textContent = report.faultExplanation;
  resUserChecksList.innerHTML = "";
  (report.userChecks || []).forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    resUserChecksList.appendChild(li);
  });

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

searchManualBtn.addEventListener("click", runManualAndFaultSearch);

resetAllBtn.addEventListener("click", () => {
  hideAlert();
  stopLiveCamera();
  manualFaultInput.value = "";
  uploadedPhotoBase64 = "";
  photoPreviewImg.src = "";
  photoPreviewBox.classList.add("hidden");
  clearPhotoBtn.classList.add("hidden");
  resultSection.classList.add("hidden");
  loadingBox.classList.add("hidden");
});

shareResultBtn.addEventListener("click", async () => {
  if (!lastSearchReport) return;
  const txt = "NORDICA MANUAL AI - " + lastSearchReport.fullModel + "\n" +
    lastSearchReport.faultTitle + ": " + lastSearchReport.faultExplanation;
  if (navigator.share) {
    try {
      await navigator.share({ title: lastSearchReport.fullModel, text: txt });
      return;
    } catch (e) {}
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  shareResultText.textContent = "✅ Copiato!";
  setTimeout(() => { shareResultText.textContent = "📤 Condividi Scheda"; }, 2200);
});
