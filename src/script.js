const $h1 = document.querySelector("[data-splittext]");
const letters = $h1.textContent.split("");
$h1.innerHTML = letters
  .map(
    (char, i) =>
      `<span style="--i: ${i / (letters.length + 1)};">${char}</span>`
  )
  .join("");
// letters.length + 1 because I want an extra space after the last letter.


//  ↓ -- settings panel -- ↓ //
import { slideVars } from "https://esm.sh/@codepen/slidevars";

slideVars.init({
  "--radius": {
    type: "slider",
    min: 1,
    max: 80,
    default: 25,
    unit: "vmin"
  },
  "--spinDuration": {
    type: "slider",
    min: 1,
    max: 100,
    default: 25,
    unit: "s"
  },
  "--speedYMod": {
    type: "slider",
    min: -10,
    max: 10,
    default: -3,
    unit: ""
  },
  "--speedXMod": {
    type: "slider",
    min: -10,
    max: 10,
    default: 1,
    unit: ""
  },
  "--speedZMod": {
    type: "slider",
    min: -10,
    max: 10,
    default: 0,
    unit: ""
  },
  "--perspective": {
    type: "slider",
    min: 100,
    max: 2000,
    default: 1000,
    unit: "px"
  },
  "--blur": {
    type: "slider",
    min: 0,
    max: 100,
    default: 8,
    unit: "px"
  },
  "--c-black": {
    type: "color",
    default: "#202116"
  },
  "--c-white": {
    type: "color",
    default: "#fff"
  }
});
