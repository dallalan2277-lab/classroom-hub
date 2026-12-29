// baroque/src/credits.js을 옮겨 왔어요(커밋 4c05e02의 것). [S3] 표시가 붙은 곳만 달라요.
import { RECS } from './data/recs.js';
export const CREDITS = [
  ['악보', '바흐 에어(BWV 1068)는 뮤토피아 프로젝트의 [제프 코비(Jeff Covey) 악보 242번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=242)([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ko)), 비발디 봄(RV 269) 1악장은 뮤토피아 프로젝트의 [smailliw 악보 301번](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=301)([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ko)), 파헬벨 카논은 뮤토피아 프로젝트의 미하엘 피셔 폰 몰라르트 악보([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko)), 바흐 푸가 사단조(BWV 578)는 뮤토피아 프로젝트의 패드라이크 패닝(Padraic Fanning) 악보([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ko)), 퍼셀 디도의 탄식은 파비오 바스케스의 악보(CC0)에서 음을 옮겼어요. ‘사이 채우기’의 숫자는 퍼셀의 화음을 쉽게 줄여 수업용으로 적은 거예요. 바흐 파사칼리아(BWV 582), 푸가의 기법 1번, 비발디 조화의 영감 6번(RV 356)은 뮤토피아 프로젝트의 공개 악보예요. 옮긴 음 자료는 CC BY-SA 4.0으로 나눠요.'],
  ['악기 소리', '하프시코드(쳄발로)와 오르간은 진짜 악기를 음마다 녹음한 VCSL(Versilian Community Sample Library, CC0)이에요.'],
  ['글꼴', '모이라이 원과 원티드 산스, 노토 뮤직(모두 OFL)이에요.'],
  ...Object.values(RECS).filter((r) => r.file).map((r) => ['연주 녹음', r.file.credit]),
  ['연주 영상', '유튜브에 공개된 영상을 그 자리에서 재생해요. ' + Object.values(RECS).filter((r) => r.yt).map((r) => r.yt.who.split(',')[0]).filter((x, i, a) => a.indexOf(x) === i).join(', ') + '의 연주예요.']
];
