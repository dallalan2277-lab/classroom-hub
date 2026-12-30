// baroque/src/credits.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3], [S14] 표시가 붙은 곳만 달라요.
import { RECS } from './data/recs.js';
export const CREDITS = [
  ['악보', '바흐 에어(BWV 1068)는 뮤토피아 프로젝트의 [제프 코비(Jeff Covey) 악보 242번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=242)([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ko)), 비발디 봄(RV 269) 1악장은 뮤토피아 프로젝트의 [smailliw 악보 301번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=301)([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ko)), 파헬벨 카논은 뮤토피아 프로젝트의 미하엘 피셔 폰 몰라르트 악보([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko)), 바흐 푸가 사단조(BWV 578)는 뮤토피아 프로젝트의 패드라이크 패닝(Padraic Fanning) 악보([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ko)), 퍼셀 디도의 탄식은 파비오 바스케스의 악보(CC0)에서 음을 옮겼어요. ‘사이 채우기’의 숫자는 퍼셀의 화음을 쉽게 줄여 수업용으로 적은 거예요. 바흐 파사칼리아(BWV 582), 푸가의 기법 1번, 비발디 조화의 영감 6번(RV 356)은 뮤토피아 프로젝트의 공개 악보예요. 옮긴 음 자료는 CC BY-SA 4.0으로 나눠요.'],
  // [S14] 1차시의 두 곡에 나오는 것만. 다른 차시의 초상이 화면에 나오면 people.js의 credit을 보고 여기와 sil/CREDITS.md에 더해요
  ['작곡가의 초상', '바흐는 엘리아스 고틀로프 하우스만이 1748년에 그린 [초상](https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach.jpg), 퍼셀은 존 클로스터만이나 그 공방이 1695년쯤 또는 그 뒤에 그린 [초상](https://commons.wikimedia.org/wiki/File:Henry_Purcell_Closterman.jpg)이에요. 둘 다 저작권이 끝난 그림이고, 위키미디어 공용의 사진을 줄여서 가장자리를 어둠에 녹였어요. 실을 쥔 것처럼 보이는 것은 비유예요.'],
  ['작곡가의 글', '〈에어〉의 1730년쯤 악보는 위키백과 [관현악 모음곡(바흐)](https://en.wikipedia.org/wiki/Orchestral_suites_%28Bach%29), 대학생 악단과 커피하우스는 [카페 치머만](https://en.wikipedia.org/wiki/Caf%C3%A9_Zimmermann), 런던의 여학교 공연은 〈디도와 에네아스〉의 [1689년 대본](https://en.wikisource.org/wiki/Dido_and_Aeneas_%281689%29) 표지에서 확인했어요.'],
  ['악기 소리', '하프시코드(쳄발로)와 오르간은 진짜 악기를 음마다 녹음한 VCSL(Versilian Community Sample Library, CC0)이에요.'],
  ['글꼴', '모이라이 원과 원티드 산스, 노토 뮤직(모두 OFL)이에요.'],
  ...Object.values(RECS).filter((r) => r.file).map((r) => ['연주 녹음', r.file.credit]),
  ['연주 영상', '유튜브에 공개된 영상을 그 자리에서 재생해요. ' + Object.values(RECS).filter((r) => r.yt).map((r) => r.yt.who.split(',')[0]).filter((x, i, a) => a.indexOf(x) === i).join(', ') + '의 연주예요.']
];
