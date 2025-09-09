function generatePattern() {
  const patternType = document.getElementById("patternSelect").value;
  const rows = parseInt(document.getElementById("rowsInput").value);
  let output = "";

  if (isNaN(rows) || rows <= 0) {
    alert("Please enter a valid number of rows.");
    return;
  }

  switch(patternType) {
    case "rightTriangle":
      output = rightTriangle(rows);
      break;
    case "invertedRightTriangle":
      output = invertedRightTriangle(rows);
      break;
    case "pyramid":
      output = pyramid(rows);
      break;
    case "diamond":
      output = diamond(rows);
      break;
    case "pascal":
      output = pascal(rows);
      break;
    case "floyd":
      output = floyd(rows);
      break;
    case "equilateral":
      output = equilateral(rows);
      break;
  }

  document.getElementById("output").textContent = output;
}

// 1. Right Angled Triangle
function rightTriangle(n) {
  let res = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      res += j + " ";
    }
    res += "\n";
  }
  return res;
}

// 2. Inverted Right Angled Triangle
function invertedRightTriangle(n) {
  let res = "";
  for (let i = n; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
      res += j + " ";
    }
    res += "\n";
  }
  return res;
}

// 3. Pyramid
function pyramid(n) {
  let res = "";
  for (let i = 1; i <= n; i++) {
    res += " ".repeat(n - i);
    res += (i.toString() + " ").repeat(i).trim();
    res += "\n";
  }
  return res;
}

// 4. Diamond
function diamond(n) {
  let res = "";
  for (let i = 1; i <= n; i++) {
    res += " ".repeat(n - i);
    res += (i + " ").repeat(i).trim();
    res += "\n";
  }
  for (let i = n - 1; i >= 1; i--) {
    res += " ".repeat(n - i);
    res += (i + " ").repeat(i).trim();
    res += "\n";
  }
  return res;
}

// 5. Pascal's Triangle
function pascal(n) {
  function factorial(x) {
    return x === 0 ? 1 : x * factorial(x - 1);
  }

  function combination(row, col) {
    return factorial(row) / (factorial(col) * factorial(row - col));
  }

  let res = "";
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += Math.floor(combination(i, j)) + " ";
    }
    res += " ".repeat(n - i) + row.trim() + "\n";
  }
  return res;
}

// 6. Floyd's Triangle
function floyd(n) {
  let num = 1;
  let res = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      res += num++ + " ";
    }
    res += "\n";
  }
  return res;
}

// 7. Equilateral Triangle
function equilateral(n) {
  let res = "";
  let num = 1;
  for (let i = 1; i <= n; i++) {
    res += " ".repeat(n - i);
    for (let j = 1; j <= i; j++) {
      res += num++ + " ";
    }
    res += "\n";
  }
  return res;
}