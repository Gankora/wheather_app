import WeatherItem from "./types/wheatherItem";
import data from "./data";
import icon from "./assets/icons/sun.svg";

function render(item: WeatherItem) {
  const buttonContainer = document.createElement("div");
  buttonContainer.className = "button-container";

  const buttonItem = document.createElement("button");
  buttonItem.className = "wheather-item";
  buttonItem.id = item.id.toString();
  buttonItem.style.backgroundImage = `url(${item.background})`;

  const buttonIcon = document.createElement("img");
  buttonIcon.src = item.icon;

  buttonContainer.append(buttonItem);
  buttonItem.append(buttonIcon);

  return buttonContainer;
}

function renderListItem() {
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/x-icon";
  link.href = icon;
  document.head.append(link);
  const body = document.body;
  const listItem = document.createElement("li");
  listItem.className = "wheather-list";
  body.append(listItem);

  data.forEach((item: WeatherItem) => {
    const renderedItem = render(item);
    listItem.append(renderedItem);
  });

  body.style.backgroundImage = `url(${data[0].background})`;
  const input = document.createElement("input");
  input.type = "range";
  input.className = "volume-control";
  input.min = "0";
  input.max = "100";
  input.value = "50";
  input.step = "1";

  body.append(input);
}

export default renderListItem;
