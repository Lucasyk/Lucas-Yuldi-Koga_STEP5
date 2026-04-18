const textBox = document.getElementById("text-box");
const displayBtn = document.getElementById("display-btn");
const displayArea = document.getElementById("display-area");
const colorBtn = document.getElementById("color-btn");
const colors = ["lightblue", "lightgreen", "lightcoral"];
const highlightBtn = document.getElementById("highlight-btn");
const table = document.getElementById("data-table");
let currentIndex = 0;
let textCount = 0;

displayBtn.addEventListener("click", () => {
	//Get the text value from input
	const text = textBox.value;
	//Check if the text is empty.
	if (text === "") {
		alert("入力値が空です。");
		return;
	}
	//Creating Elements
	const div = document.createElement("div");
	const tr = document.createElement("tr");
	const button = document.createElement("button");
	//Assigning the text to each elements(innerHTML is dangerous tho...)
	div.className = "text";
	div.innerHTML = text;
	tr.innerHTML = text;
	button.innerHTML = "削除";
	//Appending child to each elements
	displayArea.appendChild(div);
	tr.appendChild(button);
  table.appendChild(tr);
  //Count the children and remove if it is over 3 counts.
  const count = table.childElementCount;
  if (count >= 3) {
    table.firstChild.remove();
  }
	//Adding delete button function
	button.onclick = function () {
    button.parentElement.remove();
		textCount--;
		if (textCount < 3) highlightBtn.style.visibility = "visible";
	};
	//Reset text contents
	textBox.value = "";
	text.value = "";
	//Incrementing textCount
	textCount++;
	if (textCount >= 3) {
		highlightBtn.style.visibility = "hidden";
	}
});

colorBtn.addEventListener("click", () => {
	document.body.classList.remove(...document.body.classList);
	document.body.classList.add(colors[currentIndex]);
	getNextColor();
});

function getNextColor() {
	currentIndex = (currentIndex + 1) % colors.length;
}

highlightBtn.addEventListener("click", () => {
	displayArea.classList.toggle("highlight");
});

for (let i = 1; i <= 5; i++)console.log(i);