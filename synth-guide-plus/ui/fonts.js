// 두 화면(소리 실험실과 자유 연주)이 함께 쓰는 글꼴. 늦거나 막혀도 기다리지 않는다(기기 글꼴로 보인다).
const sheets = [
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@200;300;400;500&display=swap',
  'https://cdn.jsdelivr.net/npm/galmuri@2.40.0/dist/galmuri.css'
];
let asked = false;
export function loadFonts() {
  if (asked) return;
  asked = true;
  for (const href of sheets) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onerror = () => link.remove();
    document.head.append(link);
  }
}
