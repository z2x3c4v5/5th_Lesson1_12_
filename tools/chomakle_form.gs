/**
 * 초마클 도입 문의 구글 설문지 만들기
 *
 * 사용법
 * 1. script.google.com → 새 프로젝트 → 이 코드를 통째로 붙여넣기 → 저장
 * 2. 위쪽 함수 선택에서 createChomakleForm 고르고 ▶ 실행 (처음 한 번 권한 허용)
 * 3. 아래 "실행 로그"에 나오는 '응답 주소'를 복사해서 알려 주면 웹페이지 [도입 문의] 버튼에 연결
 * 4. (선택) 문의가 들어올 때마다 메일 받기: setupNotify 를 한 번 실행
 */

const FORM_TITLE = '초마클 도입 문의';

function createChomakleForm() {
  const form = FormApp.create(FORM_TITLE);

  form
    .setDescription(
      '초마클(초등영어마스터클래스) - 수업시간에 바로 활용할 수 있는 AI기반 영어말하기 튜터 시스템!\n' +
      '학생 말소리를 AI가 듣고 판정해 주는 영어 말하기 연습 도구입니다. 5·6학년 영어 수업에서 단원마다 쓸 수 있어요.\n' +
      '도입이나 사용을 원하시면 아래 내용을 남겨 주세요. 확인 후 연락드리겠습니다.'
    )
    .setConfirmationMessage('문의가 접수되었습니다. 남겨 주신 연락처로 곧 연락드릴게요. 감사합니다!')
    .setProgressBar(false)
    .setShowLinkToRespondAgain(false);

  // 학교 계정(Workspace)이면 다른 학교 선생님도 로그인 없이 낼 수 있게 열어 둡니다.
  try { form.setRequireLogin(false); } catch (e) { /* 개인 계정은 이 설정이 없어도 누구나 응답 가능 */ }

  form.addTextItem()
    .setTitle('학교명')
    .setHelpText('예: ○○초등학교')
    .setRequired(true);

  form.addTextItem()
    .setTitle('담당 선생님 성함')
    .setRequired(true);

  form.addTextItem()
    .setTitle('연락처 (이메일 또는 전화번호)')
    .setHelpText('답변 받으실 연락처를 적어 주세요.')
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('사용할 학년')
    .setHelpText('초마클은 5·6학년용입니다. 해당 학년을 모두 골라 주세요.')
    .setChoiceValues(['5학년', '6학년'])
    .setRequired(true);

  const numHelp = '대략적인 숫자만 적어 주세요. 사용하지 않으면 0';
  const numCheck = FormApp.createTextValidation()
    .requireNumberGreaterThanOrEqualTo(0)
    .setHelpText('숫자만 적어 주세요. (예: 100)')
    .build();

  form.addTextItem()
    .setTitle('5학년 학생 수 (대략)')
    .setHelpText(numHelp)
    .setValidation(numCheck);

  form.addTextItem()
    .setTitle('6학년 학생 수 (대략)')
    .setHelpText(numHelp)
    .setValidation(numCheck);

  form.addParagraphTextItem()
    .setTitle('문의 내용')
    .setHelpText('도입 시기, 궁금한 점, 원하는 기능 등을 자유롭게 적어 주세요.');

  // 응답을 모아 볼 스프레드시트 연결
  const ss = SpreadsheetApp.create(FORM_TITLE + ' (응답)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  PropertiesService.getScriptProperties().setProperty('FORM_ID', form.getId());

  Logger.log('응답 주소(웹페이지에 넣을 주소): ' + form.getPublishedUrl());
  Logger.log('설문지 수정 주소: ' + form.getEditUrl());
  Logger.log('응답 시트 주소: ' + ss.getUrl());
}

/** 문의가 들어올 때마다 내 메일로 알림 받기 (한 번만 실행) */
function setupNotify() {
  const id = PropertiesService.getScriptProperties().getProperty('FORM_ID');
  if (!id) throw new Error('먼저 createChomakleForm 을 실행하세요.');
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'onInquiry')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('onInquiry').forForm(FormApp.openById(id)).onFormSubmit().create();
  Logger.log('알림 설정 완료: 문의가 오면 ' + Session.getEffectiveUser().getEmail() + ' 로 메일이 갑니다.');
}

function onInquiry(e) {
  const lines = e.response.getItemResponses()
    .map(r => '■ ' + r.getItem().getTitle() + '\n' + r.getResponse());
  const school = e.response.getItemResponses()[0].getResponse();
  MailApp.sendEmail(
    Session.getEffectiveUser().getEmail(),
    '[초마클 도입 문의] ' + school,
    lines.join('\n\n')
  );
}
