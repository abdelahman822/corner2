(function () {
  const data = window.CORNER_DATA || { LEAGUES: {}, CARD_BACKGROUNDS: [] };
  const leagueNames = Object.keys(data.LEAGUES || {});
  const state = {
    user: null,
    activeTab: 'home',
    selectedLeague: leagueNames[0] || '',
    selectedTeam: null,
    followSet: new Set(),
    background: 'night',
    step: 0,
    photos: []
  };

  function $(selector) {
    return document.querySelector(selector);
  }

  function showScreen(screenId) {
    document.querySelectorAll('[id^="screen-"]').forEach((screen) => {
      if (!screen) return;
      screen.classList.toggle('hidden', screen.id !== screenId);
    });
  }

  function toast(message) {
    const host = $('#toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    host.innerHTML = '';
    host.appendChild(el);
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      host.innerHTML = '';
    }, 1600);
  }

  function initFirebase() {
    if (window.firebase && window.CORNER_FIREBASE_CONFIG) {
      if (!firebase.apps.length) {
        firebase.initializeApp(window.CORNER_FIREBASE_CONFIG);
      }
      window.cornerAuth = firebase.auth();
      window.cornerDb = firebase.firestore();
      window.cornerStorage = firebase.storage();
      window.cornerFieldValue = firebase.firestore.FieldValue;
    }
  }

  function loadUserState() {
    try {
      const saved = localStorage.getItem('corner-user');
      if (saved) {
        state.user = JSON.parse(saved);
      }
    } catch (error) {
      state.user = null;
    }
  }

  function saveUserState() {
    if (state.user) {
      localStorage.setItem('corner-user', JSON.stringify(state.user));
    }
  }

  function buildHomeFeed() {
    return [
      {
        id: 'v1',
        title: 'أهداف الليلة',
        description: 'لقطة مثيرة من آخر دقائق المباراة',
        ownerName: 'مروان',
        ownerPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        likes: 242,
        comments: 18,
        views: 1830,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
      },
      {
        id: 'v2',
        title: 'تحليل سريع',
        description: 'أبرز التحركات من الشوط الثاني',
        ownerName: 'سارة',
        ownerPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
        likes: 160,
        comments: 9,
        views: 980,
        videoUrl: 'https://www.w3schools.com/html/movie.mp4'
      }
    ];
  }

  function renderHome() {
    const feed = buildHomeFeed();
    $('#panel-home').innerHTML = `
      <div class="feed-scroll">
        ${feed.map((video) => `
          <div class="feed-card">
            <div class="feed-head">
              <img src="${video.ownerPhoto}" alt="${video.ownerName}" />
              <div>
                <div class="feed-name">${video.ownerName}</div>
                <div class="feed-meta">${video.title}</div>
              </div>
            </div>
            <video controls preload="metadata" src="${video.videoUrl}"></video>
            <div class="feed-body">
              <div class="feed-actions">
                <button class="pill">❤ ${video.likes}</button>
                <button class="pill">💬 ${video.comments}</button>
                <button class="pill">👁️ ${video.views}</button>
              </div>
              <p>${video.description}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSearch() {
    const list = (data.LEAGUES[state.selectedLeague] || []).slice(0, 8);
    $('#panel-search').innerHTML = `
      <div class="section-shell">
        <div class="search-bar-wrap">
          <input id="searchInput" placeholder="ابحث عن فريق أو فيديو" />
          <button id="searchBtn">بحث</button>
        </div>
        <div class="section-label">أبرز الفرق</div>
        <div class="team-grid compact" id="searchTeamGrid">
          ${list.map((team) => `
            <button class="team-card compact" data-team="${team}">
              <div class="team-right">
                <div class="label">${team}</div>
                <div class="sublabel">${state.selectedLeague}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    $('#searchBtn').addEventListener('click', () => {
      toast('تمت محاكاة البحث');
    });
    $('#searchInput').addEventListener('keydown', (event) => {
      if (event.key === 'Enter') toast('تمت محاكاة البحث');
    });
  }

  function renderVar() {
    $('#panel-var').innerHTML = `
      <div class="section-shell">
        <div class="var-card">
          <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80" alt="VAR" />
          <div class="var-body">
            <div class="var-q">هل كان الهدف صحيحًا؟</div>
            <div class="var-votes">
              <button class="var-vote yes">نعم</button>
              <button class="var-vote no">لا</button>
            </div>
            <div class="var-bar"><div class="y" style="width:62%"></div><div class="n" style="width:38%"></div></div>
            <div class="var-pct"><span>62%</span><span>38%</span></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCommunity() {
    $('#panel-community').innerHTML = `
      <div class="section-shell">
        <div class="post-box">
          <textarea placeholder="شارك رأيك أو خبرًا جديدًا..."></textarea>
          <div class="row">
            <button class="btn-primary small">نشر</button>
          </div>
        </div>
        <div class="post-card">
          <div class="post-head">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80" alt="user" />
            <div>
              <div class="nm">أحمد</div>
              <div class="tm">الآن</div>
            </div>
          </div>
          <div class="post-text">اللاعب اللي فعله رائع اليوم يستحق التقدير.</div>
          <div class="post-actions"><span>❤ 34</span><span>💬 8</span></div>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const user = state.user || { displayName: 'ضيف', photoURL: '' };
    const team = state.selectedTeam || 'لا يوجد فريق بعد';
    const background = (data.CARD_BACKGROUNDS || []).find((item) => item.id === state.background) || data.CARD_BACKGROUNDS[0];
    $('#panel-profile').innerHTML = `
      <div class="profile-wrap">
        <div class="player-card" style="background:${background.css};">
          <div class="pc-top">
            <div class="pc-avatar"><img src="${user.photoURL || 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=200&q=80'}" alt="avatar" /></div>
            <div class="pc-followers"><b>1.2k</b><span>متابع</span></div>
          </div>
          <div class="pc-name">${user.displayName}</div>
          <div class="pc-team"><img class="pc-team-logo" src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80" alt="team" /><span>${team}</span></div>
        </div>
        <div class="profile-stats">
          <div class="pstat"><b>24</b><span>فيديو</span></div>
          <div class="pstat"><b>8</b><span>قوائم</span></div>
          <div class="pstat"><b>42</b><span>تفاعل</span></div>
        </div>
        <div class="profile-actions">
          <button class="btn-primary small">تعديل الملف</button>
          <button class="btn-ghost small">مشاركة</button>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    $('#panel-settings').innerHTML = `
      <div class="settings-wrap">
        <div class="set-section">
          <div class="set-label">الإشعارات</div>
          <div class="set-row"><span>التنبيهات</span><button class="toggle on"></button></div>
          <div class="set-row"><span>التعليقات</span><button class="toggle on"></button></div>
        </div>
        <div class="set-section">
          <div class="set-label">الحساب</div>
          <div class="set-row"><span>الخصوصية</span><button class="toggle"></button></div>
          <button class="btn-danger">تسجيل الخروج</button>
        </div>
      </div>
    `;
    $('#panel-settings .btn-danger').addEventListener('click', () => {
      state.user = null;
      localStorage.removeItem('corner-user');
      showScreen('screen-auth');
      toast('تم تسجيل الخروج');
    });
  }

  function renderShell() {
    renderHome();
    renderSearch();
    renderVar();
    renderCommunity();
    renderProfile();
    renderSettings();
    showTab(state.activeTab);
  }

  function showTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `panel-${tabName}`);
    });
  }

  function bindShell() {
    document.querySelectorAll('.nav-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const tab = button.dataset.tab;
        if (tab === 'upload') {
          toast('ميزة الرفع ستظهر قريبًا');
          return;
        }
        showTab(tab);
      });
    });
  }

  function renderLeagueTabs() {
    const tabs = $('#obLeagueTabs');
    if (!tabs) return;
    tabs.innerHTML = leagueNames.map((league) => `
      <button class="league-tab ${league === state.selectedLeague ? 'active' : ''}" data-league="${league}">${league}</button>
    `).join('');
    tabs.querySelectorAll('.league-tab').forEach((button) => {
      button.addEventListener('click', () => {
        state.selectedLeague = button.dataset.league;
        renderLeagueTabs();
        renderTeamGrid();
      });
    });
  }

  function renderTeamGrid() {
    const grid = $('#obTeamGrid');
    if (!grid) return;
    const teams = data.LEAGUES[state.selectedLeague] || [];
    grid.innerHTML = teams.map((team) => `
      <button class="team-card ${state.selectedTeam === team ? 'selected' : ''}" data-team="${team}">
        <div class="team-left"><div class="team-badge">⚽</div></div>
        <div class="team-right">
          <div class="label">${team}</div>
          <div class="sublabel">${state.selectedLeague}</div>
        </div>
      </button>
    `).join('');
    grid.querySelectorAll('.team-card').forEach((button) => {
      button.addEventListener('click', () => {
        state.selectedTeam = button.dataset.team;
        renderTeamGrid();
        $('#obConfirm1').disabled = false;
      });
    });
  }

  function renderBgGrid() {
    const grid = $('#obBgGrid');
    if (!grid) return;
    grid.innerHTML = (data.CARD_BACKGROUNDS || []).map((item) => `
      <button class="bg-opt ${state.background === item.id ? 'selected' : ''}" data-bg="${item.id}" style="background:${item.css}">
        <span>${item.label}</span>
      </button>
    `).join('');
    grid.querySelectorAll('.bg-opt').forEach((button) => {
      button.addEventListener('click', () => {
        state.background = button.dataset.bg;
        renderBgGrid();
      });
    });
  }

  function bindOnboarding() {
    const confirm1 = $('#obConfirm1');
    const next1 = $('#obNext1');
    const back2 = $('#obBack2');
    const next2 = $('#obNext2');
    const back3 = $('#obBack3');
    const finish = $('#obFinish');
    const signOutLink = $('#obSignOutLink');

    if (confirm1) {
      confirm1.addEventListener('click', () => {
        $('#ob-step-team').classList.add('hidden');
        $('#ob-step-follow').classList.remove('hidden');
        $('#ob-step-follow').style.display = 'flex';
      });
    }
    if (next1) {
      next1.addEventListener('click', () => {
        if (!state.selectedTeam) {
          toast('اختر فريقًا أولًا');
          return;
        }
        $('#ob-step-team').classList.add('hidden');
        $('#ob-step-follow').classList.remove('hidden');
        $('#ob-step-follow').style.display = 'flex';
      });
    }
    if (back2) {
      back2.addEventListener('click', () => {
        $('#ob-step-follow').classList.add('hidden');
        $('#ob-step-team').classList.remove('hidden');
      });
    }
    if (next2) {
      next2.addEventListener('click', () => {
        $('#ob-step-follow').classList.add('hidden');
        $('#ob-step-bg').classList.remove('hidden');
        $('#ob-step-bg').style.display = 'flex';
      });
    }
    if (back3) {
      back3.addEventListener('click', () => {
        $('#ob-step-bg').classList.add('hidden');
        $('#ob-step-follow').classList.remove('hidden');
        $('#ob-step-follow').style.display = 'flex';
      });
    }
    if (finish) {
      finish.addEventListener('click', () => {
        state.user = state.user || { displayName: $('#nameInput').value.trim() || 'ضيف' };
        state.user.displayName = $('#nameInput').value.trim() || state.user.displayName || 'ضيف';
        state.user.photoURL = state.photos[0] || '';
        saveUserState();
        renderProfile();
        showScreen('screen-shell');
        toast('أهلاً بك في Corner');
      });
    }
    if (signOutLink) {
      signOutLink.addEventListener('click', () => {
        showScreen('screen-auth');
        toast('يمكنك الدخول من جديد');
      });
    }
  }

  function bindAuth() {
    const photoInput = $('#photoInput');
    const photoPicker = $('#photoPicker');
    const nameInput = $('#nameInput');
    const signInButton = $('#btnSignIn');
    const googleButton = $('#btnGoogle');
    const guestButton = $('#btnGuest');

    if (photoPicker) {
      photoPicker.addEventListener('click', () => photoInput.click());
    }
    if (photoInput) {
      photoInput.addEventListener('change', (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = document.createElement('img');
          img.src = reader.result;
          photoPicker.innerHTML = '';
          photoPicker.appendChild(img);
          state.photos = [reader.result];
        };
        reader.readAsDataURL(file);
      });
    }

    if (signInButton) {
      signInButton.addEventListener('click', () => {
        const name = (nameInput.value || '').trim();
        if (!name) {
          toast('اكتب اسمك أولًا');
          return;
        }
        state.user = { displayName: name, photoURL: state.photos[0] || '' };
        saveUserState();
        showScreen('screen-onboard');
        renderLeagueTabs();
        renderTeamGrid();
        renderBgGrid();
        toast('مرحبًا بك');
      });
    }

    if (guestButton) {
      guestButton.addEventListener('click', () => {
        state.user = { displayName: 'ضيف', photoURL: '' };
        saveUserState();
        showScreen('screen-onboard');
        renderLeagueTabs();
        renderTeamGrid();
        renderBgGrid();
      });
    }

    if (googleButton) {
      googleButton.addEventListener('click', () => {
        toast('الاشتراك مع Google سيكون متاحًا قريبًا');
      });
    }
  }

  function init() {
    initFirebase();
    loadUserState();
    bindAuth();
    bindOnboarding();
    bindShell();
    renderLeagueTabs();
    renderTeamGrid();
    renderBgGrid();
    renderShell();
    const splash = $('#screen-splash');
    if (splash) {
      splash.classList.add('hidden');
    }
    if (state.user) {
      showScreen('screen-shell');
    } else {
      showScreen('screen-auth');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
