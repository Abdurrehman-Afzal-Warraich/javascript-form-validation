    document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const phoneInput = document.getElementById("phone");

  form.addEventListener("submit", (event) => {
    if (phoneInput.value.trim() === "") {
      event.preventDefault(); // stops form submission
      alert("Please enter your phone number before submitting.");
    }
  });
});
// Handle billing address radio buttons
        const billingOptions = document.querySelectorAll('input[name="billing"]');
        const billingBoxes = document.querySelectorAll('.billing-option');

        billingOptions.forEach((option, index) => {
            option.addEventListener('change', () => {
                billingBoxes.forEach(box => box.classList.remove('selected'));
                if (option.checked) {
                    billingBoxes[index].classList.add('selected');
                }
            });
        });

        // Handle payment method selection
        const paymentOptions = document.querySelectorAll('input[name="payment"]');
        paymentOptions.forEach(option => {
            option.addEventListener('change', () => {
                console.log('Payment method changed to:', option.id);
            });
        });

        // Handle apply discount
        document.querySelector('.apply-button').addEventListener('click', () => {
            const discountCode = document.querySelector('.discount-input').value;
            if (discountCode.trim()) {
                alert('Discount code functionality would be implemented here');
            }
        });

        // Handle pay button
        document.querySelector('.pay-button').addEventListener('click', () => {
            alert('Proceeding to payment...');
        });

