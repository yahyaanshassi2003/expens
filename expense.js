const form = document.getElementById('expense-form')
const titleInput = document.getElementById('title')
const amountInput = document.getElementById('amount')
const categorySelect = document.getElementById('category')
const expensesList = document.getElementById('expenses')
const ctx = document.getElementById('expenseChart').getContext('2d')
const modal = document.getElementById('detailModal')
const modalText = document.getElementById('modalText')
const closeModal = document.querySelector('.close')

let expenses = JSON.parse(localStorage.getItem('expenses')) || []

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses))
}

function addExpense(e) {
    e.preventDefault()
    const expense = {
        id: Date.now(),
        title: titleInput.value,
        amount: parseFloat(amountInput.value),
        category: categorySelect.value,
        date: new Date().toLocaleString()
    }
    expenses.push(expense)
    saveExpenses()
    renderExpenses()
    updateChart()
    form.reset()
}

function removeExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id)
    saveExpenses()
    renderExpenses()
    updateChart()
}

function showDetails(expense) {
    modalText.textContent =
        `Title: ${expense.title}\nAmount: $${expense.amount.toFixed(2)}\nCategory: ${expense.category}\nDate: ${expense.date}`
    modal.style.display = 'block'
}

closeModal.onclick = () => modal.style.display = 'none'
window.onclick = e => { if (e.target == modal) modal.style.display = 'none' }

function renderExpenses() {
    expensesList.innerHTML = ''
    expenses.forEach(exp => {
        const li = document.createElement('li')
        li.innerHTML = `
            <span>${exp.title} (${exp.category}) - $${exp.amount.toFixed(2)}</span>
            <div>
                <button class="detail-btn">Details</button>
                <button class="delete-btn">Delete</button>
            </div>
        `
        li.querySelector('.delete-btn').addEventListener('click', () => removeExpense(exp.id))
        li.querySelector('.detail-btn').addEventListener('click', () => showDetails(exp))
        expensesList.appendChild(li)
    })
}

let chart
function updateChart() {
    const categories = {}
    expenses.forEach(exp => {
        categories[exp.category] = (categories[exp.category] || 0) + exp.amount
    })

    const data = {
        labels: Object.keys(categories),
        datasets: [{
            label: 'Expenses',
            data: Object.values(categories),
            backgroundColor: ['#ffd166', '#06d6a0', '#118ab2', '#ef476f', '#8338ec']
        }]
    }

    const options = {
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: { beginAtZero: true },
        }
    }

    if (chart) chart.destroy()
    chart = new Chart(ctx, { type: 'bar', data: data, options: options })
}

form.addEventListener('submit', addExpense)
renderExpenses()
updateChart()
