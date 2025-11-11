const API_URL = 'http://localhost:3000/api/customers';

document.addEventListener('DOMContentLoaded', loadCustomers);

document.getElementById('customerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const customer = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(customer)
        });
        
        if (response.ok) {
            document.getElementById('customerForm').reset();
            loadCustomers();
            alert('✅ Customer added successfully!');
        } else {
            const error = await response.json();
            throw new Error(error.error || 'Failed to add customer');
        }
    } catch (error) {
        alert('❌ Error: ' + error.message);
    }
});

async function loadCustomers() {
    try {
        const response = await fetch(API_URL);
        if (response.ok) {
            const customers = await response.json();
            const tableBody = document.getElementById('customersTable');
            tableBody.innerHTML = '';
            
            customers.forEach(customer => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${customer.name}</td>
                    <td>${customer.email}</td>
                    <td>${customer.phone}</td>
                    <td>${customer.company}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteCustomer('${customer._id}')">
                            Delete
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        } else {
            throw new Error('Failed to load customers');
        }
    } catch (error) {
        console.error('Load error:', error);
    }
}

async function deleteCustomer(id) {
    if (confirm('Delete this customer?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                loadCustomers();
                alert('✅ Customer deleted!');
            }
        } catch (error) {
            alert('❌ Error deleting customer');
        }
    }
}