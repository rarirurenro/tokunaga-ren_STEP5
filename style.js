// HTMLの要素を取得
const textInput = document.getElementById("textInput");
const displayButton = document.getElementById("displayButton");
const addButton = document.getElementById("addButton");
const backgroundButton = document.getElementById("backgroundButton");
const textOutput = document.getElementById("textOutput");
const tableBody = document.getElementById("tableBody");
const rowCount = document.getElementById("rowCount");

// 背景色の設定
const backgroundColors = ["lightblue", "lightgreen", "lightcoral"];
let backgroundIndex = 0;

// ハイライトの状態
let isHighlighted = false;

// 設問1・3：入力したテキストの表示とハイライト切り替え
displayButton.addEventListener("click", function () {
    const inputValue = textInput.value;

    if (inputValue.trim() === "") {
        alert("入力値が空です。");
        return;
    }

    textOutput.textContent = inputValue;

    isHighlighted = !isHighlighted;
    textOutput.classList.toggle("highlight", isHighlighted);
});

// 設問2：背景色の変更
backgroundButton.addEventListener("click", function () {
    document.body.style.backgroundColor =
        backgroundColors[backgroundIndex];

    backgroundIndex++;

    if (backgroundIndex >= backgroundColors.length) {
        backgroundIndex = 0;
    }
});

// 設問4・5・6：テーブルへの追加と削除
function updateRowCount() {
    const currentRows = tableBody.children.length;

    rowCount.textContent = currentRows;

    if (currentRows >= 3) {
        displayButton.style.display = "none";
    } else {
        displayButton.style.display = "inline-block";
    }
}

// テーブルに行を追加
addButton.addEventListener("click", function () {
    const inputValue = textInput.value;

    const newRow = document.createElement("tr");

    const textCell = document.createElement("td");
    textCell.textContent = inputValue;

    const buttonCell = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", function () {
        newRow.remove();
        updateRowCount();
    });

    buttonCell.appendChild(deleteButton);

    newRow.appendChild(textCell);
    newRow.appendChild(buttonCell);

    tableBody.appendChild(newRow);

    // 最大3件に制限
    if (tableBody.children.length > 3) {
        tableBody.removeChild(tableBody.firstElementChild);
    }

    updateRowCount();
});

// 設問7：1から5までループしてコンソールに表示
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 初期状態の行数を更新
updateRowCount();