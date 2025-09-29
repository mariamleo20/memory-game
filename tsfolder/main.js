const prepare = {};
prepare.cards = [];
prepare.progress = 0;
prepare.fullTrack = new Audio("./assets/audio/track.mp3");
prepare.flipAudio = new Audio("./assets/audio/flip.mp3");
prepare.goodAudio = new Audio("./assets/audio/good.mp3");
prepare.failAudio = new Audio("./assets/audio/fail.mp3");
prepare.gameOverAudio = new Audio("./assets/audio/gameOver.mp3");
prepare.fullTrack.loop = true;
prepare.fullTrack.volume = 0.1;
const numberOfCards = 18;
const tempNumbers = [];
let cardsHtmlContent = "";
const randomNumber = (min, max) => {
    let result;
    let exists = true;
    min = Math.ceil(min);
    max = Math.floor(max);
    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!tempNumbers.find((x) => x === result.toString())) {
            exists = false;
            tempNumbers.push(result.toString());
        }
    }
    return result;
};
const toggleFlip = (index) => {
    prepare.fullTrack.play();
    const card = prepare.cards[index];
    if (card.clickable && !card.flip) {
        flip(card, index);
        selectCard(card, index);
    }
};
window.toggleFlip = toggleFlip;
const flip = (card, index) => {
    prepare.flipAudio.play();
    if (card) {
        card.flip = card.flip === "" ? "flip" : "";
        const element = document.getElementById(`card-flip-${index}`);
        if (element) {
            element.classList.toggle("flip");
        }
    }
};
const selectCard = (card, index) => {
    if (!prepare.selectedCard_1) {
        prepare.selectedCard_1 = card;
        prepare.selectedIndex_1 = index;
    }
    else if (!prepare.selectedCard_2) {
        prepare.selectedCard_2 = card;
        prepare.selectedIndex_2 = index;
    }
    if (prepare.selectedCard_1 && prepare.selectedCard_2) {
        if (prepare.selectedCard_1.src === prepare.selectedCard_2.src) {
            prepare.selectedCard_1.clickable = false;
            prepare.selectedCard_2.clickable = false;
            prepare.selectedCard_1 = null;
            prepare.selectedCard_2 = null;
            prepare.goodAudio.play();
            stopAudio(prepare.failAudio);
            stopAudio(prepare.goodAudio);
            prepare.goodAudio.play();
            changeProgress();
            checkWin();
        }
        else {
            setTimeout(() => {
                stopAudio(prepare.failAudio);
                stopAudio(prepare.goodAudio);
                flip(prepare.selectedCard_1, prepare.selectedIndex_1);
                flip(prepare.selectedCard_2, prepare.selectedIndex_2);
                prepare.selectedCard_1 = null;
                prepare.selectedCard_2 = null;
                prepare.failAudio.play();
            }, 500);
        }
    }
};
const changeProgress = () => {
    const matched = prepare.cards.filter((x) => !x.clickable).length;
    const percent = (matched / numberOfCards) * 100;
    const progressBar = document.getElementById("progress");
    if (progressBar) {
        progressBar.style.width = `${percent}%`;
        progressBar.innerText = `${Math.round(percent)}%`;
    }
};
const checkWin = () => {
    if (prepare.cards.filter((x) => !x.clickable).length === numberOfCards) {
        stopAudio(prepare.fullTrack);
        stopAudio(prepare.flipAudio);
        stopAudio(prepare.goodAudio);
        stopAudio(prepare.failAudio);
        prepare.gameOverAudio.play();
    }
};
const stopAudio = (audio) => {
    if (audio && audio.played) {
        audio.pause();
        audio.currentTime = 0;
    }
};
for (let i = 0; i < numberOfCards / 2; i++) {
    prepare.cards.push({
        id: randomNumber(0, numberOfCards),
        src: `./assets/images/${i}.jpeg`,
        clickable: true,
        flip: "",
        index: i,
    });
    prepare.cards.push({
        id: randomNumber(0, numberOfCards),
        src: `./assets/images/${i}.jpeg`,
        clickable: true,
        flip: "",
        index: i,
    });
}
prepare.cards.sort((a, b) => (a.id > b.id ? 1 : -1));
prepare.cards.forEach((item, index) => {
    cardsHtmlContent += `
    <span class="col-sm-3 col-lg-2">
      <div onclick="toggleFlip(${index})" class="card-flip">
        <div id="card-flip-${index}">
          <div class="front">
            <div class="card">
              <img class="card-image" src="./assets/images/back.jpeg" alt="" />
              <span class="card-content "> ${index + 1}</span>
            </div>
          </div>
          <div class="back">
            <div class="card">
              <img
                src="./assets/images/${item.index}.jpeg"
                alt="card"
                style="height: 120px; width: 100%; display: block"
              />
            </div>
          </div>
        </div>
      </div>
    </span>
  `;
});
document.getElementById("cards").innerHTML = cardsHtmlContent;
export {};
