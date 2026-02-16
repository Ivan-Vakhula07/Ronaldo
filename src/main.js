// Основні елементи
const postVideos = document.querySelectorAll(".post-video");
const videoPlayers = document.querySelectorAll(".video-player");
const posts = document.querySelectorAll(".post");
let isPlaying = true;

// 1. Керування відео
videoPlayers.forEach((player, index) => {
    player.addEventListener("click", () => {
        if (isPlaying) {
            postVideos[index].pause();
            isPlaying = false;
        } else {
            postVideos[index].play();
            isPlaying = true;
        }
    });
});

// 2. Логіка Лайків
const likeBtns = document.querySelectorAll(".like-btn");
const likeIcons = document.querySelectorAll(".like-icon");
const likeNums = document.querySelectorAll(".like-number");
let isLiked = false;

likeBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        let currentText = likeNums[index].innerText;
        let num = currentText.includes("k") ? parseFloat(currentText) * 1000 : parseInt(currentText);

        if (!isLiked) {
            num++;
            likeIcons[index].classList.replace("fa-heart-o", "fa-heart");
            likeIcons[index].style.color = "#fe2c55";
            isLiked = true;
        } else {
            num--;
            likeIcons[index].classList.replace("fa-heart", "fa-heart-o");
            likeIcons[index].style.color = "#fff";
            isLiked = false;
        }
        likeNums[index].innerText = num >= 1000 ? (num / 1000).toFixed(1) + "k" : num;
    });
});

// 3. Відкриття/Закриття коментарів
const commentBtns = document.querySelectorAll(".comment-btn");
const commentSections = document.querySelectorAll(".post-comments");
const closeBtns = document.querySelectorAll(".close-comment");

commentBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => commentSections[index].classList.add("open"));
});

closeBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => commentSections[index].classList.remove("open"));
});

// 4. Додавання нового коментаря
const sendBtns = document.querySelectorAll(".send-btn");
const commentInputs = document.querySelectorAll(".post-comment-text");
const commentAreas = document.querySelectorAll(".post-comments-area");

sendBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const text = commentInputs[index].value;
        if (text.trim() !== "") {
            const newComment = document.createElement("div");
            newComment.className = "post-comment";
            newComment.innerHTML = `
                <img src="https://assets.codepen.io/2483051/internal/avatars/users/default.png" class="post-comment-user-img">
                <div class="post-comment-content">
                    <div class="post-comment-user-name">You</div>
                    <div class="post-comment-user-msg">${text}</div>
                </div>
                <div class="post-comment-like-btn">
                    <i class="fa fa-heart-o"></i>
                    <p>0</p>
                </div>
            `;
            commentAreas[index].appendChild(newComment);
            commentInputs[index].value = "";
            commentAreas[index].scrollTop = commentAreas[index].scrollHeight;
        }
    });
});