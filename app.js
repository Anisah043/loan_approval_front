const API_URL = 'http://127.0.0.1:8000/api/predict';

document.getElementById('loanForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const predictBtn = document.getElementById('predictBtn');
    const loading = document.getElementById('loading');
    const resultContainer = document.getElementById('resultContainer');
    const errorMessage = document.getElementById('errorMessage');

    resultContainer.classList.remove('show');
    errorMessage.classList.remove('show');

    predictBtn.disabled = true;
    loading.classList.add('show');

    const formData = {
        person_age: parseFloat(document.getElementById('person_age').value),
        person_gender: document.getElementById('person_gender').value,
        person_education: document.getElementById('person_education').value,
        person_income: parseFloat(document.getElementById('person_income').value),
        person_emp_exp: parseInt(document.getElementById('person_emp_exp').value),
        person_home_ownership: document.getElementById('person_home_ownership').value,
        loan_amnt: parseFloat(document.getElementById('loan_amnt').value),
        loan_intent: document.getElementById('loan_intent').value,
        loan_int_rate: parseFloat(document.getElementById('loan_int_rate').value),
        loan_percent_income: parseFloat(document.getElementById('loan_percent_income').value),
        cb_person_cred_hist_length: parseFloat(document.getElementById('cb_person_cred_hist_length').value),
        credit_score: parseInt(document.getElementById('credit_score').value),
        previous_loan_defaults_on_file: document.getElementById('previous_loan_defaults_on_file').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        const isApproved = result.status === 'Approved';
        
        resultContainer.className = 'result-container show ' + (isApproved ? 'result-approved' : 'result-rejected');
        document.getElementById('resultTitle').textContent = isApproved ? '✅ Loan Approved!' : '❌ Loan Not Approved';
        document.getElementById('probApproved').textContent = (result.probability_approved * 100).toFixed(1) + '%';
        document.getElementById('probRejected').textContent = (result.probability_rejected * 100).toFixed(1) + '%';

    } catch (error) {
        errorMessage.textContent = '⚠️ Error: ' + error.message + '. Make sure the API is running on http://127.0.0.1:8000';
        errorMessage.classList.add('show');
    } finally {
        loading.classList.remove('show');
        predictBtn.disabled = false;
    }
});