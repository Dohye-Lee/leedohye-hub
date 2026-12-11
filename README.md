# 이도혜 퍼스널 브랜딩 허브

AI 전문강사 이도혜(한국AI콘텐츠연구소 · 한콘연 대표)의 공개 활동을 한곳에 모은 정적 웹사이트입니다.
`https://hub.leedohye.com` (Vercel 프로젝트: `leedohye-hub`, 기본 도메인 `https://leedohye-hub.vercel.app`)

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 페이지 전체(마크업) |
| `styles.css` | 디자인(딥 다크 네이비 + 글래스모피즘 + 골드 포인트) |
| `app.js` | 방사형 연결망(SVG), 섹션 이동, 탭, AI 비서 모달 |
| `assets/` | 프로필 사진, 유튜브 썸네일, OG 이미지, 서브셋 폰트(SCDream) |

외부 CDN·프레임워크에 의존하지 않는 정적 사이트입니다(HTML/CSS/JS + 로컬 이미지).
빌드 단계 없이 그대로 배포됩니다.

## 콘텐츠 출처 (모두 공개 정보)

- **프로필·저서·프로그램** — [leedohye.com](https://leedohye.com) (프로필 `/28`, 방송·언론 `/25`)
- **저서 27권** — 2023년 7권 · 2024년 17권 · 2026년 3권 (공식 프로필 표기)
  - 『AI로 10배 빠르게 일하는 법』, 『초보도 바로 되는 AI 콘텐츠』 — 예스24
- **유튜브** — [@이도혜ai](https://www.youtube.com/@이도혜ai) (채널 ID `UCWOyWT0vXHyEwOhfwvilwgg`) 최신 영상 4편(썸네일·제목·링크). 채널명은 ‘AI강사 이도혜 | 오늘 배워, 바로 쓰는 AI’
- **네이버 카페** — [cafe.naver.com/gptdohye](https://cafe.naver.com/gptdohye) 최근 글 4편
- **티스토리** — [gptdohye.tistory.com](https://gptdohye.tistory.com) 최근 글 4편
- **방송·언론** — YTN 사이언스 『황금나침반』, BBS 불교방송, 한국잡월드 인터뷰, 유리스마TV

강연 횟수·출강 기관 수처럼 세지 않은 지표는 숫자로 만들지 않았습니다.
집 주소 등 사적인 정보는 넣지 않았고, 문의는 공식 이메일(`dohye.edu@gmail.com`) 중심입니다.

## 수정 방법

- 문구·항목: `index.html`에서 해당 섹션을 직접 고칩니다.
- 방사형 연결망 노드: `app.js`의 `NODES` 배열(각도 `angle`, 반지름 `r`, 값 `value`, 이동 `href`).
- AI 비서 답변: `app.js`의 `KB` 배열(키워드 `k`, 답변 `a`).
- 폰트: `assets/fonts/`의 서브셋 woff2. 문구를 크게 바꾸면 서브셋을 다시 만들 수 있습니다.

```bash
python3 -m fontTools.subset /path/SCDream7.otf --text-file=glyphs.txt \
  --flavor=woff2 --output-file=assets/fonts/SCDream7.woff2 --no-hinting --desubroutinize
```

## 검증

`work/verify-hub.py`(Playwright)로 1280×800 · 390×844에서 다음을 확인했습니다.

- 콘솔 오류 0, 가로 스크롤 0, 이미지 전부 로드
- 방사형 노드·하위 노드 클릭 시 해당 섹션 이동
- 카페/티스토리 탭 전환, 모바일 메뉴, AI 비서 모달(추천 질문·자유 질문·ESC 닫기)

© 2026 Lee Do Hye. 이 페이지는 공개된 활동 정보로 구성했습니다.
