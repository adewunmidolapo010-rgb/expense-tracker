const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const transactionList = document.getElementById("transactionList");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let chart;
let editIndex = null;
let transactions = [];
/* transactions = [
    {
        description: "Salary",
        amount: 200000,
        type: "income"
    },
    {
        description: "Food",
        amount: 5000,
        type: "expense"
    }
]; */

function loadTransactions() {

    const savedTransactions =
        localStorage.getItem("transactions");

    if (savedTransactions) {

        transactions =
            JSON.parse(savedTransactions);

        displayTransactions();

        updateSummary();
        updateChart();

    }

}

form.addEventListener("submit", addTransaction);

function addTransaction(event){
    event.preventDefault();

    const newTransaction = {
    description: description.value,
    amount: Number(amount.value),
    type: type.value
    };

    if(editIndex === null){
        transactions.push(newTransaction);
    }else{
        transactions[editIndex] = newTransaction;
        editIndex = null;
    }
    saveTransactions();
    displayTransactions();
    updateSummary();
    updateChart();
    form.reset();
}

function displayTransactions() {

    // Clear the current list
    transactionList.innerHTML = "";

    // Loop through all transactions
    for (let index = 0; index < transactions.length; index++) {
        const transaction = transactions[index];
        const li = document.createElement("li");
        const amountColor = transaction.type === "income"
        ? "green"
        : "red";

        li.innerHTML = `
            <span> ${transaction.description} </span>
                <span style="color:${amountColor}; font-weight:bold;">
                    ${transaction.type === "income" ? "+" : "-"}₦${transaction.amount.toLocaleString()}
    </span>


            <div class="actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
        `;

        const deleteBtn = li.querySelector(".delete-btn");
        const editBtn = li.querySelector(".edit-btn");

        deleteBtn.addEventListener("click", function () {
            if (confirm("Are you sure?") == true) {
                deleteTransaction(index);
            } else {
                pass
            };            
        });

        editBtn.addEventListener("click", function(){
            editTransaction(index);
        });

        transactionList.appendChild(li);
    }

}

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    for (let transaction of transactions) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    }

    const totalBalance = totalIncome - totalExpense;
    income.textContent = `₦${totalIncome.toLocaleString()}`;
    expense.textContent = `₦${totalExpense.toLocaleString()}`;
    balance.textContent = `₦${totalBalance.toLocaleString()}`;

}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    displayTransactions();
    updateSummary();
    updateChart();
}

function editTransaction(index){
    const transaction = transactions[index];
    description.value = transaction.description;
    amount.value = transaction.amount;
    type.value = transaction.type;
    editIndex = index;
}

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

loadTransactions();

function updateChart() {

    const labels = [];
    const amounts = [];

    for (let transaction of transactions) {
        if (transaction.type === "expense") {
            labels.push(transaction.description);
            amounts.push(transaction.amount);
        }
    }

    if (chart) {
        chart.destroy();
    }

    const ctx = document
        .getElementById("expenseChart")
        .getContext("2d");
    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Expenses",
                data: amounts,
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