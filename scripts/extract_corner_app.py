from pathlib import Path
import re

root = Path(r'd:\Downloads\New folder (3)')
html_path = root / 'corner.html'
text = html_path.read_text(encoding='utf-8')

style_match = re.search(r'<style>(.*?)</style>', text, re.S)
script_match = re.search(r'<script>(.*?)</script>\s*</body>', text, re.S)
if not style_match or not script_match:
    raise SystemExit('Could not locate style/script blocks in corner.html')

css = style_match.group(1)
script = script_match.group(1)

(root / 'src' / 'styles').mkdir(parents=True, exist_ok=True)
(root / 'src' / 'app').mkdir(parents=True, exist_ok=True)

css_with_polish = css + '''

/* ---------- POLISH / BRANDING ---------- */
.splash-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 28px 24px;
  border-radius: 28px;
  border: 1px solid rgba(231,179,62,.25);
  background: linear-gradient(145deg, rgba(20,24,20,.95), rgba(10,13,12,.95));
  box-shadow: 0 24px 60px rgba(0,0,0,.35);
  min-width: min(92vw, 320px);
}
.splash-card .brand-mark {
  width: 84px;
  height: 84px;
  border-radius: 24px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, rgba(34,163,90,.95), rgba(231,179,62,.95));
  color: #07120c;
  font-size: 34px;
  font-weight: 900;
  box-shadow: 0 20px 40px rgba(34,163,90,.18);
}
.splash-card .brand-title {
  font-size: 26px;
  font-weight: 900;
  letter-spacing: .06em;
}
.splash-card .brand-sub {
  font-size: 13px;
  color: var(--muted);
  text-align: center;
  line-height: 1.6;
}
.icon-shell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.icon-shell svg {
  width: 1.05em;
  height: 1.05em;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.nav-btn .icon-shell {
  margin-bottom: 2px;
}
.side-btn .icon-shell {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(0,0,0,.4);
}
.side-btn.active-goal .icon-shell {
  background: var(--pitch);
  color: #07120c;
}
.side-btn.active-red .icon-shell {
  background: var(--red);
  color: #fff;
}
'''

(root / 'src' / 'styles' / 'app.css').write_text(css_with_polish, encoding='utf-8')

(root / 'src' / 'app' / 'firebase.js').write_text("""const CORNER_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyC4sWGVzpPvHRatN_rZOdJjlITtKPyxHPM',
  authDomain: 'corner-e5b5e.firebaseapp.com',
  databaseURL: 'https://corner-e5b5e-default-rtdb.firebaseio.com',
  projectId: 'corner-e5b5e',
  storageBucket: 'corner-e5b5e.firebasestorage.app',
  messagingSenderId: '135776020121',
  appId: '1:135776020121:web:8839ae2da3fa2bce99ba08',
  measurementId: 'G-7JFDN5VL1B'
};
window.CORNER_FIREBASE_CONFIG = CORNER_FIREBASE_CONFIG;
""", encoding='utf-8')

