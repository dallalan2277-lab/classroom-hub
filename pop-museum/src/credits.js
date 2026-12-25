/* 출처: 이름을 꼭 밝혀야 하는 녹음(CC BY)이 들어 있어 화면에서도 볼 수 있게 둔다. CREDITS.md와 같은 내용이어야 한다 */
import { h } from './util.js';
import { CREDIT } from './records.js';
const L = [
  ['아리랑 편곡', '널리 부르는 아리랑의 멜로디를 이 학습지에서 시대마다 새로 편곡했습니다. 그 시대의 음반을 옮긴 것이 아니라 연주 방식을 본떠 만든 소리입니다. ‘처음 듣는 노래’는 이 학습지를 위해 새로 지은 멜로디입니다.'],
  ['악기 소리', '바이올린, 클라리넷, 트럼펫, 피아노, 기타, 하모니카, 북 같은 악기는 진짜 악기를 녹음한 공개 자료로 연주했습니다. VSCO 2 Community Edition과 VCSL, Virtuosity Drums(Versilian Studios, CC0), Meatbass와 Growlybass, Shinyguitar, Black And Green Guitars(Karoryfer Samples, CC0), 아이오와대학교 전자음악 스튜디오의 악기 녹음, freesound의 Noted451이 올린 나무 토막 녹음(530437번, CC0)입니다. 1987년 판의 플루트, 바이올린, 비올라, 첼로는 연주자가 이어서 연주한 녹음(로체스터대학교 URMP 데이터세트, CC0)에서 음을 옮겼습니다. 신시사이저, 드럼 머신, 전자 베이스는 컴퓨터로 계산해 만들었습니다.', [['URMP 데이터세트', 'https://doi.org/10.5061/dryad.ng3r749']]],
  ['노랫소리', '2008년 판과 2023년 판의 노랫소리는 사람이 부른 것이 아닙니다. 인공지능(구글 제미나이)이 읽은 말소리를 한 음절씩 잘라 멜로디에 맞췄습니다.'],
  ['캐스터네츠', '‘castanets dry.wav’, Satoration, freesound.org 57299번, CC BY 4.0. 한 번씩 치는 소리로 잘라 썼습니다.', [['원본 듣기', 'https://freesound.org/s/57299/'], ['사용 조건', 'https://creativecommons.org/licenses/by/4.0/deed.ko']]],
  ['1896년 녹음', CREDIT.replace('1896년 녹음: ', '') + '. 도서관 주소에서 바로 틉니다.', [['도서관 소개 글', 'https://blogs.loc.gov/folklife/2023/04/the-alice-fletcher-korean-cylinder-recordings-a-small-part-of-d-c-history/']]],
  ['진짜 음반과 영상', '유튜브에 공개된 영상을 그 자리에서 틉니다. 영상과 음원 파일은 이 학습지에 들어 있지 않습니다. 1929·1930·1932·1936·1955년 음반은 개인 채널에 올라온 자료입니다.'],
  ['그림', '연주자와 물건 그림은 이미지 생성 AI로 만들었습니다. 실제 인물을 보고 그린 것이 아니며, 1896년 방의 사람들도 상상해 그렸습니다.'],
  ['숫자', '음반 매출은 한국콘텐츠진흥원 『2011 음악산업백서』, 디지털 음악 매출은 문화체육관광부 K-공감(2008년 2월 5일), 금지곡 목록은 국가기록원 ‘금기와 자율’에서 옮겼습니다.'],
  ['글꼴', 'Wanted Sans. Copyright © 2024 Wanted Lab, Inc. SIL Open Font License 1.1. 쓰는 글자만 남겨 줄였습니다.'],
];
let box = null;
export function openCredits(app) {
  app.hush(); if (!box) { box = h('dialog.deep.cred', { 'aria-labelledby': 'cred-t' }, h('div.deep-top', {}, h('h2', { id: 'cred-t' }, '소리와 그림의 출처'), h('button.btn', { type: 'button', on: { click: () => box.close() } }, '닫기')), h('dl', { tabindex: '0', 'aria-labelledby': 'cred-t' }, L.flatMap(([t, p, u]) => [h('dt', {}, t), h('dd', {}, p, (u || []).flatMap(([n, a]) => [' ', h('a', { href: a, target: '_blank', rel: 'noopener' }, n)]))]))); box.addEventListener('click', (e) => { if (e.target === box) box.close(); }); document.body.append(box); }
  box.showModal(); box.querySelector('dl').scrollTop = 0;
}
