import "./index.scss";
import data from "./data";
import WeatherItem from "./types/wheatherItem";
import renderListItem from "./renderListItem";
import pause from "./assets/icons/pause.svg";

renderListItem();

let soundId: string | null = null;
let stopTime: number = 0;
const audioElement = new Audio();
audioElement.loop = true;

const soundButtons: NodeListOf<HTMLButtonElement> =
  document.querySelectorAll(".wheather-item")!;

soundButtons.forEach((button: HTMLButtonElement) => {
  const img = button.querySelector("img")!;

  button.addEventListener("click", () => {
    const targetId = button.id;
    const targetItem = data.find((item: WeatherItem) => item.id === targetId);

    if (!targetItem) return;

    if (soundId === targetId && !audioElement.paused) {
      stopTime = audioElement.currentTime;
      audioElement.pause();
      if (img) {
        img.src = targetItem?.icon;
      }
      soundId = null;
    } else {
      soundButtons.forEach((btn: HTMLButtonElement) => {
        const btnImg = btn.querySelector("img");
        const btnItem = data.find((item: WeatherItem) => item.id === btn.id);
        if (btnImg && btnItem) {
          btnImg.src = btnItem.icon;
        }
      });

      audioElement.src = targetItem?.sound || "";
      audioElement.currentTime = stopTime;
      audioElement.play();
      document.body.style.backgroundImage = `url(${targetItem?.background})`;
      if (img) {
        img.src = pause;
      }
      soundId = targetId;
    }
  });
});

const volumeControl: HTMLInputElement | null =
  document.querySelector(".volume-control");
volumeControl?.addEventListener("input", (event: Event) => {
  const target = event.target as HTMLInputElement;
  const volume = parseFloat(target.value) / 100;
  if (audioElement) {
    audioElement.volume = volume;
  }
});
