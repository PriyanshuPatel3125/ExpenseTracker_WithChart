// Add and Tack some htmlDOM...
let btnAdd = document.querySelector('.btnTransactions');
let dropDown = document.querySelector('#incomeValue');
let ul = document.querySelector('.underList');
let inputTxt = document.querySelector('.txtValue');
let numberVal = document.querySelector('.numberVal');
let balanceText = document.querySelector('.numVal');
let incomeText = document.querySelector('#incomeNum');
let expenseText = document.querySelector('#expenseNum');

// create veriable pie and barchart...
let pieChart;
let barChart;

// Localstorage Data...
let saveData = JSON.parse(localStorage.getItem('transactions')) || [];

renderData();

// Create function renderData...
function renderData() {
  // Empty ul...
  ul.innerHTML = "";

  // // numbers upadates...
  // let totalBalance = 0;
  // let totalIncome = 0;
  // let totalExpense = 0;

  // SaveData from LocalStorage and create some Element...
  saveData.forEach((item, index) => {

    // create some elemenets...
    let list = document.createElement('li');
    list.classList.add('list');

    // Create div for Text and desh...
    let listName = document.createElement('div');
    listName.classList.add('listName');

    // create Name,Desh and ruppes...
    let pName = document.createElement('p');
    let pDesh = document.createElement('p');
    pDesh.innerText = "-";
    let rupee = document.createElement('div');
    rupee.classList.add('rupee');
    let pRupee = document.createElement('p');
    pRupee.innerHTML = `<i class="fa-solid fa-indian-rupee-sign rupees"></i>`;
    let span = document.createElement('span');
    span.innerText = item.amount;
    span.classList.add('span');
    pName.classList.add('pera');
    pName.innerText = item.title;
    pDesh.classList.add('pera');
    pRupee.classList.add('pera');

    // create div for button...
    let listBtn = document.createElement('div');
    listBtn.classList.add('listBtn');

    // create button elemnents...
    let btnCencle = document.createElement('button');
    btnCencle.innerHTML = `Delete`;
    btnCencle.classList.add('cencle');

    // Append all Elements...
    ul.appendChild(list);
    list.appendChild(listName);
    listName.appendChild(pName);
    listName.appendChild(pDesh);
    listName.appendChild(rupee);
    rupee.appendChild(pRupee);
    rupee.appendChild(span);
    list.appendChild(listBtn);
    listBtn.appendChild(btnCencle);

    // Cheange color and update score in List and income-expense...
    let color = dropDown.value;
    if (item.color === "income") {
      list.classList.add('income');
      btnCencle.style.backgroundColor = "red";
    } else {
      list.classList.add('expense');
      btnCencle.style.backgroundColor = "green";
    }

    // create button event for cencle...
    btnCencle.addEventListener('click', () => {
      saveData.splice(index, 1);
      localStorage.setItem('transactions', JSON.stringify(saveData));
      renderData();
    })
  });

  // ================= TOTALS =================

  let totalBalance = 0;
  let totalIncome = 0;
  let totalExpense = 0;


  // ================= LOOP =================

  saveData.forEach((item) => {

    if (item.color === 'income') {

      totalBalance += Number(item.amount);
      totalIncome += Number(item.amount);

    }
    else {

      totalBalance -= Number(item.amount);
      totalExpense += Number(item.amount);

    }

  });


  // ================= TEXT UPDATE =================

  balanceText.innerText = "₹ " + totalBalance;

  incomeText.innerText = "₹ " + totalIncome;

  expenseText.innerText = "₹ " + totalExpense;


  // ================= PIE CHART =================

  let pieCtx = document.getElementById('pieChart');

  if (pieChart) {
    pieChart.destroy();
  }

  pieChart = new Chart(pieCtx, {

    type: 'pie',

    data: {

      labels: ['Income', 'Expense'],

      datasets: [{

        label: 'Money',

        data: [totalIncome, totalExpense],

        backgroundColor: [
          'green',
          'red'
        ],

        borderWidth: 1

      }]
    }

  });



  // ================= BAR CHART =================

  let barCtx = document.getElementById('barChart');

  if (barChart) {
    barChart.destroy();
  }

  barChart = new Chart(barCtx, {

    type: 'bar',

    data: {

      labels: ['Income', 'Expense'],

      datasets: [{

        label: 'Transactions',

        data: [totalIncome, totalExpense],

        backgroundColor: [
          'green',
          'red'
        ],

        borderWidth: 1

      }]
    },

    options: {

      responsive: true,

      scales: {
        y: {
          beginAtZero: true
        }
      }

    }

  });
}

// ButtonClick...

btnAdd.addEventListener('click', () => {

  let color = dropDown.value;

  // This is my inputValue...
  let inputValue = inputTxt.value;
  if (inputValue == "") {
    alert("Please Enter the prompt..");
    return;
  }

  // This is my numberValue...
  let numberValue = numberVal.value;
  if (numberValue == "") {
    alert("Please Enter Number...");
    return;
  }

  let data = {
    title: inputValue,
    amount: Number(numberValue),
    color: color,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString()
  };

  saveData.push(data);

  localStorage.setItem('transactions', JSON.stringify(saveData));

  renderData();

  inputTxt.value = "";
  numberVal.value = "";
})