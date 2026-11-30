// Khai báo hằng số lưu mã sinh viên của bạn (thay bằng MSSV thật)
const MA_SINH_VIEN = "241A010396";

// Lấy các phần tử HTML thông qua id để thao tác bằng JavaScript
const timeInput = document.getElementById("timeInput");
const startBtn = document.getElementById("startBtn");
const bgBtn = document.getElementById("bgBtn");
const playerBtn = document.getElementById("playerBtn");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const playerInfoEl = document.getElementById("playerInfo");
const arena = document.getElementById("arena");
const target = document.getElementById("target");
const messageEl = document.getElementById("message");

// Khai báo các biến lưu trạng thái trò chơi
let score = 0;
let timeLeft = 30;
let isPlaying = false;
let timerInterval = null;
let moveInterval = null;

// Hàm sinh vị trí ngẫu nhiên cho mục tiêu trong vùng #arena (600x400)
function moveTarget() {
    if (!isPlaying) return;
    const maxLeft = arena.clientWidth - target.offsetWidth;
    const maxTop = arena.clientHeight - target.offsetHeight;
    const randomLeft = Math.floor(Math.random() * maxLeft);
    const randomTop = Math.floor(Math.random() * maxTop);

    target.style.left = randomLeft + "px";
    target.style.top = randomTop + "px";
    target.style.display = "block";
}

// Hàm bắt đầu trò chơi với thời gian tùy chọn
function startGame() {
    const customTime = parseInt(timeInput.value);
    if (isNaN(customTime) || customTime <= 0) {
        alert("Vui lòng nhập thời gian lớn hơn 0 giây!");
        return;
    }

    clearInterval(timerInterval);
    clearInterval(moveInterval);

    score = 0;
    timeLeft = customTime;
    isPlaying = true;

    scoreEl.textContent = score;
    timerEl.textContent = timeLeft;
    messageEl.textContent = "";

    startBtn.disabled = true;
    timeInput.disabled = true;

    moveTarget();

    // Mỗi 1000ms (1 giây) tự động đổi vị trí mục tiêu
    moveInterval = setInterval(moveTarget, 1000);

    // Mỗi 1000ms giảm thời gian đếm ngược đi 1 giây
    timerInterval = setInterval(function () {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// Hàm kết thúc trò chơi khi đồng hồ về 0 và khóa toàn bộ thao tác
function endGame() {
    isPlaying = false;
    clearInterval(timerInterval);
    clearInterval(moveInterval);

    target.style.display = "none";
    bgBtn.disabled = true;
    playerBtn.disabled = true;
    startBtn.disabled = true;
    timeInput.disabled = true;

    messageEl.textContent = "Hết giờ! Tổng số điểm đạt được: " + score;
}

// Sự kiện click trúng mục tiêu: tăng 1 điểm và đổi vị trí ngay lập tức
target.addEventListener("click", function () {
    if (!isPlaying) return;
    score++;
    scoreEl.textContent = score;
    moveTarget();

    clearInterval(moveInterval);
    moveInterval = setInterval(moveTarget, 1000);
});

// Sự kiện nút Đổi màu nền trò chơi ngẫu nhiên
bgBtn.addEventListener("click", function () {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    arena.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

// Sự kiện nút Người chơi: hiển thị mã sinh viên
playerBtn.addEventListener("click", function () {
    playerInfoEl.textContent = "MSSV: " + MA_SINH_VIEN;
});

// Gắn sự kiện click cho nút Bắt đầu chơi
startBtn.addEventListener("click", startGame);