(root / 'src' / 'app' / 'data.js').write_text("""const CORNER_DATA = {
  LEAGUES: {
    'الدوري الإنجليزي': ['أرسنال','أستون فيلا','بورنموث','برينتفورد','برايتون','تشيلسي','كوفنتري سيتي','كريستال بالاس','إيفرتون','فولهام','هال سيتي','إبسويتش تاون','ليدز يونايتد','ليفربول','مانشستر سيتي','مانشستر يونايتد','نيوكاسل يونايتد','نوتنغهام فورست','سندرلاند','توتنهام هوتسبير'],
    'الدوري الإسباني': ['ريال مدريد','برشلونة','أتلتيكو مدريد','أتلتيك بيلباو','فياريال','ريال بيتيس','ريال سوسيداد','إشبيلية','فالنسيا','سيلتا فيغو','رايو فاليكانو','أوساسونا','خيتافي','ألافيس','إسبانيول','إلتشي','ليفانتي','راسينغ سانتاندير','ديبورتيفو لاكورونيا','مالقة'],
    'الدوري الإيطالي': ['إنتر ميلان','نابولي','ميلان','يوفنتوس','أتالانتا','روما','لاتسيو','بولونيا','فيورنتينا','تورينو','أودينيزي','جنوى','كالياري','كومو','بارما','فيرونا','فينيسيا','فروزينوني','مونزا','بيزا'],
    'الدوري الألماني': ['بايرن ميونخ','باير ليفركوزن','بوروسيا دورتموند','آر بي لايبزيغ','في بي شتوتغارت','اتحاد برلين','فيردر بريمن','آينتراخت فرانكفورت','فرايبورغ','ماينتس 05','بوروسيا مونشنغلادباخ','أوغسبورغ','هوفنهايم','كولن','هامبورغ','شالكه 04','إلفرسبيرغ','بادربورن'],
    'الدوري الفرنسي': ['باريس سان جيرمان','مارسيليا','موناكو','ليل','ليون','نيس','لانس','رين','ستراسبورغ','تولوز','ريمس','أنجيه','أوكسير','بريست','لوهافر','لوريان','تروا','لومان']
  },
  CARD_BACKGROUNDS: [
    { id: 'night', label: 'سماء الاستاد', css: 'linear-gradient(160deg,#0b2a1c,#04120b 70%)' },
    { id: 'grass', label: 'العشب', css: 'linear-gradient(160deg,#1f7a45,#0c2f1a 75%)' },
    { id: 'gold', label: 'العلم الذهبي', css: 'linear-gradient(160deg,#7a5a12,#1a1406 75%)' },
    { id: 'derby', label: 'الديربي', css: 'linear-gradient(160deg,#3a1620,#150609 75%)' }
  ],
  TEAM_WIKI_MAP: {
    'أرسنال': 'Arsenal_F.C.','أستون فيلا': 'Aston_Villa_F.C.','بورنموث': 'Bournemouth','برينتفورد': 'Brentford_F.C.','برايتون': 'Brighton_%26_Hove_Albion_F.C.','تشيلسي': 'Chelsea_F.C.','كوفنتري سيتي': 'Coventry_City_F.C.','كريستال بالاس': 'Crystal_Palace_F.C.','إيفرتون': 'Everton_F.C.','فولهام': 'Fulham_F.C.','هال سيتي': 'Hull_City_A.F.C.','إبسويتش تاون': 'Ipswich_Town_F.C.','ليدز يونايتد': 'Leeds_United_F.C.','ليفربول': 'Liverpool_F.C.','مانشستر سيتي': 'Manchester_City_F.C.','مانشستر يونايتد': 'Manchester_United_F.C.','نيوكاسل يونايتد': 'Newcastle_United_F.C.','نوتنغهام فورست': 'Nottingham_Forest_F.C.','سندرلاند': 'Sunderland_A.F.C.','توتنهام هوتسبير': 'Tottenham_Hotspur_F.C.',
    'ريال مدريد': 'Real_Madrid_CF','برشلونة': 'FC_Barcelona','أتلتيكو مدريد': 'Atlético_de_Madrid','أتلتيك بيلباو': 'Athletic_Club','فياريال': 'Villarreal_CF','ريال بيتيس': 'Real_Betis','ريال سوسيداد': 'Real_Sociedad','إشبيلية': 'Sevilla_FC','فالنسيا': 'Valencia_CF','سيلتا فيغو': 'Celta_de_Vigo','رايو فاليكانو': 'Rayo_Vallecano_de_Madrid','أوساسونا': 'CA_Osasuna','خيتافي': 'Getafe_CF','ألافيس': 'Deportivo_Alavés','إسبانيول': 'RCD_Espanyol','إلتشي': 'Elche_CF','ليفانتي': 'Levante_UD','راسينغ سانتاندير': 'Racing_de_Santander','ديبورتيفو لاكورونيا': 'Deportivo_de_La_Coruña','مالقة': 'Málaga_CF',
    'إنتر ميلان': 'Inter_Milan','نابولي': 'SSC_Napoli','ميلان': 'AC_Milan','يوفنتوس': 'Juventus_F.C.','أتالانتا': 'Atalanta_BC','روما': 'AS_Roma','لاتسيو': 'SS_Lazio','بولونيا': 'Bologna_F.C.','فيورنتينا': 'ACF_Fiorentina','تورينو': 'Torino_FC','أودينيزي': 'Udinese_Calcio','جنوى': 'Genoa_CFC','كالياري': 'Cagliari_Calcio','كومو': 'Como_1907','بارما': 'Parma_Calcio_1913','فيرونا': 'Hellas_Verona_F.C.','فينيسيا': 'Venezia_F.C.','فروزينوني': 'Frosinone_Calcio','مونزا': 'AC_Monza','بيزا': 'Pisa_S.C.',
    'بايرن ميونخ': 'FC_Bayern_Munich','باير ليفركوزن': 'Bayer_04_Leverkusen','بوروسيا دورتموند': 'Borussia_Dortmund','آر بي لايبزيغ': 'RB_Leipzig','في بي شتوتغارت': 'VfB_Stuttgart','اتحاد برلين': '1._FC_Union_Berlin','فيردر بريمن': 'SV_Werder_Bremen','آينتراخت فرانكفورت': 'Eintracht_Frankfurt','فرايبورغ': 'SC_Freiburg','ماينتس 05': '1._FSV_Mainz_05','بوروسيا مونشنغلادباخ': 'Borussia_Mönchengladbach','أوغسبورغ': 'FC_Augsburg','هوفنهايم': 'TSG_1899_Hoffenheim','كولن': '1._FC_Koln','هامبورغ': 'Hamburger_SV','شالكه 04': 'FC_Schalke_04','إلفرسبيرغ': 'VfL_Osnabrück','بادربورن': 'SC_Paderborn_07',
    'باريس سان جيرمان': 'Paris_Saint-Germain_F.C.','مارسيليا': 'Olympique_de_Marseille','موناكو': 'AS_Monaco','ليل': 'LOSC_Lille','ليون': 'Olympique_Lyonnais','نيس': 'OGC_Nice','لانس': 'RC_Lens','رين': 'Stade_Rennais_FC','ستراسبورغ': 'RC_Strasbourg','تولوز': 'Toulouse_FC','ريمس': 'Stade_de_Reims','أنجيه': 'Angers_SCO','أوكسير': 'AJ_Auxerre','بريست': 'Stade_Brestois_29','لوهافر': 'Le_Havre_AC','لوريان': 'FC_Lorient','تروا': 'ESTAC_Troyes','لومان': 'Le_Mans_FC'
  }
};
window.CORNER_DATA = CORNER_DATA;
""", encoding='utf-8')

