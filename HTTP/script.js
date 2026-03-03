document.addEventListener('DOMContentLoaded', function() {
    const calcButton = document.getElementById('calcButton');
    const loanAmount = document.getElementById('loanAmount');
    const loanTerm = document.getElementById('loanTerm');
    const loanRate = document.getElementById('loanRate');
    const monthlySpan = document.getElementById('monthlyPayment');
    const overpaymentSpan = document.getElementById('totalOverpayment');

    function calculateLoan() {
        const amount = parseFloat(loanAmount.value) || 0;
        const term = parseInt(loanTerm.value) || 1;
        const rate = parseFloat(loanRate.value) || 0;

        if (amount <= 0 || term <= 0 || rate <= 0) {
            monthlySpan.textContent = '0';
            overpaymentSpan.textContent = '0';
            return;
        }

        const monthlyRate = rate / 100 / 12;
        const payment = amount * monthlyRate * Math.pow(1 + monthlyRate, term) / (Math.pow(1 + monthlyRate, term) - 1);
        const totalPayment = payment * term;
        const overpayment = totalPayment - amount;

        monthlySpan.textContent = payment.toFixed(2);
        overpaymentSpan.textContent = overpayment.toFixed(2);
    }

    calcButton.addEventListener('click', calculateLoan);

    calculateLoan();
});

document.addEventListener('DOMContentLoaded', function() {
    const addButton = document.getElementById('addClientBtn');
    const clientName = document.getElementById('clientName');
    const clientPhone = document.getElementById('clientPhone');
    const clientEmail = document.getElementById('clientEmail');
    const tableBody = document.getElementById('loanTableBody');

    tableBody.addEventListener('click', function(e) {

        const target = e.target;
        if (target.classList.contains('fa-ellipsis-v') || target.classList.contains('fa-trash-alt')) {

            const row = target.closest('tr');
            if (row) {

                if (confirm('Вы уверены, что хотите удалить клиента?')) {
                    row.remove();
                }
            }
        }
    });

    addButton.addEventListener('click', function() {
        const name = clientName.value.trim();
        const phone = clientPhone.value.trim();
        const email = clientEmail.value.trim();

        if (!name) {
            alert('Введите имя клиента');
            return;
        }

        const newRow = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.textContent = name;
        newRow.appendChild(nameCell);

        const sumCell = document.createElement('td');
        sumCell.textContent = '—';
        newRow.appendChild(sumCell);

        const termCell = document.createElement('td');
        termCell.textContent = '—';
        newRow.appendChild(termCell);

        const statusCell = document.createElement('td');
        const statusSpan = document.createElement('span');
        statusSpan.className = 'status status--active';
        statusSpan.textContent = 'Новый';
        statusCell.appendChild(statusSpan);
        newRow.appendChild(statusCell);

        const actionsCell = document.createElement('td');

        const icon = document.createElement('i');
        icon.className = 'fas fa-trash-alt'; 
        icon.style.cursor = 'pointer';
        icon.title = 'Удалить клиента';
        actionsCell.appendChild(icon);
        newRow.appendChild(actionsCell);

        tableBody.appendChild(newRow);

        clientName.value = '';
        clientPhone.value = '';
        clientEmail.value = '';

        alert(`Клиент ${name} добавлен в таблицу`);

        console.log('Добавлен клиент:', { name, phone, email });
    });
});