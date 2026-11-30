let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

let budgets =
JSON.parse(localStorage.getItem("budgets")) || {};

loadBudgets();
displayExpenses();
updateDashboard();

function saveBudgets(){

    budgets = {
        Food:Number(document.getElementById("budgetFood").value),
        Transport:Number(document.getElementById("budgetTransport").value),
        Shopping:Number(document.getElementById("budgetShopping").value),
        Entertainment:Number(document.getElementById("budgetEntertainment").value),
        Bills:Number(document.getElementById("budgetBills").value),
        Savings:Number(document.getElementById("budgetSavings").value)
    };

    localStorage.setItem(
        "budgets",
        JSON.stringify(budgets)
    );

    updateDashboard();
}

function loadBudgets(){

    document.getElementById("budgetFood").value =
    budgets.Food || "";

    document.getElementById("budgetTransport").value =
    budgets.Transport || "";

    document.getElementById("budgetShopping").value =
    budgets.Shopping || "";

    document.getElementById("budgetEntertainment").value =
    budgets.Entertainment || "";

    document.getElementById("budgetBills").value =
    budgets.Bills || "";

    document.getElementById("budgetSavings").value =
    budgets.Savings || "";
}

function addExpense(){

    const expense = {

        date:document.getElementById("date").value,

        category:
        document.getElementById("category").value,

        description:
        document.getElementById("description").value,

        amount:Number(
            document.getElementById("amount").value
        )
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
    updateDashboard();
}

function deleteExpense(index){

    expenses.splice(index,1);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();
    updateDashboard();
}

function displayExpenses(){

    let html = "";

    expenses.forEach((expense,index)=>{

        html += `

        <tr>
            <td>${expense.date}</td>
            <td>${expense.category}</td>
            <td>${expense.description}</td>
            <td>Rs. ${expense.amount.toLocaleString()}</td>
            <td>
                <button onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById(
        "expenseList"
    ).innerHTML = html;
}

function updateDashboard(){

    let totalBudget = 0;
    let totalSpent = 0;

    Object.values(budgets).forEach(b=>{
        totalBudget += b;
    });

    expenses.forEach(e=>{
        totalSpent += e.amount;
    });

    const remaining =
    totalBudget - totalSpent;

    const remainingPercentage =
    totalBudget > 0
    ? ((remaining/totalBudget)*100).toFixed(0)
    : 0;

    document.getElementById(
        "totalBudget"
    ).innerText =
    `Rs. ${totalBudget.toLocaleString()}`;

    document.getElementById(
        "totalSpent"
    ).innerText =
    `Rs. ${totalSpent.toLocaleString()}`;

    document.getElementById(
        "remainingAmount"
    ).innerText =
    `Rs. ${remaining.toLocaleString()}`;

    document.getElementById(
        "remainingPercentage"
    ).innerText =
    `${remainingPercentage}%`;

    generateCategorySummary();
}

function generateCategorySummary(){

    let html = '<div class="budget-grid-summary">';

    Object.keys(budgets).forEach(category => {

        const budget = budgets[category] || 0;

        const spent = expenses
            .filter(x => x.category === category)
            .reduce((a,b) => a+b.amount, 0);

        const remaining = budget - spent;

        const percent =
            budget > 0
            ? ((remaining/budget)*100).toFixed(0)
            : 0;

        let color = "green";

        if(percent < 50) color = "yellow";
        if(percent < 20) color = "red";

        html += `

        <div class="summary-row">

            <h3>${category}</h3>

            <div class="budget-numbers">
                <div>
                    <span>Budget</span>
                    <strong>Rs. ${budget.toLocaleString()}</strong>
                </div>

                <div>
                    <span>Spent</span>
                    <strong>Rs. ${spent.toLocaleString()}</strong>
                </div>

                <div>
                    <span>Left</span>
                    <strong>Rs. ${remaining.toLocaleString()}</strong>
                </div>

                <div>
                    <span>Remaining</span>
                    <strong>${percent}%</strong>
                </div>
            </div>

            <div class="progress-container">
                <div
                    class="progress-bar ${color}"
                    style="width:${100-percent}%">
                </div>
            </div>

        </div>

        `;
    });

    html += '</div>';

    document.getElementById(
        "budgetSummary"
    ).innerHTML = html;
}