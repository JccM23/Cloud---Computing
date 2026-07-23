document.getElementById('calculate-btn').addEventListener('click', function() {
  const bill = parseFloat(document.getElementById('bill').value);
  const tipPercent = parseFloat(document.getElementById('tip').value);
  const people = parseInt(document.getElementById('people').value);

  if (isNaN(bill) || bill <= 0 || isNaN(people) || people <= 0) {
    alert('Por favor, ingresa montos válidos.');
    return;
  }

  const tipAmount = bill * (tipPercent / 100);
  const totalAmount = bill + tipAmount;
  const perPersonAmount = totalAmount / people;

  document.getElementById('tip-amount').textContent = `$${tipAmount.toFixed(2)}`;
  document.getElementById('total-amount').textContent = `$${totalAmount.toFixed(2)}`;
  document.getElementById('per-person').textContent = `$${perPersonAmount.toFixed(2)}`;

  document.getElementById('result').classList.remove('hidden');
});