const screens = [
  ["01-calendar", "ねむもことつける睡眠日誌", "睡眠・体調・服薬を1日ずつ", "日ごとの起床後の状態が、ねむもこの表情と色で並ぶカレンダー画面"],
  ["02-quick-entry", "タップでかんたん記録", "「いつものセット」で毎晩ラクに", "「前回と同じ」と「いつものセット」がある寝る前の記録画面"],
  ["03-graph", "グラフで眠りを振り返る", "週・月の睡眠時間をひと目で", "起床日ごとの睡眠時間を棒グラフで見る画面"],
  ["04-medication", "寝る前の睡眠薬もいっしょに記録", "飲んだ時刻と薬を、そのまま残せます", "寝る前の睡眠薬と服用時間を記録する画面"],
  ["05-after-save", "記録すると、ねむもこがひと言", "睡眠時間に点数はつけません", "記録を保存したあと、ねむもこのひと言と睡眠時間が出る画面"],
  ["06-night-mode", "眠るときは暗い画面で", "睡眠中は広告も出ません", "暗い配色で寝顔のねむもこが表示される睡眠中の画面"],
  ["07-analysis", "自分の傾向を見つけよう", "記録どうしの違いを表示（参考）", "ストレスと疲労の推移と、生活要因との比較を見るねむもこ分析の画面"]
];

const grid = document.querySelector("#screen-grid");
const buttons = [...document.querySelectorAll("[data-device]")];
let device = "iphone";

function renderScreens() {
  grid.replaceChildren(...screens.map(([name, title, subtitle, alt], index) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `./assets/artboards/${name}-${device}.jpg`;
    img.alt = alt;
    img.loading = index === 0 ? "eager" : "lazy";
    img.width = device === "iphone" ? 828 : 1125;
    img.height = device === "iphone" ? 1799 : 1500;
    const caption = document.createElement("figcaption");
    const number = document.createElement("b");
    number.textContent = String(index + 1).padStart(2, "0");
    const label = document.createElement("span");
    label.textContent = title;
    const small = document.createElement("small");
    small.textContent = subtitle;
    label.append(small);
    caption.append(number, label);
    figure.append(img, caption);
    return figure;
  }));
  grid.dataset.device = device;
}

buttons.forEach(button => button.addEventListener("click", () => {
  device = button.dataset.device;
  buttons.forEach(item => {
    const active = item === button;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderScreens();
}));
renderScreens();
