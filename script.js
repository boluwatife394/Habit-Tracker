/* =====================================================================
   VerifyNG — script.js
   All app behaviour: language switching, tabs, NAFDAC number lookup,
   QR/scratch-code verification, camera scanning, reporting, the
   community "reports by state" tally, the manufacturer dashboard,
   and the USSD demo simulation.

   Everything runs inside one IIFE so nothing leaks into the global
   scope. Load this file AFTER the jsQR and qrcodejs <script> tags
   in index.html, since it uses both (jsQR for decoding, QRCode for
   drawing the demo codes).
   ===================================================================== */

(function(){
  // ---------- i18n ----------
  const dict = {
    en: {
      heroTitle:"Check am before you use am.",
      heroSub:"Look up a NAFDAC number, scan or type a product code, or see what other Nigerians have flagged nearby.",
      disclaimer:"This is a demo build with a small sample registry, not a live connection to NAFDAC. It shows how the real thing would work — don't use it to decide whether an actual product is safe.",
      tabNumber:"NAFDAC Number", tabCode:"Scan / Code", tabUssd:"USSD Demo", tabReport:"Report a Fake", tabCommunity:"Community", tabBrands:"For Brands",
      numTitle:"Look up a NAFDAC number", numSub:"Type the reg. number printed on the pack, e.g. 04-1234 or A11-0987.",
      numLabel:"NAFDAC registration number", numBtn:"Check number",
      numTryTitle:"Try a sample number", numTrySub:"Tap one to see how a result looks.",
      codeTitle:"Verify a product code", codeSub:"Scan the QR on the pack, or type the code you scratched off.",
      modeScan:"Scan QR", modeType:"Type code",
      camIdle:"Camera off — tap start to scan.", camStart:"Start camera", camStop:"Stop",
      camUnsupported:"This browser doesn't expose camera access here. Use \"Type code\" instead, or open this page directly in your phone's browser (not inside another app).",
      camNoDevice:"No camera was found on this device.",
      camBusy:"The camera seems to be in use by another app. Close it and try again.",
      camPolicyBlocked:"The camera was blocked — either you declined the permission prompt, or this view doesn't allow camera access. Try opening the link directly in your browser, or use \"Type code\".",
      camGeneric:"Couldn't start the camera. Try \"Type code\" instead.",
      codeLabel:"Product code", codeBtn:"Check code",
      demoQrTitle:"Test QR codes", demoQrSub:"Point another phone's camera at one of these to try the scanner.",
      reportTitle:"Report a suspected fake", reportSub:"Your report is shown to other people using this app, and helps build a picture of where fakes are showing up.",
      reportName:"Product name", reportNumber:"NAFDAC number (if visible)", reportLocation:"Where did you get it?",
      reportNote:"What made you suspicious?", reportBtn:"Submit report",
      communityTitle:"Recently reported", communitySub:"Shared by everyone using this app right now.", communityLoading:"Loading reports…",
      footer:"VerifyNG — a concept build. Sample data only, no live NAFDAC connection.",
      camDenied:"Couldn't reach the camera. You can switch to \"Type code\" instead.",
      camScanning:"Scanning… hold the code steady in the frame.",
      needInput:"Type or paste something first.",
      notFound:"Not found in the sample registry",
      notFoundBody:"We don't have this number in our demo data. That doesn't automatically mean it's fake — but a genuine NAFDAC number should also match the product name and manufacturer printed on the pack.",
      genuineTitle:"Matches our sample registry",
      codeInvalidTitle:"Not a recognized code",
      codeInvalidBody:"This code doesn't match anything in the sample list. A real product code that doesn't verify is one of the strongest signs of a fake.",
      codeUsedTitle:"Already verified once",
      codeGenuineTitle:"Verified — first use",
      codeGenuineBody:"This code hasn't been checked before, same as a fresh scratch card. It's now marked as used.",
      reportOk:"Thanks — your report was shared with the community list.",
      reportMissing:"Add at least a product name before submitting.",
      dbUnavailable:"Community sharing isn't available in this view, so reports are only saved on this device.",
      noReports:"No reports yet. Be the first to flag something suspicious.",
      ussdTitle:"USSD / feature-phone demo", ussdSub:"This simulates how VerifyNG would work over USSD for phones with no data — no internet needed for the real version of this flow.",
      ussdWelcome:"Welcome to VerifyNG\n1. Check NAFDAC number\n2. Check product code\n3. Report a fake",
      ussdAskNumber:"Enter NAFDAC number, then send:", ussdAskCode:"Enter product code, then send:",
      ussdSend:"Send", ussdBack:"Back to menu", ussdReport1:"Report a fake:\n1. I have the NAFDAC number\n2. I don't have it",
      ussdAskReportName:"Enter product name, then send:", ussdReportDone:"Thank you. Your report has been queued and will be shared once you have network.",
      mapTitle:"Reports by state", mapSub:"A simple tally, not a live map — grouped from the location text people typed in.",
      mapOther:"Other / unspecified",
      brandsTitle:"Register a product", brandsSub:"Manufacturers can add products here so shoppers can verify them from the NAFDAC Number tab, and see if any community reports mention them.",
      brandsBrand:"Company / brand name", brandsBatch:"Batch number", brandsExpiry:"Expiry",
      brandsSubmit:"Add product", brandsMissing:"Add at least a brand name, product name and NAFDAC number.",
      brandsOk:"Added. Shoppers can now find this in the NAFDAC Number tab.",
      brandsSearchTitle:"See where your product is mentioned", brandsSearchSub:"Search the community report feed by product name.",
      brandsSearchBtn:"Search reports", brandsSearchEmpty:"No community reports mention that yet — good sign.",
      brandsListTitle:"Registered so far", brandsListEmpty:"No brand-submitted products yet.",
      escalateEmail:"Report to NAFDAC (email)", escalateCall:"Call NAFDAC 0800-162-3322",
      genuineTitleBrand:"Matches a brand-registered product"
    },
    pcm: {
      heroTitle:"Check am before you use am.",
      heroSub:"Enter NAFDAC number, scan or type product code, or see wetin other people don flag near you.",
      disclaimer:"Na demo dis one, e get small sample data — e no dey connect to real NAFDAC. E dey show how di real thing go work — no use am to decide if real product safe.",
      tabNumber:"NAFDAC Number", tabCode:"Scan / Code", tabUssd:"USSD Demo", tabReport:"Report Fake", tabCommunity:"Community", tabBrands:"For Brands",
      numTitle:"Check NAFDAC number", numSub:"Type di reg number wey dey for di pack, e.g 04-1234 or A11-0987.",
      numLabel:"NAFDAC registration number", numBtn:"Check am",
      numTryTitle:"Try sample number", numTrySub:"Click one make you see how e go be.",
      codeTitle:"Verify product code", codeSub:"Scan di QR for di pack, or type di code wey you scratch.",
      modeScan:"Scan QR", modeType:"Type code",
      camIdle:"Camera off — press start to scan.", camStart:"Start camera", camStop:"Stop",
      codeLabel:"Product code", codeBtn:"Check am",
      demoQrTitle:"Test QR codes", demoQrSub:"Point another phone camera for one of dis one make you try di scanner.",
      reportTitle:"Report fake product", reportSub:"Dem go show your report to other people wey dey use dis app, e go help show where fake dey show face.",
      reportName:"Product name", reportNumber:"NAFDAC number (if e dey)", reportLocation:"Where you buy am?",
      reportNote:"Wetin make you suspect am?", reportBtn:"Send report",
      communityTitle:"Wetin dem don report", communitySub:"Everybody wey dey use dis app now dey see dis.", communityLoading:"E dey load…",
      footer:"VerifyNG — na concept build. Na sample data, e no connect to real NAFDAC.",
      camDenied:"Camera no gree open. You fit switch go \"Type code\" instead.",
      camScanning:"E dey scan… hold di code steady for di frame.",
      needInput:"Type or paste something first.",
      notFound:"E no dey our sample registry",
      notFoundBody:"Dis number no dey our demo data. E no mean say na fake straight — but real NAFDAC number suppose match di product name and di company wey dey di pack.",
      genuineTitle:"E match our sample registry",
      codeInvalidTitle:"Dis code no correct",
      codeInvalidBody:"Dis code no match anything for our sample list. Product code wey no fit verify na one of di strongest sign say e fit be fake.",
      codeUsedTitle:"Dem don already verify dis one before",
      codeGenuineTitle:"Verified — first time",
      codeGenuineBody:"Nobody don check dis code before, na like fresh scratch card. Dem don mark am as used now.",
      reportOk:"Thank you — dem don share your report for community list.",
      reportMissing:"Add product name first before you submit.",
      dbUnavailable:"Community sharing no dey available for dis view, so dem go only save report for dis device.",
      noReports:"No report yet. Na you fit be first to flag something wey no correct.",
      ussdTitle:"USSD demo (for phone wey no get data)", ussdSub:"Dis one dey show how VerifyNG go work with USSD, no internet need for di real version.",
      ussdWelcome:"Welcome to VerifyNG\n1. Check NAFDAC number\n2. Check product code\n3. Report fake",
      ussdAskNumber:"Type NAFDAC number, then send:", ussdAskCode:"Type product code, then send:",
      ussdSend:"Send", ussdBack:"Go back to menu", ussdReport1:"Report fake:\n1. I get NAFDAC number\n2. I no get am",
      ussdAskReportName:"Type product name, then send:", ussdReportDone:"Thank you. Dem don queue your report, e go share once you get network.",
      mapTitle:"Report by state", mapSub:"Na simple count, e no be live map — dem group am from di location wey people type.",
      mapOther:"Other / no state",
      brandsTitle:"Register product", brandsSub:"Company fit add product here make buyer fit verify am for NAFDAC Number tab, and see if community report mention am.",
      brandsBrand:"Company / brand name", brandsBatch:"Batch number", brandsExpiry:"Expiry date",
      brandsSubmit:"Add product", brandsMissing:"Add brand name, product name and NAFDAC number first.",
      brandsOk:"E don add. Buyers fit see am for NAFDAC Number tab now.",
      brandsSearchTitle:"See where dem mention your product", brandsSearchSub:"Search di community report feed with product name.",
      brandsSearchBtn:"Search report", brandsSearchEmpty:"No community report mention am yet — good sign.",
      brandsListTitle:"Wetin dem don register", brandsListEmpty:"No brand product yet.",
      escalateEmail:"Report to NAFDAC (email)", escalateCall:"Call NAFDAC 0800-162-3322",
      genuineTitleBrand:"E match brand-registered product"
    },
    yo: {
      heroTitle:"Ṣàyẹ̀wò kó tó lò ó.",
      heroSub:"Wo nọ́mbà NAFDAC, ṣàyẹ̀wò tàbí tẹ àmì ọjà kan, tàbí wo ohun tí àwọn ará Nàìjíríà mìíràn ti fi ìránilétí sí nítòsí rẹ.",
      disclaimer:"Àpẹẹrẹ (demo) ni èyí pẹ̀lú àkójọ dátà kékeré, kìí ṣe ìsopọ̀ tààrà pẹ̀lú NAFDAC. Ó ń fi bí ohun gidi ṣe máa ń ṣiṣẹ́ hàn — má lò ó láti pinnu bóyá ọjà kan dájúdájú láìléwu.",
      tabNumber:"Nọ́mbà NAFDAC", tabCode:"Ṣàyẹ̀wò/Àmì", tabUssd:"Àpẹẹrẹ USSD", tabReport:"Fi Ẹ̀tàn Ránṣẹ́", tabCommunity:"Àwùjọ", tabBrands:"Fún Àwọn Ilé-iṣẹ́",
      numTitle:"Ṣàyẹ̀wò nọ́mbà NAFDAC", numSub:"Tẹ nọ́mbà tí a fi sí ọjà náà, bí i 04-1234.",
      numLabel:"Nọ́mbà ìforúkọsílẹ̀ NAFDAC", numBtn:"Ṣàyẹ̀wò",
      numTryTitle:"Dán àpẹẹrẹ nọ́mbà kan wò", numTrySub:"Tẹ ọ̀kan láti rí bí ìdáhùn ṣe rí.",
      codeTitle:"Ṣàyẹ̀wò àmì ọjà", codeSub:"Ṣàyẹ̀wò QR tàbí tẹ àmì tí o ti pa.",
      modeScan:"Ṣàyẹ̀wò QR", modeType:"Tẹ àmì",
      camIdle:"Kámẹ́rà kò ṣiṣẹ́ — tẹ bẹ̀rẹ̀ láti ṣàyẹ̀wò.", camStart:"Bẹ̀rẹ̀ kámẹ́rà", camStop:"Dúró",
      codeLabel:"Àmì ọjà", codeBtn:"Ṣàyẹ̀wò",
      demoQrTitle:"Àpẹẹrẹ àmì QR", demoQrSub:"Fi kámẹ́rà fóònù mìíràn sí ọ̀kan lára àwọn èyí láti dán an wò.",
      reportTitle:"Fi ẹ̀tàn ránṣẹ́", reportSub:"A óò fi ìròyìn rẹ hàn àwọn mìíràn tí ń lo ohun èlò yìí.",
      reportName:"Orúkọ ọjà", reportNumber:"Nọ́mbà NAFDAC (bí ó bá wà)", reportLocation:"Níbo lo ti rà á?",
      reportNote:"Kí ni ó mú ọ ṣiyèméjì?", reportBtn:"Fi ránṣẹ́",
      communityTitle:"Àwọn tí a ròyìn láìpẹ́", communitySub:"Gbogbo ẹni tí ń lo ohun èlò yìí ni ó rí èyí.", communityLoading:"Ń kó ìròyìn jọ…",
      footer:"VerifyNG — àpẹẹrẹ ètò kan. Àpẹẹrẹ dátà nìkan, kò sopọ̀ mọ́ NAFDAC tààrà.",
      mapTitle:"Ìròyìn nípa ìpínlẹ̀", brandsTitle:"Forúkọsílẹ̀ ọjà kan", brandsSubmit:"Fi ọjà kún un",
      escalateEmail:"Ròyìn sí NAFDAC (ímeèlì)", escalateCall:"Pe NAFDAC 0800-162-3322"
    },
    ha: {
      heroTitle:"Duba shi kafin ka yi amfani da shi.",
      heroSub:"Bincika lambar NAFDAC, duba ko rubuta lambar samfur, ko ga abin da wasu Najeriya suka ba da rahoto kusa da kai.",
      disclaimer:"Wannan gwaji ne kawai da ƙaramin bayanan gwaji, ba haɗin kai tsaye da NAFDAC ba. Yana nuna yadda ainihin abin zai yi aiki — kada ka yi amfani da shi wajen yanke shawarar amincin wani samfur na gaske.",
      tabNumber:"Lambar NAFDAC", tabCode:"Duba/Lamba", tabUssd:"Gwajin USSD", tabReport:"Kai Rahoto", tabCommunity:"Al'umma", tabBrands:"Ga Kamfanoni",
      numTitle:"Bincika lambar NAFDAC", numSub:"Rubuta lambar rijista da ke kan fakiti, misali 04-1234.",
      numLabel:"Lambar rijistar NAFDAC", numBtn:"Duba lambar",
      numTryTitle:"Gwada lambar samfur", numTrySub:"Danna ɗaya don ganin yadda sakamako yake.",
      codeTitle:"Tabbatar da lambar samfur", codeSub:"Duba QR ko rubuta lambar da ka goge.",
      modeScan:"Duba QR", modeType:"Rubuta lamba",
      camIdle:"An kashe kamara — danna fara don duba.", camStart:"Fara kamara", camStop:"Tsaya",
      codeLabel:"Lambar samfur", codeBtn:"Duba lamba",
      demoQrTitle:"Gwajin lambobin QR", demoQrSub:"Nuna wayar wani kamara ga ɗaya daga cikin waɗannan don gwada na'urar.",
      reportTitle:"Kai rahoton jabun kaya", reportSub:"Ana nuna rahotonka ga wasu masu amfani da wannan app.",
      reportName:"Sunan samfur", reportNumber:"Lambar NAFDAC (idan akwai)", reportLocation:"Ina ka samo shi?",
      reportNote:"Me ya sa ka yi shakka?", reportBtn:"Aika rahoto",
      communityTitle:"Rahotannin baya-bayan nan", communitySub:"Duk masu amfani da wannan app suna ganin wannan.", communityLoading:"Ana loda rahotanni…",
      footer:"VerifyNG — samfurin ra'ayi ne kawai. Bayanan gwaji ne kadai, ba haɗi kai tsaye da NAFDAC ba.",
      mapTitle:"Rahotanni bisa jiha", brandsTitle:"Yi rijistar samfur", brandsSubmit:"Ƙara samfur",
      escalateEmail:"Kai rahoto ga NAFDAC (email)", escalateCall:"Kira NAFDAC 0800-162-3322"
    },
    ig: {
      heroTitle:"Lelee ya tupu i jiri ya.",
      heroSub:"Chọọ nọmba NAFDAC, nyochaa ma ọ bụ tinye koodu ngwaahịa, ma ọ bụ hụ ihe ndị Naịjirịa ndị ọzọ kpọtụrụ n'akụkụ gị.",
      disclaimer:"Nke a bụ naanị ihe atụmatụ nwere obere data ule, ọ jụghị NAFDAC kpọmkwem. Ọ na-egosi otu ihe ahụ nkịtị ga-esi rụọ ọrụ — ejila ya kpebie ma ngwaahịa dị adị ọ dị mma.",
      tabNumber:"Nọmba NAFDAC", tabCode:"Nyochaa/Koodu", tabUssd:"Ule USSD", tabReport:"Kpọtụọ Ihe Adịghị Mma", tabCommunity:"Obodo", tabBrands:"Maka Ụlọ Ọrụ",
      numTitle:"Chọọ nọmba NAFDAC", numSub:"Tinye nọmba ndebanye aha dị n'ihe mbukwasị, dịka 04-1234.",
      numLabel:"Nọmba ndebanye aha NAFDAC", numBtn:"Chọọ ya",
      numTryTitle:"Nwaa nọmba nlele", numTrySub:"Pịa otu iji hụ etu nzaghachi ga-esi dị.",
      codeTitle:"Nyochaa koodu ngwaahịa", codeSub:"Nyochaa QR ma ọ bụ tinye koodu ị kpochapụrụ.",
      modeScan:"Nyochaa QR", modeType:"Tinye koodu",
      camIdle:"Igwefoto adịghị arụ ọrụ — pịa malite iji nyochaa.", camStart:"Malite igwefoto", camStop:"Kwụsị",
      codeLabel:"Koodu ngwaahịa", codeBtn:"Nyochaa koodu",
      demoQrTitle:"Ule koodu QR", demoQrSub:"Chee igwefoto ekwentị ọzọ n'otu n'ime ndị a iji nwaa ihe nyocha.",
      reportTitle:"Kpọtụọ ihe a na-enyo enyo", reportSub:"A na-egosi akụkọ gị ndị ọzọ na-eji ngwa a.",
      reportName:"Aha ngwaahịa", reportNumber:"Nọmba NAFDAC (ọ bụrụ na ọ dị)", reportLocation:"Ebee ka ị nwetara ya?",
      reportNote:"Gịnị mere i ji nwee obi abụọ?", reportBtn:"Ziga akụkọ",
      communityTitle:"Akụkọ ndị e mere n'oge na-adịbeghị anya", communitySub:"Onye ọ bụla na-eji ngwa a na-ahụ nke a.", communityLoading:"Na-ebugo akụkọ…",
      footer:"VerifyNG — ọ bụ naanị ihe atụmatụ. Ọ bụ naanị data ule, ọ jụghị NAFDAC kpọmkwem.",
      mapTitle:"Akụkọ dabere na steeti", brandsTitle:"Debanye ngwaahịa", brandsSubmit:"Tinye ngwaahịa",
      escalateEmail:"Kpọtụọ NAFDAC (ozi-e)", escalateCall:"Kpọọ NAFDAC 0800-162-3322"
    }
  };
  let lang = 'en';
  function t(key){ return (dict[lang] && dict[lang][key]) || dict.en[key] || key; }
  function applyI18n(){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      el.textContent = t(el.getAttribute('data-i18n'));
    });
  }
  document.querySelectorAll('.lang-toggle button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      lang = btn.getAttribute('data-lang');
      document.querySelectorAll('.lang-toggle button').forEach(b=>b.classList.toggle('active', b===btn));
      applyI18n();
    });
  });
  applyI18n();

  // ---------- Tabs ----------
  document.querySelectorAll('nav.tabs button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
      document.getElementById('panel-'+btn.getAttribute('data-tab')).classList.add('active');
      const tab = btn.getAttribute('data-tab');
      if(tab==='community') loadCommunity();
      if(tab==='brands'){ loadCommunity(); loadBrandList(); }
      if(tab==='ussd') ussdShowMenu();
      if(tab!=='code') stopCamera();
    });
  });

  // ---------- Sample data ----------
  const registry = [
    { reg:"04-1234", name:"Dettol Antiseptic Liquid 500ml", brand:"Reckitt Benckiser Nigeria", category:"Antiseptic", batch:"DT2405", expiry:"2027-01" },
    { reg:"A11-0987", name:"Coartem 20/120mg Tablets", brand:"Novartis", category:"Drug", batch:"CT9081", expiry:"2026-11" },
    { reg:"01-5643", name:"Always Ultra Sanitary Pads", brand:"Procter & Gamble", category:"Sanitary product", batch:"AW3312", expiry:"2028-06" },
    { reg:"03-2210", name:"Cerelac Infant Cereal 400g", brand:"Nestlé Nigeria", category:"Baby food", batch:"CR7710", expiry:"2027-09" },
    { reg:"02-9981", name:"Fearless Energy Drink 350ml", brand:"Rite Foods", category:"Beverage", batch:"FE1145", expiry:"2027-02" }
  ];
  const validUnitCodes = ["7734-1902-58", "2201-8890-14", "5567-0043-27"];

  const sampleBtnsWrap = document.getElementById('sample-reg-btns');
  registry.slice(0,3).forEach(p=>{
    const b=document.createElement('button');
    b.className='btn btn-outline'; b.style.fontSize='.78rem'; b.textContent=p.reg;
    b.addEventListener('click', ()=>{ document.getElementById('nafdac-input').value=p.reg; checkNafdac(); });
    sampleBtnsWrap.appendChild(b);
  });

  function esc(s){ const d=document.createElement('div'); d.textContent=s==null?'':String(s); return d.innerHTML; }

  // ---------- Escalation helper (real NAFDAC public contact channels) ----------
  const NAFDAC_EMAIL = 'sf.alert@nafdac.gov.ng';
  const NAFDAC_PHONE = '08001623322';
  function escalateRowHtml(context){
    const subject = encodeURIComponent('Suspected fake product report');
    const bodyText = encodeURIComponent('Details:\n' + context + '\n\n(Sent via VerifyNG)');
    const mailto = `mailto:${NAFDAC_EMAIL}?subject=${subject}&body=${bodyText}`;
    return `<div class="escalate-row">
      <a href="${mailto}">✉️ ${esc(t('escalateEmail'))}</a>
      <a href="tel:${NAFDAC_PHONE}">📞 ${esc(t('escalateCall'))}</a>
    </div>`;
  }

  // ---------- NAFDAC number check ----------
  async function checkNafdac(){
    const val = document.getElementById('nafdac-input').value.trim();
    const out = document.getElementById('nafdac-result');
    if(!val){ out.innerHTML = `<div class="result warn"><p>${esc(t('needInput'))}</p></div>`; return; }
    const hit = registry.find(p => p.reg.toLowerCase() === val.toLowerCase());
    if(hit){
      out.innerHTML = `<div class="result ok">
        <h3>✅ ${esc(t('genuineTitle'))}</h3>
        <dl>
          <dt>${esc(t('reportName'))}</dt><dd>${esc(hit.name)}</dd>
          <dt>Brand</dt><dd>${esc(hit.brand)}</dd>
          <dt>Category</dt><dd>${esc(hit.category)}</dd>
          <dt>Batch</dt><dd>${esc(hit.batch)}</dd>
          <dt>Expiry</dt><dd>${esc(hit.expiry)}</dd>
        </dl></div>`;
      return;
    }
    // check brand-submitted registrations too
    await dbReady;
    let brandHit = null;
    if(db){
      try{
        const snap = await db.doc('brandProducts/'+val.toLowerCase()).get();
        if(snap.exists) brandHit = snap.data();
      }catch(e){}
    } else {
      const local = lsGet('vng_brand_products', {});
      if(local[val.toLowerCase()]) brandHit = local[val.toLowerCase()];
    }
    if(brandHit){
      out.innerHTML = `<div class="result ok">
        <h3>✅ ${esc(t('genuineTitleBrand'))}</h3>
        <dl>
          <dt>${esc(t('reportName'))}</dt><dd>${esc(brandHit.name)}</dd>
          <dt>Brand</dt><dd>${esc(brandHit.brand)}</dd>
          <dt>Batch</dt><dd>${esc(brandHit.batch||'—')}</dd>
          <dt>Expiry</dt><dd>${esc(brandHit.expiry||'—')}</dd>
        </dl></div>`;
      return;
    }
    out.innerHTML = `<div class="result warn">
      <h3>⚠️ ${esc(t('notFound'))}</h3>
      <p>${esc(t('notFoundBody'))}</p>
      ${escalateRowHtml('NAFDAC number '+val+' not found in registry')}
      </div>`;
  }
  document.getElementById('nafdac-check-btn').addEventListener('click', checkNafdac);
  document.getElementById('nafdac-input').addEventListener('keydown', e=>{ if(e.key==='Enter') checkNafdac(); });

  // ---------- db capability (falls back to localStorage) ----------
  let db = null, dbReady = (async ()=>{
    try{
      if(window.claude && typeof window.claude.use === 'function'){
        db = await window.claude.use('db');
      }
    }catch(e){ db = null; }
  })();

  function lsGet(key, fallback){ try{ return JSON.parse(localStorage.getItem(key)) ?? fallback; }catch(e){ return fallback; } }
  function lsSet(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){} }

  // ---------- Code / QR verification ----------
  async function checkCode(code){
    code = (code||'').trim();
    const out = document.getElementById('code-result');
    if(!code){ out.innerHTML = `<div class="result warn"><p>${esc(t('needInput'))}</p></div>`; return; }
    if(!validUnitCodes.includes(code)){
      out.innerHTML = `<div class="result bad">
        <h3>❌ ${esc(t('codeInvalidTitle'))}</h3>
        <p>${esc(t('codeInvalidBody'))}</p>
        ${escalateRowHtml('Product code '+code+' did not verify')}
        </div>`;
      return;
    }
    await dbReady;
    if(db){
      try{
        const ref = db.doc('scratchCodes/'+code);
        const snap = await ref.get();
        if(snap.exists){
          const data = snap.data();
          out.innerHTML = `<div class="result warn">
            <h3>⚠️ ${esc(t('codeUsedTitle'))}</h3>
            <p>${esc(t('reportLocation'))}: —</p>
            <dl><dt>First checked</dt><dd>${esc(new Date(data.usedAt).toLocaleString())}</dd></dl></div>`;
        } else {
          await ref.set({ usedAt: Date.now(), code });
          out.innerHTML = `<div class="result ok">
            <h3>✅ ${esc(t('codeGenuineTitle'))}</h3>
            <p>${esc(t('codeGenuineBody'))}</p></div>`;
        }
      }catch(e){
        checkCodeLocal(code, out);
      }
    } else {
      checkCodeLocal(code, out);
    }
  }
  function checkCodeLocal(code, out){
    const used = lsGet('vng_used_codes', {});
    if(used[code]){
      out.innerHTML = `<div class="result warn">
        <h3>⚠️ ${esc(t('codeUsedTitle'))}</h3>
        <dl><dt>First checked</dt><dd>${esc(new Date(used[code]).toLocaleString())}</dd></dl>
        <p style="margin-top:8px;">${esc(t('dbUnavailable'))}</p></div>`;
    } else {
      used[code] = Date.now(); lsSet('vng_used_codes', used);
      out.innerHTML = `<div class="result ok">
        <h3>✅ ${esc(t('codeGenuineTitle'))}</h3>
        <p>${esc(t('codeGenuineBody'))}</p>
        <p style="margin-top:8px; color:var(--text-muted);">${esc(t('dbUnavailable'))}</p></div>`;
    }
  }
  document.getElementById('code-check-btn').addEventListener('click', ()=>checkCode(document.getElementById('code-input').value));
  document.getElementById('code-input').addEventListener('keydown', e=>{ if(e.key==='Enter') checkCode(e.target.value); });

  // mode segmented toggle
  document.querySelectorAll('#panel-code .segmented button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('#panel-code .segmented button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-mode');
      document.getElementById('scan-mode').toggleAttribute('data-hide', mode!=='scan');
      document.getElementById('type-mode').toggleAttribute('data-hide', mode!=='type');
      if(mode!=='scan') stopCamera();
    });
  });

  // ---------- Camera / QR scanning ----------
  let stream=null, scanTimer=null;
  const video = document.getElementById('video');
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently:true });
  const camStatus = document.getElementById('cam-status');

  function showCamError(msg){
    camStatus.textContent = msg;
    camStatus.style.color = 'var(--danger)';
    document.getElementById('cam-open-direct').removeAttribute('data-hide');
  }
  document.getElementById('cam-open-direct').addEventListener('click', ()=>{
    window.open(window.location.href, '_blank');
  });
  async function startCamera(){
    camStatus.style.color = '';
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      showCamError(t('camUnsupported'));
      return;
    }
    const startBtn = document.getElementById('cam-start');
    startBtn.disabled = true;
    camStatus.textContent = '…';
    let gotStream = null;
    try{
      gotStream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:{ ideal:'environment' } } });
    }catch(e1){
      // Retry with no constraints — covers laptops/devices without a rear camera
      // or a facingMode constraint the device can't satisfy.
      if(e1.name === 'OverconstrainedError' || e1.name === 'NotFoundError'){
        try{ gotStream = await navigator.mediaDevices.getUserMedia({ video:true }); }catch(e2){ e1 = e2; }
      }
      if(!gotStream){
        startBtn.disabled = false;
        if(e1.name === 'NotAllowedError' || e1.name === 'SecurityError'){ showCamError(t('camPolicyBlocked')); }
        else if(e1.name === 'NotFoundError'){ showCamError(t('camNoDevice')); }
        else if(e1.name === 'NotReadableError' || e1.name === 'TrackStartError'){ showCamError(t('camBusy')); }
        else{ showCamError(t('camGeneric')); }
        return;
      }
    }
    try{
      stream = gotStream;
      video.srcObject = stream;
      await video.play();
      startBtn.setAttribute('data-hide','');
      startBtn.disabled = false;
      document.getElementById('cam-stop').removeAttribute('data-hide');
      camStatus.textContent = t('camScanning');
      tick();
    }catch(e){
      startBtn.disabled = false;
      showCamError(t('camGeneric'));
    }
  }
  function stopCamera(){
    if(scanTimer) cancelAnimationFrame(scanTimer);
    if(stream){ stream.getTracks().forEach(tr=>tr.stop()); stream=null; }
    document.getElementById('cam-start').removeAttribute('data-hide');
    document.getElementById('cam-stop').setAttribute('data-hide','');
    camStatus.style.color = '';
    camStatus.textContent = t('camIdle');
  }
  function tick(){
    if(!stream) return;
    if(video.readyState === video.HAVE_ENOUGH_DATA && typeof jsQR === 'function'){
      canvas.width = video.videoWidth; canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imgData = ctx.getImageData(0,0,canvas.width, canvas.height);
      const result = jsQR(imgData.data, imgData.width, imgData.height);
      if(result && result.data){
        stopCamera();
        checkCode(result.data);
        return;
      }
    }
    scanTimer = requestAnimationFrame(tick);
  }
  document.getElementById('cam-start').addEventListener('click', startCamera);
  document.getElementById('cam-stop').addEventListener('click', stopCamera);

  // demo QR renders
  const demoGrid = document.getElementById('demo-qr-grid');
  validUnitCodes.forEach(code=>{
    const item = document.createElement('div'); item.className='demo-qr-item';
    const qrDiv = document.createElement('div'); qrDiv.className='qr-canvas';
    item.appendChild(qrDiv);
    const codeEl = document.createElement('code'); codeEl.textContent = code;
    item.appendChild(codeEl);
    demoGrid.appendChild(item);
    try{ new QRCode(qrDiv, { text: code, width:96, height:96, correctLevel: QRCode.CorrectLevel.M }); }catch(e){}
  });

  // ---------- Reporting ----------
  document.getElementById('report-submit-btn').addEventListener('click', async ()=>{
    const name = document.getElementById('rp-name').value.trim();
    const number = document.getElementById('rp-number').value.trim();
    const location = document.getElementById('rp-location').value.trim();
    const note = document.getElementById('rp-note').value.trim();
    const status = document.getElementById('report-status');
    if(!name){ status.innerHTML = `<div class="result warn"><p>${esc(t('reportMissing'))}</p></div>`; return; }
    const entry = { name, number, location, note, timestamp: Date.now() };
    await dbReady;
    if(db){
      try{
        await db.collection('reports').add(entry);
      }catch(e){
        const local = lsGet('vng_reports', []); local.unshift(entry); lsSet('vng_reports', local);
      }
    } else {
      const local = lsGet('vng_reports', []); local.unshift(entry); lsSet('vng_reports', local);
    }
    status.innerHTML = `<div class="result ok"><p>${esc(t('reportOk'))}</p></div>`;
    document.getElementById('rp-name').value=''; document.getElementById('rp-number').value='';
    document.getElementById('rp-location').value=''; document.getElementById('rp-note').value='';
  });

  // ---------- Community list ----------
  let communitySub = null;
  let latestReports = [];
  async function loadCommunity(){
    await dbReady;
    if(db){
      if(communitySub) return; // already subscribed
      try{
        communitySub = db.collection('reports').orderBy('timestamp','desc').limit(25).onSnapshot(snap=>{
          renderReports(snap.docs.map(d=>d.data()));
        }, err=>{
          renderReports(lsGet('vng_reports', []));
        });
        return;
      }catch(e){}
    }
    renderReports(lsGet('vng_reports', []));
  }
  function renderReports(items){
    latestReports = items || [];
    const list = document.getElementById('community-list');
    if(!items || items.length===0){ list.innerHTML = `<div class="empty">${esc(t('noReports'))}</div>`; renderStateBars([]); return; }
    list.innerHTML = items.map(r=>`
      <div class="report-item">
        <div class="rname">${esc(r.name)}${r.number?`<span class="badge">${esc(r.number)}</span>`:''}</div>
        <div class="rmeta">${r.location?esc(r.location)+' · ':''}${new Date(r.timestamp).toLocaleDateString()}</div>
        ${r.note?`<div class="rnote">${esc(r.note)}</div>`:''}
        ${escalateRowHtml(r.name + (r.location?(' — '+r.location):'') + (r.note?(' — '+r.note):''))}
      </div>`).join('');
    renderStateBars(items);
  }

  // ---------- Reports-by-state tally (simple keyword match, not a geographic map) ----------
  const NG_STATES = ["Lagos","Kano","Kaduna","Oyo","Rivers","Anambra","Delta","Edo","Enugu","Plateau","Cross River",
    "Ogun","Ondo","Osun","Ekiti","Abia","Imo","Akwa Ibom","Bayelsa","Benue","Borno","Ebonyi","Gombe","Jigawa",
    "Kebbi","Kogi","Katsina","Kwara","Nasarawa","Niger","Sokoto","Taraba","Yobe","Zamfara","Adamawa","Bauchi","FCT"];
  const CITY_TO_STATE = { onitsha:"Anambra", aba:"Abia", awka:"Anambra", ibadan:"Oyo", "port harcourt":"Rivers",
    abuja:"FCT", kano:"Kano", kaduna:"Kaduna", benin:"Edo", enugu:"Enugu", jos:"Plateau", warri:"Delta",
    calabar:"Cross River", sokoto:"Sokoto", maiduguri:"Borno", uyo:"Akwa Ibom", owerri:"Imo", ilorin:"Kwara",
    abeokuta:"Ogun", akure:"Ondo", "mile 12":"Lagos", ikeja:"Lagos", "alaba":"Lagos" };
  function matchState(location){
    if(!location) return null;
    const lower = location.toLowerCase();
    for(const city in CITY_TO_STATE){ if(lower.includes(city)) return CITY_TO_STATE[city]; }
    for(const s of NG_STATES){ if(lower.includes(s.toLowerCase())) return s; }
    return null;
  }
  function renderStateBars(items){
    const wrap = document.getElementById('state-bars');
    const tally = {};
    (items||[]).forEach(r=>{
      const s = matchState(r.location) || t('mapOther');
      tally[s] = (tally[s]||0) + 1;
    });
    const rows = Object.entries(tally).sort((a,b)=>b[1]-a[1]).slice(0,8);
    if(rows.length===0){ wrap.innerHTML = `<div class="empty">${esc(t('noReports'))}</div>`; return; }
    const max = Math.max(...rows.map(r=>r[1]));
    wrap.innerHTML = rows.map(([name,count])=>`
      <div class="state-bar-row">
        <div class="state-name">${esc(name)}</div>
        <div class="state-bar-track"><div class="state-bar-fill" style="width:${Math.max(6,(count/max*100))}%"></div></div>
        <div class="state-count">${count}</div>
      </div>`).join('');
  }

  // ---------- Manufacturer / brand dashboard ----------
  document.getElementById('brand-submit-btn').addEventListener('click', async ()=>{
    const brand = document.getElementById('bd-brand').value.trim();
    const name = document.getElementById('bd-name').value.trim();
    const reg = document.getElementById('bd-reg').value.trim();
    const batch = document.getElementById('bd-batch').value.trim();
    const expiry = document.getElementById('bd-expiry').value.trim();
    const status = document.getElementById('brand-status');
    if(!brand || !name || !reg){ status.innerHTML = `<div class="result warn"><p>${esc(t('brandsMissing'))}</p></div>`; return; }
    const entry = { brand, name, reg, batch, expiry, addedAt: Date.now() };
    await dbReady;
    if(db){
      try{
        await db.doc('brandProducts/'+reg.toLowerCase()).set(entry);
      }catch(e){
        const local = lsGet('vng_brand_products', {}); local[reg.toLowerCase()] = entry; lsSet('vng_brand_products', local);
      }
    } else {
      const local = lsGet('vng_brand_products', {}); local[reg.toLowerCase()] = entry; lsSet('vng_brand_products', local);
    }
    status.innerHTML = `<div class="result ok"><p>${esc(t('brandsOk'))}</p></div>`;
    document.getElementById('bd-brand').value=''; document.getElementById('bd-name').value='';
    document.getElementById('bd-reg').value=''; document.getElementById('bd-batch').value=''; document.getElementById('bd-expiry').value='';
    loadBrandList();
  });

  let brandListSub = null;
  async function loadBrandList(){
    const wrap = document.getElementById('brand-list');
    await dbReady;
    if(db){
      if(brandListSub) return;
      try{
        brandListSub = db.collection('brandProducts').orderBy('addedAt','desc').limit(25).onSnapshot(snap=>{
          renderBrandList(snap.docs.map(d=>d.data()));
        }, err=>{ renderBrandList(Object.values(lsGet('vng_brand_products', {}))); });
        return;
      }catch(e){}
    }
    renderBrandList(Object.values(lsGet('vng_brand_products', {})));
  }
  function renderBrandList(items){
    const wrap = document.getElementById('brand-list');
    if(!items || items.length===0){ wrap.innerHTML = `<div class="empty">${esc(t('brandsListEmpty'))}</div>`; return; }
    wrap.innerHTML = items.map(p=>`
      <div class="brand-list-item"><b>${esc(p.name)}</b> — ${esc(p.brand)}<br>
      <span class="badge">${esc(p.reg)}</span></div>`).join('');
  }

  async function fetchReportsOnce(){
    await dbReady;
    if(db){
      try{
        const snap = await db.collection('reports').orderBy('timestamp','desc').limit(50).get();
        return snap.docs.map(d=>d.data());
      }catch(e){}
    }
    return lsGet('vng_reports', []);
  }
  document.getElementById('brand-search-btn').addEventListener('click', async ()=>{
    const q = document.getElementById('bd-search').value.trim().toLowerCase();
    const out = document.getElementById('brand-search-result');
    if(!q){ out.innerHTML = `<div class="result warn"><p>${esc(t('needInput'))}</p></div>`; return; }
    const reportItems = await fetchReportsOnce();
    const matches = reportItems.filter(r => (r.name||'').toLowerCase().includes(q));
    if(matches.length===0){ out.innerHTML = `<div class="result ok"><p>${esc(t('brandsSearchEmpty'))}</p></div>`; return; }
    out.innerHTML = `<div class="result warn"><h3>⚠️ ${matches.length} report(s) found</h3>` + matches.map(r=>`
      <p style="margin-top:8px;"><b>${esc(r.name)}</b>${r.location?' — '+esc(r.location):''}${r.note?'<br>'+esc(r.note):''}</p>`).join('') + `</div>`;
  });

  // ---------- USSD demo ----------
  function ussdRender(screenText, options){
    document.getElementById('ussd-screen').textContent = screenText;
    const optWrap = document.getElementById('ussd-options');
    optWrap.innerHTML = '';
    options.forEach(o=>{
      const b = document.createElement('button');
      b.textContent = o.label;
      b.addEventListener('click', o.onClick);
      optWrap.appendChild(b);
    });
  }
  function ussdInputScreen(promptText, onSubmit){
    const optWrap = document.getElementById('ussd-options');
    document.getElementById('ussd-screen').textContent = promptText;
    optWrap.innerHTML = '';
    const input = document.createElement('input');
    input.type='text'; input.placeholder='…'; input.style.marginBottom='8px';
    const sendBtn = document.createElement('button');
    sendBtn.className='btn btn-primary'; sendBtn.style.width='100%'; sendBtn.textContent = t('ussdSend');
    sendBtn.addEventListener('click', ()=>onSubmit(input.value.trim()));
    const backBtn = document.createElement('button');
    backBtn.textContent = t('ussdBack');
    backBtn.addEventListener('click', ussdShowMenu);
    optWrap.appendChild(input); optWrap.appendChild(sendBtn); optWrap.appendChild(backBtn);
  }
  function ussdShowMenu(){
    ussdRender(t('ussdWelcome'), [
      { label:'1. '+t('numTitle'), onClick: ()=> ussdInputScreen(t('ussdAskNumber'), async val=>{
          document.getElementById('nafdac-input').value = val;
          await checkNafdac();
          const resHtml = document.getElementById('nafdac-result').innerText;
          ussdRender(resHtml || '...', [{label:t('ussdBack'), onClick: ussdShowMenu}]);
        })},
      { label:'2. '+t('codeTitle'), onClick: ()=> ussdInputScreen(t('ussdAskCode'), async val=>{
          await checkCode(val);
          const resHtml = document.getElementById('code-result').innerText;
          ussdRender(resHtml || '...', [{label:t('ussdBack'), onClick: ussdShowMenu}]);
        })},
      { label:'3. '+t('reportTitle'), onClick: ()=> ussdInputScreen(t('ussdAskReportName'), async val=>{
          await dbReady;
          const entry = { name: val, number:'', location:'(via USSD)', note:'', timestamp: Date.now() };
          if(db){ try{ await db.collection('reports').add(entry); }catch(e){} }
          else { const local = lsGet('vng_reports', []); local.unshift(entry); lsSet('vng_reports', local); }
          ussdRender(t('ussdReportDone'), [{label:t('ussdBack'), onClick: ussdShowMenu}]);
        })},
    ]);
  }
})();
