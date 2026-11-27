# Prompt Lab

프롬프트 기법을 살펴보고, 역할·작업·출력 형식을 조합해 직접 작성하는 React 프로젝트입니다. 작성한 프롬프트는 보관함에서 다시 확인할 수 있습니다.

## IntelliJ IDEA에서 실행

수업용 저장소의 최상위 `PromptLab` 폴더를 IntelliJ IDEA에서 열고 터미널에서 실행합니다. 저장소 루트에서 터미널을 열었다면 먼저 `cd PromptLab`으로 이동합니다. Node.js 26.13.1 환경에서 확인했습니다.

```powershell
npm ci
npm start
```

콘솔에 표시된 `Local` 주소를 브라우저에서 엽니다. 기법 검색, 직접 작성, 보관함, 토큰 계산기는 API 키 없이 사용할 수 있습니다. 보관함은 React state로 관리하며 새로고침하면 초기화됩니다.

빌더의 **작성 도움말**을 펼치면 역할·작업·출력 형식을 작성하는 방법을 확인할 수 있습니다. 보관함에서 **사본 편집**을 누르면 저장한 항목을 빌더에 불러오고, 수정해서 저장하면 새 항목이 추가됩니다.

## Gemini 기능 설정

Gemini로 프롬프트 작성하기, 터미널에서 프롬프트 검토하기, 모델 듀얼을 사용하려면 다음 순서로 설정합니다.

1. [Google AI Studio](https://aistudio.google.com/apikey)에서 본인 API 키를 발급합니다. 무료 범위에서 사용할 경우 AI Studio에서 프로젝트의 사용 티어를 확인하세요.
2. `PromptLab` 폴더의 PowerShell 터미널에서 설정 예시를 복사하고 메모장으로 엽니다. 이미 `.env.server.local`이 있다면 그 파일을 엽니다.

   ```powershell
   if (-not (Test-Path -LiteralPath .env.server.local)) {
       Copy-Item -LiteralPath .env.server.example -Destination .env.server.local
   }
   notepad .env.server.local
   ```

3. 메모장에서 `GEMINI_API_KEY=` 뒤에 발급받은 키를 붙여 넣고 저장합니다.
4. 실행 중인 개발 서버가 있다면 종료한 뒤 `npm start`로 다시 실행합니다.

공유하는 `.env.server.example`의 값은 비워 둡니다. 실제 키가 들어가는 `.env.server.local`은 `.gitignore`에 등록돼 있습니다.

## 빌드

```powershell
npm run build
```

Gemini 기능을 시연할 때는 요청 경로를 함께 제공하는 `npm start` 환경을 사용합니다.
