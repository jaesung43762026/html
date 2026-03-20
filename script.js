// 1. 페이지 로드 시 알림
function 페이지로드알림() {
    const log = document.getElementById('status');
    log.innerText = "🚀 시스템 준비 완료! 박스를 조작해 보세요.";
}

// 2. 박스 클릭 시 실행 (강조 효과 추가)
function 클릭발생() {
    const log = document.getElementById('status');
    
    // 메시지 내용 변경
    log.innerText = " 박스 클릭!!";
    
    // 시각적 강조 스타일 추가
    log.style.color = "#e74c3c";     // 강렬한 빨간색
    log.style.fontSize = "1.5rem";   // 글자 크기 확대
    log.style.transition = "0.2s";   // 부드러운 변화
    
    // 0.5초 뒤에 다시 원래 스타일로 슬쩍 복구 (강조 후 피드백)
    setTimeout(() => {
        log.style.color = "#e67e22";
        log.style.fontSize = "1.1rem";
    }, 500);
}

// 3. 마우스 진입 (상태 로그 업데이트)
function 마우스진입(element) {
    element.style.backgroundColor = "#2ecc71";
    document.getElementById('status').innerText = " 마우스가 영역에 들어왔습니다.";
}

// 4. 마우스 이탈
function 마우스이탈(element) {
    element.style.backgroundColor = "#3498db";
    document.getElementById('status').innerText = " 대기 중...";
}

// 5. 배경색 변경 (Select 박스)
function 배경색변경(colorValue) {
    document.body.style.backgroundColor = colorValue;
    const log = document.getElementById('status');
    log.innerText = `🎨 배경색이 [${colorValue}]로 변경되었습니다.`;
    log.style.color = "#2980b9"; // 색상 변경 강조
}

// 6. 이름 입력 (Input 박스)
function 이름변경(name) {
    const log = document.getElementById('status');
    if(name.trim() !== "") {
        log.innerHTML = `👤 사용자 등록: <span style="text-decoration: underline;">${name}</span>님 환영합니다!`;
    }
}

// 나머지 함수들 (동작 유지를 위해 필요)
function 마우스누름(element) { element.style.transform = "scale(0.9)"; }
function 마우스뗌(element) { element.style.transform = "scale(1)"; }