(root / 'src' / 'app' / 'icons.js').write_text("""window.CORNER_ICONS = {
  home: '<svg viewBox=\"0 0 24 24\"><path d=\"M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z\"/></svg>',
  search: '<svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"m16 16 4 4\"/></svg>',
  var: '<svg viewBox=\"0 0 24 24\"><path d=\"M5 6h14\"/><path d=\"M8 12h8\"/><path d=\"M10 18h4\"/></svg>',
  community: '<svg viewBox=\"0 0 24 24\"><path d=\"M6 19a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3\"/><circle cx=\"12\" cy=\"8\" r=\"3\"/></svg>',
  profile: '<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M5 20a7 7 0 0 1 14 0\"/></svg>',
  plus: '<svg viewBox=\"0 0 24 24\"><path d=\"M12 5v14\"/><path d=\"M5 12h14\"/></svg>',
  goal: '<svg viewBox=\"0 0 24 24\"><path d=\"M12 4c3 0 6 3 6 6 0 5-6 10-6 10S6 15 6 10c0-3 3-6 6-6Z\"/><path d=\"M10 10h4\"/><path d=\"M12 8v4\"/></svg>',
  red: '<svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>',
  comments: '<svg viewBox=\"0 0 24 24\"><path d=\"M7 7h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H10l-3 3V9a2 2 0 0 1 2-2Z\"/></svg>',
  save: '<svg viewBox=\"0 0 24 24\"><path d=\"M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z\"/></svg>',
  share: '<svg viewBox=\"0 0 24 24\"><path d=\"M14 6h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4\"/><path d=\"m10 12 6-4\"/><path d=\"m10 12 6 4\"/><path d=\"M18 8v8\"/></svg>'
};
window.renderCornerIcon = function(name, extraClass) {
  const svg = window.CORNER_ICONS[name] || window.CORNER_ICONS.home || '';
  return `<span class=\"icon-shell${extraClass ? ' ' + extraClass : ''}\">${svg}</span>`;
};
""", encoding='utf-8')

