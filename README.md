# 5학년 영어 단원별 웹 앱 · 워크시트 모음

천재교육(함순애) 5학년 영어 1~12단원의 웹 앱, 복습 보드게임, 워크시트를 한 페이지(`index.html`)에 모았습니다.

- 링크·파일을 고칠 때는 `index.html` 아래쪽 `UNITS`, `REVIEWS`, `EXTRAS` 목록만 바꾸면 됩니다.
- 워크시트 파일은 `worksheets/` 폴더에 넣고 `sheets: [{ name, file }]`로 연결합니다.
- 1~4단원은 Gemini 캔버스로 만든 앱이라 링크(패들렛 2022학년)를 넣어야 합니다.

## AI 프롬프트 자료 고치기
- 원본은 `notes/prompts_6.json`이에요. 고친 뒤 `python3 tools/build_prompts.py`를 실행하면 웹페이지가 읽는 `data/prompts.js`가 다시 만들어져요.

## 몰입형 리더 글

- `reader` 목록에는 **주요단어·주요표현** 워드 파일만 넣어요.
- 교과서 Let's Read 본문을 옮긴 파일은 출판사 저작권 때문에 저장소에 올리지 않아요.
