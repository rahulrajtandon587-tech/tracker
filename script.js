const balance = document.getElementById('balance');
const totalIncome = document.getElementById('total-income');
const totalExpense = document.getElementById('total-expense');
const list = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

// Get transactions from local storage
const localStorageTransactions = JSON.parse(
  localStorage.getItem('transactions')
);

let transactions =
  localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Add transaction
function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Please add a description and amount');
    return;
  }

  const transaction = {
    id: generateID(),
    text: text.value,
    amount: +amount.value,
    type: type.value
  };

  transactions.unshift(transaction); // Add to beginning

  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();

  text.value = '';
  amount.value = '';
  type.value = 'expense'; // reset to default
}

// Generate random ID
function generateID() {
  return Math.floor(Math.random() * 100000000);
}

// Add transactions to DOM list
function addTransactionDOM(transaction) {
  // Get sign
  const sign = transaction.type === 'income' ? '+' : '-';

  const item = document.createElement('li');

  // Add class based on value
  item.classList.add(transaction.type);
  item.classList.add('fade-in');

  item.innerHTML = `
    <div class="transaction-info">
        <span class="transaction-desc">${transaction.text}</span>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
        <span class="transaction-amount">${sign}$${Math.abs(
    transaction.amount
  ).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
        </button>
    </div>
  `;

  list.appendChild(item);
}

// Update the balance, income and expense
function updateValues() {
  const amounts = transactions.map(transaction => 
    transaction.type === 'income' ? transaction.amount : -Math.abs(transaction.amount)
  );

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((acc, item) => (acc += item.amount), 0)
    .toFixed(2);

  const expense = transactions
    .filter(item => item.type === 'expense')
    .reduce((acc, item) => (acc += item.amount), 0)
    .toFixed(2);

  // Format to show negative sign before currency symbol
  const totalStr = total < 0 ? `-$${Math.abs(total).toFixed(2)}` : `$${total}`;

  balance.innerText = totalStr;
  totalIncome.innerText = `+$${income}`;
  totalExpense.innerText = `-$${expense}`;
}

// Remove transaction by ID
function removeTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);

  updateLocalStorage();
  init();
}

// Update local storage transactions
function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Init app
function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();

form.addEventListener('submit', addTransaction);
