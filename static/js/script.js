// Initialize with default values from active buttons
let selectedValues = [1, 0]; // Default: Graduate (1), Salaried (0)

document.querySelectorAll(".toggle").forEach((group, index) => {
    const buttons = group.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedValues[index] = Number(btn.dataset.value);
        });
    });
});

document.getElementById("loanForm").addEventListener("submit", async e => {
    e.preventDefault();
    
    const btn = e.target.querySelector(".predict-btn");
    btn.innerText = "Processing...";
    btn.style.opacity = "0.7";

    const inputs = document.querySelectorAll("input");
    let features = [];

    // Map inputs to feature list
    inputs.forEach(input => features.push(Number(input.value) || 0));
    
    // Inject toggled values at correct indices
    features.splice(1, 0, selectedValues[0]); // education
    features.splice(2, 0, selectedValues[1]); // self employed

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ features })
        });

        const data = await response.json();
        const resultBox = document.getElementById("result");

        resultBox.classList.remove("hidden", "approved", "rejected");
        
        const isApproved = data.result.toLowerCase().includes("approved");
        resultBox.classList.add(isApproved ? "approved" : "rejected");
        resultBox.innerHTML = isApproved ? `✓ ${data.result}` : `✕ ${data.result}`;

    } catch (error) {
        alert("Server error. Please try again.");
    } finally {
        btn.innerHTML = `<span>Analyze Eligibility</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>`;
        btn.style.opacity = "1";
    }
});