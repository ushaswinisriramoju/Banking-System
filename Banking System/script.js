// DEFAULT USER (only if not exists)
if (!localStorage.getItem("user")) {
    localStorage.setItem("user", "Ushaswini");
    localStorage.setItem("pass", "1234");
}

let balance = parseInt(localStorage.getItem("balance")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let savedUser = localStorage.getItem("user");
    let savedPass = localStorage.getItem("pass");

    if (user === savedUser && pass === savedPass) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("app").style.display = "block";
        updateUI();
    } else {
        alert("Invalid login");
    }
}

// REGISTER
function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("Enter details");
        return;
    }

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered successfully! Now login.");
}

// LOGOUT
function logout() {
    document.getElementById("loginPage").style.display = "block";
    document.getElementById("app").style.display = "none";
}

// ADD TRANSACTION
function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = parseInt(document.getElementById("amount").value) || 0;
    let type = document.getElementById("type").value;

    if (!desc || amount === 0) {
        alert("Enter valid details");
        return;
    }

    if (type === "expense") {
        amount = -Math.abs(amount);
    } else {
        amount = Math.abs(amount);
    }

    balance += amount;

    history.push({
        desc: desc,
        amount: amount
    });

    saveData();
    updateUI();
}

// DELETE
function deleteTransaction(index) {
    balance -= history[index].amount;
    history.splice(index, 1);
    saveData();
    updateUI();
}

// CLEAR ALL
function clearAll() {
    balance = 0;
    history = [];
    saveData();
    updateUI();
}

// UPDATE UI
function updateUI() {
    document.getElementById("balance").innerText = balance;

    let list = document.getElementById("history");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    history.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerText = item.desc + " : ₹ " + item.amount;

        if (item.amount > 0) {
            li.style.color = "green";
            income += item.amount;
        } else {
            li.style.color = "red";
            expense += item.amount;
        }

        let btn = document.createElement("button");
        btn.innerText = "X";
        btn.onclick = function () {
            deleteTransaction(index);
        };

        li.appendChild(btn);
        list.appendChild(li);
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = Math.abs(expense);

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

// SAVE DATA
function saveData() {
    localStorage.setItem("balance", balance);
    localStorage.setItem("history", JSON.stringify(history));
}