const form = document.getElementById("pizza-form");
const totalPriceEl = document.getElementById("total-price");
const summarySection = document.getElementById("order-summary");
const summaryContent = document.getElementById("summary-content");
const newOrderBtn = document.getElementById("new-order-btn");

const SIZE_LABELS = {
    g: "Grande",
    m: "Médio",
    p: "Pequeno",
};

function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function calculateTotal() {
    const selectedSize = form.querySelector('input[name="tamanho"]:checked');
    let total = selectedSize ? Number(selectedSize.dataset.price) : 0;

    const extras = form.querySelectorAll('input[type="checkbox"]:checked');
    extras.forEach((extra) => {
        total += Number(extra.dataset.price);
    });

    totalPriceEl.textContent = formatCurrency(total);
    return total;
}

form.addEventListener("change", calculateTotal);

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const tamanho = form.querySelector('input[name="tamanho"]:checked').value;
    const sabor = document.getElementById("sabor").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    const extras = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
        .map((item) => item.value);

    const total = calculateTotal();

    summaryContent.innerHTML = `
        <p><strong>Cliente:</strong> ${nome} (${email})</p>
        <p><strong>Pizza:</strong> ${sabor} — Tamanho ${SIZE_LABELS[tamanho]}</p>
        <p><strong>Adicionais:</strong> ${extras.length > 0 ? extras.join(", ") : "Nenhum"}</p>
        ${mensagem ? `<p><strong>Observações:</strong> ${mensagem}</p>` : ""}
        <p><strong>Total:</strong> ${formatCurrency(total)}</p>
    `;

    form.classList.add("hidden");
    summarySection.classList.remove("hidden");
});

newOrderBtn.addEventListener("click", () => {
    form.reset();
    calculateTotal();
    summarySection.classList.add("hidden");
    form.classList.remove("hidden");
});

calculateTotal();
