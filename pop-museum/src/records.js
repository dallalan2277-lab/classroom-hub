/* 진짜 음반과 무대(유튜브). 주소와 들을 곳은 여기 한 곳에만 적는다. ok: 소리로 확인한 구간(근거는 작업 폴더의 research/records.md) */
const R = {
  chae: { id: 'MZDhXvTb7_M', title: '아리랑', who: '채동원', y: 1930, start: 26, end: 63, ok: 1 },
  columbia: { id: 'Za28uNuO3ME', title: '아리랑', who: '콜럼비아재즈밴드', y: 1936, start: 15, end: 43, ok: 1 },
  mokpo: { id: 'lWs8YSAdyZQ', title: '목포의 눈물', who: '이난영', y: 1935, start: 8, end: 34, ok: 1 },
  mambo: { id: '3D5Jxnu7nas', title: '아리랑 맘보', who: '전영주', y: 1955, start: 14, end: 34, ok: 1 },
  fever: { id: '3BVWiegNDAY', title: 'Fever', who: '김시스터즈', y: 1959, start: 30, end: 46, ok: 1 },
  shin59: { id: 'o8peds3Npp8', title: '아리랑', who: '신중현', y: 1959 },
  add4: { id: 'CYEMYUa7De4', title: '비속의 여인', who: '애드훠', y: 1964, start: 0, end: 30, ok: 1 },
  pearl: { id: 'kjbyqIwzh94', title: '커피 한 잔', who: '펄시스터즈', y: 1968, note: '1968년 노래입니다. 이 음원은 1989년에 다시 나온 음반에 실린 것입니다.' },
  camellia: { id: '2cKR_LY-nuI', title: '동백 아가씨', who: '이미자', y: 1964, note: '1964년 노래입니다. 이 음원은 2005년에 나온 음반에 실린 것입니다.' },
  miin: { id: 'pf-xp0PO3PA', title: '미인', who: '신중현과 엽전들', y: 1974, start: 18, end: 55, ok: 1 },
  why: { id: '4wh5rtI4Op4', title: '왜 불러', who: '송창식', y: 1975, note: '1975년 노래를 뒷날 무대에서 다시 부른 영상입니다.', start: 1, end: 31, ok: 1 },
  danbal: { id: 'fOIak3ZGpAk', title: '단발머리', who: '조용필', y: 1980, start: 9, end: 35, ok: 1 },
  because: { id: '6O8oM-vPRtY', title: '사랑하기 때문에', who: '유재하', y: 1987, start: 184, end: 216, ok: 1 },
  nan: { id: 'OEDHEzs5kyk', title: '난 알아요', who: '서태지와 아이들', y: 1992 },
  hayeoga: { id: 'QNQI5J2gHl4', title: '하여가', who: '서태지와 아이들', y: 1993, start: 88, end: 116, ok: 1 },
  garion: { id: 'H341gIFcTm0', title: '옛 이야기', who: '가리온', y: 2004 },
  nextari: { id: '8xaCz-jeGjM', title: '아리랑', who: 'N.EX.T', y: 1997 },
  yb: { id: 'P4DTu5gqrFc', title: '아리랑', who: '윤도현밴드', y: 2002 },
  tellme: { id: 'BlHv3BbBv6A', title: 'Tell Me', who: '원더걸스', y: 2007, start: 69, end: 86, ok: 1 },
  two: { id: 'lfBdGT4dn4E', title: 'Two of Hearts', who: '스테이시 큐', y: 1986, start: 41, end: 62, ok: 1 },
  gee: { id: 'U7mPqycQ0tQ', title: 'Gee', who: '소녀시대', y: 2009 },
  gangnam: { id: '9bZkp7q19f0', title: '강남스타일', who: '싸이', y: 2012, start: 58, end: 80, ok: 1 },
  bang: { id: '2ips2mM7Zqw', title: '뱅뱅뱅', who: '빅뱅', y: 2015 },
  dynamite: { id: 'gdZLi9oWNZg', title: 'Dynamite', who: 'BTS', y: 2020 },
  tiger: { id: 'SmTRaSg2fTQ', title: '범 내려온다', who: '이날치', y: 2020, note: '음반은 2020년에 나왔고, 이 영상은 온스테이지 무대입니다.', start: 4, end: 34, ok: 1 },
  ditto: { id: 'pSUydWEqKwE', title: 'Ditto', who: '뉴진스', y: 2022, start: 83, end: 125, ok: 1 },
  shy: { id: 'ArmDp-zijuc', title: 'Super Shy', who: '뉴진스', y: 2023, start: 80, end: 93, ok: 1 },
  apt: { id: 'ekr2nIex040', title: 'APT.', who: '로제·브루노 마스', y: 2024, start: 32, end: 59, ok: 1 },
  golden: { id: 'yebNIHKAC4A', title: 'Golden', who: 'HUNTR/X', y: 2025, start: 50, end: 82, ok: 1 },
  mermer: { id: 'GxChUrrY4bc', title: '꿈꾸던 어른이 되었나요?', who: '머무르', y: 2026, start: 12, end: 42 },
  hanroro: { id: 'h0KIWaUEIgQ', title: '사랑하게 될 거야', who: '한로로', y: 2023, start: 1, end: 34 },
  chudahye: { id: 'CuDp6MPHdZM', title: '허쎄', who: '추다혜차지스', y: 2025 },
  body: { id: 'RBaSiVjtKR4', title: 'Body to Body', who: 'BTS', y: 2026, start: 143, end: 177, ok: 1 },
};
/* 1896년 원통 녹음. 저장소에 넣지 않고 도서관 주소를 바로 튼다 */
export const LOC = 'https://stream-media.loc.gov/blogs/folklife/afc_arirang_jong_sik_ahn_and_he_chel_ye_2.mp3';
export const CREDIT = '1896년 녹음: 미국 의회도서관 소장·공개 음원. Alice C. Fletcher Collection of Korean Cylinder Recordings (AFC 1948/079), American Folklife Center, Library of Congress';
export const rec = (k, more) => { const r = R[k]; return { start: 0, tab: `${r.y} ${r.who || r.title}`, by: `${r.who} · ${r.y}년`, ...r, ...more }; };
export const recs = (...ks) => ks.map((k) => (Array.isArray(k) ? rec(k[0], k[1]) : rec(k)));
