const data = {
  "SEEE（エスイー）": [
    { size: "36t", area: 51.2 },
    { size: "60t", area: 89.3 },
    { size: "110t", area: 156.9 }
  ],
  "KTB": [
    { size: "50t", area: 89.5 },
    { size: "60t（200mm）", area: 90.32 },
    { size: "60t（400mm）", area: 90.32 },
    { size: "100t（150mm）", area: 188.0 },
    { size: "100t（250mm）", area: 188.0 },
    { size: "100t（400mm）", area: 164.9 },
    { size: "170t（200mm）", area: 264.7 },
    { size: "170t（400mm）", area: 294.7 },
    { size: "250t（200mm）", area: 439.8 }
  ],
  "スペースエンジニアリング": [
    { size: "326kN", area: 46.6 },
    { size: "700kN", area: 109.95 },
    { size: "1000kN", area: 155.5 },
    { size: "1300kN", area: 188.5 },
    { size: "590kN", area: 84.7 }
  ],
  "その他": []
};

// 要素
const maker = document.getElementById("maker");
const size = document.getElementById("size");
const areaInput = document.getElementById("area");
const pressureInput = document.getElementById("pressure");
const coefInput = document.getElementById("coef");
const mode = document.getElementById("mode");
const coefMode = document.getElementById("coefMode");
const specMode = document.getElementById("specMode");
const capacity = document.getElementById("capacity");
const rated = document.getElementById("rated");

const mainResult = document.getElementById("mainResult");
const coefResult = document.getElementById("coefResult");
const formulaBox = document.getElementById("formulaBox");

// 初期化
Object.keys(data).forEach(m => {
  const op = document.createElement("option");
  op.value = m;
  op.textContent = m;
  maker.appendChild(op);
});

function updateSize() {
  size.innerHTML = "";
  data[maker.value].forEach(item => {
    const op = document.createElement("option");
    op.value = item.area;
    op.textContent = item.size;
    size.appendChild(op);
  });
  updateArea();
}

function updateArea() {
  areaInput.value = size.value;
  calculate();
}

// 計算
function calculate() {
  const P = parseFloat(pressureInput.value);
  const A = parseFloat(areaInput.value);

  let coef;

  if (mode.value === "coef") {
    coef = parseFloat(coefInput.value);
  } else {
    const cap = parseFloat(capacity.value);
    const r = parseFloat(rated.value);

    if (!cap || !r || !A) {
      coefResult.textContent = "校正係数：--- kN/μ";
      return;
    }

    coef = (cap * A * 100) / (r * 1000);
  }

  coefResult.textContent = coef
    ? "校正係数：" + coef.toFixed(5) + " kN/μ"
    : "校正係数：--- kN/μ";

  if (!P || !A) {
    mainResult.textContent = "荷重：---";
    formulaBox.innerHTML = "式：荷重 = P × A ÷ 10<br>代入：---";
    return;
  }

  const load = (P * A) / 10;

  mainResult.textContent = "荷重：" + load.toFixed(1) + " kN";

  formulaBox.innerHTML =
    "式：荷重 = P × A ÷ 10<br>" +
    "代入：" + P + " × " + A + " ÷ 10 = " + load.toFixed(1) + " kN";
}

// イベント
maker.addEventListener("change", updateSize);
size.addEventListener("change", updateArea);
pressureInput.addEventListener("input", calculate);
areaInput.addEventListener("input", calculate);
coefInput.addEventListener("input", calculate);
capacity.addEventListener("change", calculate);
rated.addEventListener("input", calculate);

mode.addEventListener("change", () => {
  coefMode.style.display = mode.value === "coef" ? "block" : "none";
  specMode.style.display = mode.value === "spec" ? "block" : "none";
  calculate();
});

// 起動
updateSize();