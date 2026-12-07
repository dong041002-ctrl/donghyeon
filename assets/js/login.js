/* GIFT PICK 로그인 — 카카오 · 네이버 (서버 없이 브라우저에서 처리)
   키는 login.html 위쪽 window.GP_LOGIN 에 넣어요. 비어 있으면 '체험 로그인'만 동작해요. */
(function(){
  const CFG = window.GP_LOGIN || {};
  const KEY = "gp-user";
  const REDIRECT = new URL("login.html", location.href).href.split(/[?#]/)[0];   // 카카오·네이버에 등록할 주소
  const box = document.getElementById("loginBox");
  if(!box) return;

  /* ---------- 저장 ---------- */
  const getUser = () => { try{ return JSON.parse(localStorage.getItem(KEY) || "null"); }catch(e){ return null; } };
  function saveUser(u){
    try{ localStorage.setItem(KEY, JSON.stringify(u)); }catch(e){}
    window.dispatchEvent(new Event("gp-auth"));
  }
  function clearUser(){
    try{ localStorage.removeItem(KEY); }catch(e){}
    try{ sessionStorage.removeItem("gp-oauth"); }catch(e){}
    window.dispatchEvent(new Event("gp-auth"));
  }
  const NAME = {kakao:"카카오", naver:"네이버", demo:"체험"};

  /* ---------- 화면 ---------- */
  const KAKAO_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#000" d="M12 3C6.48 3 2 6.54 2 10.9c0 2.8 1.86 5.27 4.66 6.67l-.95 3.5c-.08.3.26.54.52.37l4.1-2.72c.55.07 1.1.1 1.67.1 5.52 0 10-3.54 10-7.92S17.52 3 12 3z"/></svg>`;
  const NAVER_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M15.56 12.85 8.24 2.5H2.5v19h5.94V11.15l7.32 10.35h5.74v-19h-5.94z"/></svg>`;
  function setMsg(text, kind){
    const m = document.getElementById("loginMsg");
    if(!m) return;
    m.className = "login-msg" + (kind ? " " + kind : "");
    m.textContent = text || "";
    m.hidden = !text;
  }
  function renderIdle(){
    box.innerHTML = `
      <span class="sticker s-butter">3초면 끝</span>
      <h1 class="h2">GIFT PICK 로그인</h1>
      <p class="login-sub">평소 쓰는 계정으로 바로 시작해요. 따로 회원가입은 없어요.</p>
      <div class="login-btns">
        <button class="sns kakao" type="button" data-login="kakao">${KAKAO_ICON}<span>카카오 로그인</span></button>
        <button class="sns naver" type="button" data-login="naver">${NAVER_ICON}<span>네이버 로그인</span></button>
      </div>
      <p class="login-msg" id="loginMsg" role="status" hidden></p>
      <div class="login-or"><span>또는</span></div>
      <button class="btn btn-ghost login-demo" type="button" data-login="demo">체험 로그인 (수업 시연용)</button>
      <p class="login-fine">카카오·네이버에서는 닉네임과 프로필 사진만 받아요. 이 정보는 이 브라우저에만 저장되고 GIFT PICK 서버로 보내지 않아요.</p>`;
  }
  function renderWorking(provider){
    box.innerHTML = `
      <div class="login-wait"><span class="spin" aria-hidden="true"></span>
      <h1 class="h2">${NAME[provider]}에서 돌아오는 중…</h1>
      <p class="login-sub">로그인 정보를 확인하고 있어요.</p></div>`;
  }
  function renderDone(u){
    const root = window.GP_ROOT || "";
    box.innerHTML = `
      <div class="login-done">
        <div class="login-av ${u.provider}">${u.image ? `<img alt="" referrerpolicy="no-referrer">` : `<b></b>`}</div>
        <span class="login-badge ${u.provider}">${NAME[u.provider]} 로그인</span>
        <h1 class="h2"><span class="nm"></span>님, 반가워요!</h1>
        <p class="login-sub">이제 위쪽에 이름이 보이고, 주문서에 이름이 미리 채워져요.</p>
        <div class="cta-row">
          <a class="btn btn-rose" href="${root}match.html">선물 궁합 보러 가기</a>
          <a class="btn btn-ghost" href="${root}game/index.html">픽이 게임 하기</a>
        </div>
        <button class="login-out" type="button" data-logout>로그아웃</button>
      </div>`;
    box.querySelector(".nm").textContent = u.nickname;
    const img = box.querySelector(".login-av img");
    if(img){ img.src = u.image; img.onerror = () => { img.replaceWith(Object.assign(document.createElement("b"), {textContent: u.nickname.slice(0,1)})); }; }
    const b = box.querySelector(".login-av b"); if(b) b.textContent = u.nickname.slice(0,1);
  }
  function finish(provider, nickname, image){
    const u = {provider, nickname: String(nickname || (provider === "naver" ? "네이버 회원" : "카카오 회원")).slice(0, 20), image: image || "", at: Date.now()};
    saveUser(u);
    history.replaceState(null, "", REDIRECT);
    renderDone(u);
  }
  function fail(text){
    history.replaceState(null, "", REDIRECT);
    renderIdle();
    setMsg(text, "err");
  }
  const rand = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, "0")).join("");

  /* ---------- 카카오 (인가 코드 → 토큰 → 내 정보) ---------- */
  function kakaoStart(){
    if(!CFG.kakaoRestKey){ setMsg("카카오 로그인 키가 아직 등록되지 않았어요. 지금은 체험 로그인으로 둘러보세요.", "warn"); return; }
    const state = rand();
    try{ sessionStorage.setItem("gp-oauth", "kakao:" + state); }catch(e){}
    const q = new URLSearchParams({client_id: CFG.kakaoRestKey, redirect_uri: REDIRECT, response_type: "code", state});
    location.href = "https://kauth.kakao.com/oauth/authorize?" + q;
  }
  async function kakaoCallback(params){
    renderWorking("kakao");
    let saved = ""; try{ saved = sessionStorage.getItem("gp-oauth") || ""; sessionStorage.removeItem("gp-oauth"); }catch(e){}
    if(saved !== "kakao:" + params.get("state")) return fail("로그인 요청이 맞지 않아요. 처음부터 다시 눌러 주세요.");
    try{
      const body = new URLSearchParams({grant_type: "authorization_code", client_id: CFG.kakaoRestKey, redirect_uri: REDIRECT, code: params.get("code")});
      const t = await fetch("https://kauth.kakao.com/oauth/token", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded;charset=utf-8"}, body});
      const tok = await t.json();
      if(!t.ok || !tok.access_token) throw new Error(tok.error_description || "token");
      const r = await fetch("https://kapi.kakao.com/v2/user/me", {headers: {Authorization: "Bearer " + tok.access_token}});
      const me = await r.json();
      if(!r.ok) throw new Error("me");
      const prof = (me.kakao_account && me.kakao_account.profile) || {};
      const props = me.properties || {};
      finish("kakao", prof.nickname || props.nickname, prof.thumbnail_image_url || props.thumbnail_image || "");
    }catch(e){
      fail("카카오 로그인을 마치지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    }
  }

  /* ---------- 네이버 (공식 JavaScript SDK) ---------- */
  let naverLogin = null, naverLoading = null;
  function loadNaver(){
    if(naverLoading) return naverLoading;
    naverLoading = new Promise((res, rej) => {
      if(window.naver && window.naver.LoginWithNaverId) return res();
      const s = document.createElement("script");
      s.src = "https://static.nid.naver.com/js/naveridlogin_js_sdk_2.0.2.js"; s.charset = "utf-8";
      s.onload = res; s.onerror = () => rej(new Error("sdk"));
      setTimeout(() => rej(new Error("timeout")), 12000);
      document.head.appendChild(s);
    }).then(() => {
      let holder = document.getElementById("naverIdLogin");
      if(!holder){ holder = document.createElement("div"); holder.id = "naverIdLogin"; holder.hidden = true; document.body.appendChild(holder); }
      naverLogin = new naver.LoginWithNaverId({clientId: CFG.naverClientId, callbackUrl: REDIRECT, isPopup: false, callbackHandle: true, loginButton: {color: "green", type: 1, height: 40}});
      naverLogin.init();
      return naverLogin;
    });
    return naverLoading;
  }
  async function naverStart(){
    if(!CFG.naverClientId){ setMsg("네이버 로그인 키가 아직 등록되지 않았어요. 지금은 체험 로그인으로 둘러보세요.", "warn"); return; }
    setMsg("네이버 로그인 창을 여는 중이에요…");
    try{
      await loadNaver();
      const a = document.querySelector("#naverIdLogin a");
      if(!a || !a.href) throw new Error("button");
      location.href = a.href;
    }catch(e){ setMsg("네이버 로그인 모듈을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.", "err"); }
  }
  async function naverCallback(){
    renderWorking("naver");
    try{
      const nl = await loadNaver();
      nl.getLoginStatus(status => {
        if(!status) return fail("네이버 로그인을 마치지 못했어요. 다시 시도해 주세요.");
        const u = nl.user || {};
        const pick = (fn, key) => { try{ return (u[fn] && u[fn]()) || u[key] || ""; }catch(e){ return u[key] || ""; } };
        finish("naver", pick("getNickName", "nickname") || pick("getName", "name"), pick("getProfileImage", "profile_image"));
      });
    }catch(e){ fail("네이버 로그인 모듈을 불러오지 못했어요. 인터넷 연결을 확인해 주세요."); }
  }

  /* ---------- 체험 로그인 ---------- */
  function demoStart(){
    const names = ["선물요정", "센스쟁이", "리본장인", "포장의신", "픽이친구"];
    finish("demo", names[Math.floor(Math.random() * names.length)] + " (체험)", "");
  }

  /* ---------- 시작 ---------- */
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-login],[data-logout]");
    if(!b) return;
    if(b.hasAttribute("data-logout")){ clearUser(); renderIdle(); setMsg("로그아웃했어요.", "ok"); return; }
    ({kakao: kakaoStart, naver: naverStart, demo: demoStart})[b.dataset.login]();
  });
  window.addEventListener("gp-auth", () => { const u = getUser(); if(!u && box.querySelector(".login-done")) renderIdle(); });

  const qs = new URLSearchParams(location.search);
  const hash = location.hash;
  if(qs.get("code") && qs.get("state")) kakaoCallback(qs);
  else if(qs.get("error")) fail(qs.get("error") === "access_denied" ? "로그인을 취소했어요." : "로그인 중 문제가 생겼어요. 다시 시도해 주세요.");
  else if(/access_token=/.test(hash)) naverCallback();
  else if(/error=/.test(hash)) fail("네이버 로그인을 취소했어요.");
  else { const u = getUser(); if(u) renderDone(u); else renderIdle(); }
})();
