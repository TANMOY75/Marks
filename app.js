const streamSelect = document.getElementById("streamSelect");
const semesterSelect = document.getElementById("semesterSelect");
const tableBody = document.querySelector("#subjectTable tbody");
const resetBtn = document.getElementById("resetBtn");

const totalCreditsEl = document.getElementById("totalCredits");
const totalCreditPointsEl = document.getElementById("totalCreditPoints");
const cgpaEl = document.getElementById("cgpa");

const COMPONENTS = {
  Theory: {
    c1Label: "CA (out of 30)",
    c2Label: "Exam (out of 70)",
    c1Max: 30,
    c2Max: 70
  },
  Practical: {
    c1Label: "PCA (out of 40)",
    c2Label: "Exam (out of 60)",
    c1Max: 40,
    c2Max: 60
  }
};

function gradePointFromMarks(total) {
  if (total > 90) return 10;
  if (total > 80) return 9;
  if (total > 70) return 8;
  if (total > 60) return 7;
  if (total > 50) return 6;
  if (total > 40) return 5;
  return 0;
}

function fillStreamOptions() {
  streamSelect.innerHTML = "";
  Object.entries(STREAMS).forEach(([key, value]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = value.name;
    streamSelect.appendChild(option);
  });
}

function fillSemesterOptions() {
  const stream = STREAMS[streamSelect.value];
  semesterSelect.innerHTML = "";
  Object.keys(stream.semesters).forEach((sem) => {
    const option = document.createElement("option");
    option.value = sem;
    option.textContent = `Semester ${sem}`;
    semesterSelect.appendChild(option);
  });
}

function markInput({ max, placeholder }) {
  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.max = String(max);
  input.step = "0.5";
  input.placeholder = placeholder;
  input.value = "";
  input.className = "mark-input";
  input.addEventListener("input", computeResult);
  return input;
}

function renderTable() {
  tableBody.innerHTML = "";
  const stream = STREAMS[streamSelect.value];
  const subjects = stream.semesters[semesterSelect.value] || [];

  subjects.forEach((subject, idx) => {
    const cfg = COMPONENTS[subject.type];
    const row = document.createElement("tr");
    row.dataset.credits = String(subject.credits);
    row.dataset.type = subject.type;

    row.innerHTML = `
      <td>${subject.code}</td>
      <td>${subject.name}</td>
      <td><span class="subject-type type-${subject.type}">${subject.type}</span></td>
      <td>${subject.credits}</td>
      <td class="comp1"></td>
      <td class="comp2"></td>
      <td data-role="total">0</td>
      <td data-role="gp">0</td>
      <td data-role="cp">0.00</td>
    `;

    const c1Input = markInput({ max: cfg.c1Max, placeholder: cfg.c1Label });
    c1Input.dataset.kind = "c1";
    c1Input.dataset.max = String(cfg.c1Max);
    c1Input.id = `s${idx}-c1`;

    const c2Input = markInput({ max: cfg.c2Max, placeholder: cfg.c2Label });
    c2Input.dataset.kind = "c2";
    c2Input.dataset.max = String(cfg.c2Max);
    c2Input.id = `s${idx}-c2`;

    row.querySelector(".comp1").appendChild(c1Input);
    row.querySelector(".comp2").appendChild(c2Input);
    tableBody.appendChild(row);
  });

  computeResult();
}

function normalizeMark(inputEl) {
  if (!inputEl.value) return 0;
  const raw = Number(inputEl.value);
  const max = Number(inputEl.dataset.max);
  if (Number.isNaN(raw)) return 0;
  if (raw < 0) return 0;
  if (raw > max) return max;
  return raw;
}

function computeResult() {
  let totalCredits = 0;
  let totalCreditPoints = 0;

  Array.from(tableBody.querySelectorAll("tr")).forEach((row) => {
    const credits = Number(row.dataset.credits);
    const c1El = row.querySelector('input[data-kind="c1"]');
    const c2El = row.querySelector('input[data-kind="c2"]');

    const c1 = normalizeMark(c1El);
    const c2 = normalizeMark(c2El);
    const total = c1 + c2;
    const gp = gradePointFromMarks(total);
    const cp = gp * credits;

    row.querySelector('[data-role="total"]').textContent = total.toFixed(1);
    row.querySelector('[data-role="gp"]').textContent = gp.toString();
    row.querySelector('[data-role="cp"]').textContent = cp.toFixed(2);

    totalCredits += credits;
    totalCreditPoints += cp;
  });

  const cgpa = totalCredits > 0 ? totalCreditPoints / totalCredits : 0;

  totalCreditsEl.textContent = totalCredits.toFixed(1);
  totalCreditPointsEl.textContent = totalCreditPoints.toFixed(2);
  cgpaEl.textContent = cgpa.toFixed(2);
}

streamSelect.addEventListener("change", () => {
  fillSemesterOptions();
  renderTable();
});

semesterSelect.addEventListener("change", renderTable);

resetBtn.addEventListener("click", () => {
  tableBody.querySelectorAll("input.mark-input").forEach((input) => {
    input.value = "";
  });
  computeResult();
});

fillStreamOptions();
fillSemesterOptions();
renderTable();
