import summerSound from "./assets/sounds/summer.mp3";
import rainSound from "./assets/sounds/rain.mp3";
import winterSound from "./assets/sounds/winter.mp3";
import Sound from "./types/soundItem";

const sounds: { [key: string]: Sound } = {
  summer: {
    url: summerSound,
    audio: new Audio(summerSound),
  },
  rain: {
    url: rainSound,
    audio: new Audio(rainSound),
  },
  winter: {
    url: winterSound,
    audio: new Audio(winterSound),
  },
};

export default sounds;