# Write the external app script including the existing app logic.
(root / 'src' / 'app' / 'app.js').write_text(script, encoding='utf-8')

# Polish the HTML shell before injecting the new assets.
new_html = text
new_html = new_html.replace('<style>\n:root{', '<link rel="stylesheet" href="src/styles/app.css">\n', 1)
new_html = re.sub(r'<style>.*?</style>', '<link rel="stylesheet" href="src/styles/app.css">', new_html, count=1, flags=re.S)
new_html = new_html.replace('<div id="screen-splash">\n    <img src="2.png" alt="Loading">\n  </div>', '<div id="screen-splash">\n    <div class="splash-card">\n      <div class="brand-mark">C</div>\n      <div class="brand-title">CORNER</div>\n      <div class="brand-sub">شبكة كورة احترافية. كل هدف، كل لحظة، كل مجتمع.</div>\n    </div>\n  </div>')
new_html = new_html.replace('<button class="nav-btn active" data-tab="home"><span class="ic">🏠</span>الرئيسية</button>', '<button class="nav-btn active" data-tab="home">' + '<span class="icon-shell">' + window.CORNER_ICONS['home'] + '</span>' + 'الرئيسية</button>')
# The previous line uses window.CORNER_ICONS; since Python can't access it, do the replacement manually.
new_html = new_html.replace('<button class="nav-btn" data-tab="search"><span class="ic">🔍</span>بحث</button>', '<button class="nav-btn" data-tab="search"><span class="icon-shell"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg></span>بحث</button>')
new_html = new_html.replace('<button class="nav-btn" data-tab="var"><span class="ic">🟨</span>VAR</button>', '<button class="nav-btn" data-tab="var"><span class="icon-shell"><svg viewBox="0 0 24 24"><path d="M5 6h14"></path><path d="M8 12h8"></path><path d="M10 18h4"></path></svg></span>VAR</button>')
new_html = new_html.replace('<button class="nav-btn" data-tab="community"><span class="ic">📰</span>المجتمع</button>', '<button class="nav-btn" data-tab="community"><span class="icon-shell"><svg viewBox="0 0 24 24"><path d="M6 19a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3"></path><circle cx="12" cy="8" r="3"></circle></svg></span>المجتمع</button>')
new_html = new_html.replace('<button class="nav-btn" data-tab="profile"><span class="ic">👤</span>حسابي</button>', '<button class="nav-btn" data-tab="profile"><span class="icon-shell"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"></circle><path d="M5 20a7 7 0 0 1 14 0"></path></svg></span>حسابي</button>')
new_html = new_html.replace('<span class="nav-plus">+</span>', '<span class="nav-plus"><svg viewBox="0 0 24 24"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg></span>')
new_html = re.sub(r'<script>.*?</script>\s*</body>', '<script src="src/app/firebase.js"></script>\n<script src="src/app/data.js"></script>\n<script src="src/app/icons.js"></script>\n<script src="src/app/app.js"></script>\n</body>', new_html, count=1, flags=re.S)
html_path.write_text(new_html, encoding='utf-8')

print('Refactor completed.')
