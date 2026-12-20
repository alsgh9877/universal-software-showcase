# Universal Software — 통합 공개 소개 사이트

GitHub Pages 정적 배포용 프로젝트 소개 사이트입니다. 외부 CDN이나 서버 없이 `index.html`만으로 15개 범용 소프트웨어(공개 13 · 비공개 1 · 공개 보류 1)의 기능, 합성 예제, 설치 방법, 향후 GitHub Release 연결 규격, SHA-256 체크섬, 라이선스 및 미검증 항목과 오픈소스 기여 이력(`오픈소스 기여 / Open Source Contributions`)을 통일된 UI로 제공합니다.

`data.json`은 `index.html`의 `window.UNIVERSAL_PROGRAMS`·기여 이력과 같은 내용의 데이터 사본입니다.

비공개(`status: "private"`) 저장소는 카드에 `Private` 표기만 하고 공개 저장소·Release 링크를 만들지 않습니다.

## 로컬 미리보기
```bash
python3 -m http.server 8090 --bind 127.0.0.1
```
접속: `http://127.0.0.1:8090/`

## 방문 통계
쿠키를 쓰지 않는 [Simple Analytics](https://www.simpleanalytics.com/) 스크립트(`https://scripts.simpleanalyticscdn.com/latest.js`) 하나만 `index.html`의 `</body>` 직전에 붙어 있습니다. 그 외 외부 CDN·서버 호출은 없습니다.
