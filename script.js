const loanAmount = document.getElementById("loanAmount");
const interestRate = document.getElementById("interestRate");
const loanTenure = document.getElementById("loanTenure");

const loanSlider = document.getElementById("loanSlider");
const interestSlider = document.getElementById("interestSlider");
const tenureSlider = document.getElementById("tenureSlider");

loanSlider.oninput = () => {
    loanAmount.value = loanSlider.value;
};

interestSlider.oninput = () => {
    interestRate.value = interestSlider.value;
};

tenureSlider.oninput = () => {
    loanTenure.value = tenureSlider.value;
};

loanAmount.oninput = () => {
    loanSlider.value = loanAmount.value || 0;
};

interestRate.oninput = () => {
    interestSlider.value = interestRate.value || 0;
};

loanTenure.oninput = () => {
    tenureSlider.value = loanTenure.value || 0;
};

let chart;

function calculateEMI() {

    const P = parseFloat(loanAmount.value);
    const annualRate = parseFloat(interestRate.value);
    const years = parseFloat(loanTenure.value);

    if (!P || !annualRate || !years) {
        alert("Please enter all values.");
        return;
    }

    const R = annualRate / 12 / 100;
    const N = years * 12;

    const EMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1);

    const totalPayment = EMI * N;
    const totalInterest = totalPayment - P;
    const interestPercent =
        (totalInterest / totalPayment) * 100;

    document.getElementById("emi").innerText =
        "₹ " + EMI.toFixed(2);

    document.getElementById("interest").innerText =
        "₹ " + totalInterest.toFixed(2);

    document.getElementById("payment").innerText =
        "₹ " + totalPayment.toFixed(2);

    document.getElementById("interestPercent").innerText =
        interestPercent.toFixed(2) + "%";

    updateChart(P, totalInterest);

    generateTable(P, R, EMI, N);
}

function updateChart(principal, interest) {

    const ctx = document.getElementById("loanChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "doughnut",

        data: {
            labels: ["Principal", "Interest"],

            datasets: [{
                data: [principal, interest],
                backgroundColor: [
                    "#00e5b0",
                    "#39A7FF"
                ]
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            }
        }
    });
}

function generateTable(P, R, EMI, N) {

    const tableBody =
        document.getElementById("tableBody");

    tableBody.innerHTML = "";

    let balance = P;

    for (let i = 1; i <= N; i++) {

        let interest = balance * R;

        let principal = EMI - interest;

        balance -= principal;

        const row = `
        <tr>
            <td>${i}</td>
            <td>₹ ${EMI.toFixed(2)}</td>
            <td>₹ ${principal.toFixed(2)}</td>
            <td>₹ ${interest.toFixed(2)}</td>
            <td>₹ ${Math.abs(balance).toFixed(2)}</td>
        </tr>
        `;

        tableBody.innerHTML += row;
    }
}

function resetFields() {

    loanAmount.value = "";
    interestRate.value = "";
    loanTenure.value = "";

    loanSlider.value = 0;
    interestSlider.value = 0;
    tenureSlider.value = 0;

    document.getElementById("emi").innerText = "₹ 0";
    document.getElementById("interest").innerText = "₹ 0";
    document.getElementById("payment").innerText = "₹ 0";
    document.getElementById("interestPercent").innerText = "0%";

    document.getElementById("tableBody").innerHTML = "";

    if (chart) {
        chart.destroy();
    }
}

function selectLoanType(type, rate, tenure, themeClass) {

    document
        .getElementById("calculator")
        .scrollIntoView({
            behavior: "smooth"
        });

    document.getElementById("loanType").value = type;

    interestRate.value = rate;
    interestSlider.value = rate;

    loanTenure.value = tenure;
    tenureSlider.value = tenure;

    document.body.className = themeClass;
}