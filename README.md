# GIFT PICK · 선물 궁합 편집숍

> 선물에도 궁합이 있다니까요?

띠, 사주 오행, MBTI로 받는 사람의 ‘선물 운’을 점쳐서 어울리는 선물을 골라주는 선물 큐레이션 쇼핑몰입니다.
연성대학교 수업 과제로 만든 프로젝트예요. (2023100129 신동현)

사이트: https://dong041002-ctrl.github.io/donghyeon/

## 주요 기능

- **선물 궁합 머신**: 관계, 태어난 해(띠·오행), MBTI, 예산을 넣으면 궁합 리포트와 추천 선물 3개를 보여줘요.
- **오늘의 띠별 선물 운세**: 날짜마다 바뀌는 12띠 운세와 행운의 선물.
- **주간 한정 드롭**: 수량 한정 상품과 일요일 자정까지 남은 시간.
- **MBTI 선물 사전**: 16유형별 추천 선물.
- **선물 113종 + 럭키박스**: 종류, 상황, 받는 분, 예산으로 거르고 정렬해요. 상품마다 상세 페이지가 따로 있어요.
- **픽이 잡기 게임**: 30초 선물상자 잡기 게임. 순한맛·보통맛·매운맛, 특수 상자, 콤보, 피버 타임, 점수별 수업용 가상 쿠폰, 맛별 순위표.
- **카카오 · 네이버 로그인**: 닉네임과 프로필 사진만 받아 이 브라우저에만 저장해요. 키를 넣기 전에는 체험 로그인으로 시연할 수 있어요.
- **결제**: 토스페이먼츠 결제창(테스트 모드), 계좌이체 주문서, 스마트스토어 연결.
- **주문**: 장바구니, 옵션·각인, 포장·메시지 카드, 주소 몰라도 보내기.
- **영상 · QR**: 15초 소개 영상, 숏폼 3개, 사이트 QR과 게임 QR.
- **반응형**: 휴대폰, 태블릿, 컴퓨터에서 모두 볼 수 있고, 메뉴는 항상 위에 보여요.

## 페이지 구성

| 메뉴 | 파일 |
|---|---|
| 홈 | `index.html` |
| 선물 궁합 | `match.html` |
| 오늘의 운세 | `fortune.html` |
| MBTI 사전 | `mbti.html` |
| 한정 드롭 | `drop.html` |
| 전체 선물 | `shop.html` |
| 픽이 게임 | `game/index.html` |
| 브랜드 소개 | `about.html` |
| 고객센터 | `help.html` |
| 로그인 | `login.html` (카카오 · 네이버) |
| 결제 | `checkout.html` → `success.html` / `fail.html` |
| 상품 상세 | `products/상품아이디.html` (114개) |
| 없는 주소 | `404.html` |

## 폴더 구조

```
donghyeon/
├─ index.html 외 12개       메뉴별 페이지
├─ products/               상품 상세 페이지 114개
├─ game/index.html         픽이 잡기 게임 (파일 하나로 동작)
├─ manifest.webmanifest    홈 화면 앱 설정 (이름, 아이콘, 색)
├─ .nojekyll               GitHub Pages가 파일을 그대로 올리게 하는 빈 파일
├─ README.md               이 설명서
└─ assets/
   ├─ css/style.css        디자인
   ├─ js/app.js            상품 데이터와 모든 기능
   ├─ js/login.js          카카오 · 네이버 로그인
   ├─ video/               소개 영상, 숏폼 3개
   ├─ icons/               사이트·홈 화면 아이콘
   ├─ qr.svg, qr.png       사이트 QR
   └─ qr-game.svg          게임 QR
```

## 설정 바꾸기

- **계좌, 이메일, 유튜브 주소**: `assets/js/app.js` 맨 위 `CONFIG`
- **카카오 · 네이버 로그인 키**: `login.html`의 `window.GP_LOGIN = { kakaoRestKey: "", naverClientId: "" };`
  - 카카오 디벨로퍼스: REST API 키, Web 사이트 도메인 `https://dong041002-ctrl.github.io`, Redirect URI `https://dong041002-ctrl.github.io/donghyeon/login.html`, 동의항목 닉네임·프로필 사진, Client Secret 사용 안 함
  - 네이버 개발자센터: 네이버 로그인 API, PC 웹, 서비스 URL `https://dong041002-ctrl.github.io`, Callback URL은 위와 같은 login.html 주소
- **게임 공동 순위표**: `game/index.html`의 `FIREBASE_DB_URL`에 Firebase Realtime Database 주소를 넣어요. 비워 두면 그 휴대폰 기록만 보여요.

## 알아둘 점

- 서버가 없는 정적 사이트예요. 결제는 테스트 모드라 실제로 돈이 나가지 않아요.
- 띠·오행·MBTI 궁합과 게임 쿠폰은 재미로 보는 콘텐츠이고, 쿠폰은 실제로 사용할 수 없어요.
- GitHub Pages는 실제 상거래 사이트 운영 용도로는 쓸 수 없어요. 과제 시연용이에요.
- 저장소가 Public이면 파일 안의 계좌번호, 이름, 이메일, 로그인 키를 누구나 볼 수 있어요.

© 2026 기프트픽 (GIFT PICK) · 대표 신동현 · 경기도 안양시 만안구 양화로37번길 34 (연성대학교)
