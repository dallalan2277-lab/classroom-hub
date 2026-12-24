// 진짜 연주자의 독주 토막(자유 이용 녹음): 곡, 연주자, 이용 조건, 출처 쪽. 소리 파일은 assets/a/r**.m4a, 자세한 출처는 assets/a/CREDITS.txt
// look: 다른 악기가 함께 나오거나 음역이 낯설어 듣기만 하고 문제로는 내지 않아요
export const SOLO = {
  flute: { t: '드뷔시 〈시링크스〉', by: '세라 배싱스웨이트', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Debussy_-_Syrinx.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
  oboe: { t: '페를링 오보에 연습곡 작품 31 중 28번', by: '에런 힐', lic: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Ferling_Oboe_Study_No_28_Aaron_Hill.ogg', lurl: 'https://creativecommons.org/licenses/by/3.0/' },
  clarinet: { t: '거슈윈 〈랩소디 인 블루〉', by: '미국 해병대 군악대', lic: '퍼블릭 도메인', url: 'https://commons.wikimedia.org/wiki/File:US_Marine_Band_Rhapsody_in_Blue.oga', lurl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps' },
  bassoon: { t: '닐센 〈목관 5중주〉 3악장', by: '카리온 목관 5중주단', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Carl_Nielsen_-_Wind_Quintet_-_3._Praeludium_-_Adagio._Tema_con_variazioni_-_Un_poco_andantino.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
  violin: { t: '바흐 〈무반주 바이올린 소나타 1번〉 1악장', by: '이름이 알려지지 않은 연주자', lic: 'CC0 1.0', url: 'https://commons.wikimedia.org/wiki/File:J._S._Bach_%E2%80%93_Violin_Sonata_No.1_in_G_minor,_BWV_1001,_I._Adagio.ogg', lurl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  viola: { t: '바흐 〈무반주 첼로 모음곡 5번〉 전주곡(비올라로 연주)', by: '일라이어스 골드스타인', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bach_-_Cello_Suite_No._5_-_1._Prelude.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/2.0/' },
  cello: { t: '바흐 〈무반주 첼로 모음곡 1번〉 전주곡', by: '존 미셸', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:JOHN_MICHEL_CELLO-J_S_BACH_CELLO_SUITE_1_in_G_Prelude.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  bass: { t: '베토벤 〈교향곡 8번〉 4악장의 더블베이스 부분', by: '발터 바흐쾨니히', lic: 'CC BY 4.0', url: 'https://doi.org/10.14279/depositonce-6729', lurl: 'https://creativecommons.org/licenses/by/4.0/' },
  harp: { t: '라벨 〈서주와 알레그로〉', by: '캐런 그림지(미국 해병대 군악대)', lic: '퍼블릭 도메인', url: 'https://commons.wikimedia.org/wiki/File:US_Marine_Band_Introduction_and_Allegro_(Ravel).opus', lurl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps' },
  horn: { t: '바그너 〈지크프리트〉의 뿔피리 신호', by: '미국 해병대 군악대', lic: '퍼블릭 도메인', url: 'https://commons.wikimedia.org/wiki/File:Siegfried_Fantasie_(military_band_pastiche).ogg', lurl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Marine_Corps' },
  trumpet: { t: '하이든 〈트럼펫 협주곡〉 1악장', by: '에스테반 바타얀, 갈리시아 왕립 필하모니아', lic: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Real_Filharmon%C3%ADa_de_Galicia_-_Haydn\'s_Trumpet_Concerto_in_E-flat_major,_Hob.VIIe-1_-_I._Allegro.ogg', lurl: 'https://creativecommons.org/licenses/by/3.0/' },
  trombone: { t: '프라이어 〈스코틀랜드의 블루벨〉', by: '데니스 스미스', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Arthur_Pryor_-_Blue_Bells_of_Scotland,_for_Trombone_and_Band.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/2.0/', look: 1 },
  tuba: { t: '텔레만 코랄의 튜바 부분', by: '아드리안 마이보름', arr: '루돌프 마우어스베르거', lic: 'CC BY 4.0', url: 'https://www.audiolabs-erlangen.de/resources/MIR/2025-ChoraleBricks/Telemann_DerLiebenSonneLichtUndPracht', lurl: 'https://creativecommons.org/licenses/by/4.0/' },
  timpani: { t: '베토벤 〈교향곡 8번〉 1악장의 팀파니 부분', by: '파울 브람뵈크', lic: 'CC BY 4.0', url: 'https://doi.org/10.14279/depositonce-6729', lurl: 'https://creativecommons.org/licenses/by/4.0/' },
  xylophone: { t: '생상스 〈동물의 사육제〉 중 \'화석\'', by: '시애틀 청소년 교향악단', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Saint-Saens_-_The_Carnival_of_the_Animals_-_12_Fossiles.ogg', lurl: 'https://creativecommons.org/licenses/by-sa/2.0/', look: '피아노와 현악기도 함께 나와요' },
};
// '처음 듣는 대목' 단계에만 나오는 토막(assets/a/r**1.m4a)이 있는 악기. 곡이 위와 다르면 곡과 연주자도 적어요. 자동 생성: audio/mk_use2.py
export const NEXT = { flute: {}, oboe: {}, clarinet: { t: '닐센 〈목관 5중주〉 3악장', by: '카리온 목관 5중주단' }, bassoon: {}, violin: {}, viola: {}, cello: {}, harp: {}, horn: { t: '닐센 〈목관 5중주〉 3악장', by: '카리온 목관 5중주단' }, trumpet: {}, tuba: {}, bass: {}, timpani: {} };
export const BLIND = Object.keys(NEXT);
// 차례 화면 맨 아래에 보이는 출처
export const CREDITS = [
  ['이어 만든 소리(퍼셀 멜로디, 연습용 합주)', 'Versilian Studios의 VSCO 2 CE·VCSL(CC0), 아이오와대학교 전자음악 스튜디오의 악기 녹음, freesound의 Noted451·SamuelGremaud·JarredGibb(CC0). 퍼셀 멜로디의 첼로·클라리넷·오보에·바순은 Orchestral Tools의 Berlin Free Orchestra(SINE Player)로 연주했어요'],
  ['퍼셀 멜로디의 바이올린과 플루트', '사람이 연주한 퍼셀 〈압델라저〉 론도(로체스터 대학교 URMP 녹음 자료, CC0)예요. 다른 악기와 박자가 맞게 빠르기를 늦추고, 음높이를 맞추고, 울림을 더했어요'],
  ['문제에 나오는 진짜 연주 토막', '열 악기가 함께 쓰는 짧은 멜로디, 함께 연주하는 토막, 그리고 다른 대목 가운데 일부는 바흐 〈푸가의 기법〉(로체스터 대학교 URMP 녹음 자료, CC0)이에요. 네 관악기의 찬송 멜로디는 크뤼거의 곡이에요(ChoraleBricks 녹음 자료, 연주 크리스티나 멩거젠·하이케 발케·니콜 크로이스·슈테판 발케, 자료를 만든 사람 Balke·Berndt·Müller, CC BY 4.0). 나머지는 아래 \'진짜 연주\'와 같은 녹음의 다른 대목이고, 클라리넷과 호른은 닐센 〈목관 5중주〉 3악장(카리온 목관 5중주단, CC BY-SA 2.0)에서도 골랐어요. 소리는 짧게 자르고 크기를 고르고 울림을 조금 더했어요. 파일마다의 출처는 assets/a/CREDITS.txt에 있어요'],
  ['연주 영상', '유튜브 WDR·ARD Klassik, 클리블랜드 오케스트라, 미네소타 오케스트라, 블랙 스왐프 퍼커션'],
  ['글꼴과 도구', 'Asta Sans(OFL), three.js(MIT)'],
];
