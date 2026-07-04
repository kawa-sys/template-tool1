function generate() {
  const input1 = document.getElementById("input1").value;
  const input2 = document.getElementById("input2").value;
  const level = document.getElementById("level").value;

  let levelText = "";

  if (level === "1") {
    levelText = "🤨 少しは余裕あり";
  } else if (level === "2") {
    levelText = "😕 なんとかやっている";
  } else if (level === "3") {
    levelText = "😣 ちょっと困っている";
  } else if (level === "4") {
    levelText = "😵 かなり困っている";
  } else if (level === "5") {
    levelText = "😰 とっても困っている";
  }

  const result = `困っていること
${input1}

頼みたいこと
${input2}

困っているレベル（5段階　軽＜🤨＜😕＜😣＜😵＜😰＜重　）
${levelText}`;

  document.getElementById("output").textContent = result;
}



async function getCanvas() {
  const element = document.getElementById("capture");
  return await html2canvas(element);
}

// PNG
async function downloadPNG() {
  const canvas = await getCanvas();
  const link = document.createElement("a");
  link.download = "output.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// JPEG
async function downloadJPG() {
  const canvas = await getCanvas();
  const link = document.createElement("a");
  link.download = "output.jpg";
  link.href = canvas.toDataURL("image/jpeg", 0.9);
  link.click();
}

// PDF
async function downloadPDF() {
  const canvas = await getCanvas();
  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  const imgWidth = 190;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
  pdf.save("output.pdf");
}