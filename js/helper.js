// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Inputs and card display fields
  const cardNumberInputs = document.querySelectorAll('.input-cart-number');
  const cardNumberField = document.querySelector('.number');

  const cardHolderInput = document.querySelector('#card-holder');
  const cardHolderField = document.querySelector('.card-holder div');

  const expMonth = document.querySelector('#card-expiration-month');
  const expYear = document.querySelector('#card-expiration-year');
  const expField = document.querySelector('.card-expiration-date div');

  const ccvInput = document.querySelector('#card-ccv');
  const ccvField = document.querySelector('.ccv div');

  // Card logos inside chip
  const cardLogos = {
    visa: document.querySelector('.chip .card-logo.visa'),
    mastercard: document.querySelector('.chip .card-logo.mastercard'),
    amex: document.querySelector('.chip .card-logo.amex'),
  };

  // Determine card type from number
  function getCardType(number) {
    if (/^4/.test(number)) return 'visa';
    if (/^5[1-5]/.test(number)) return 'mastercard';
    if (/^3[47]/.test(number)) return 'amex';
    return 'unknown';
  }

  // Update visible card logo inside chip
  function updateCardLogo(number) {
    const type = getCardType(number.replace(/\s+/g, ''));
    Object.values(cardLogos).forEach((img) => (img.style.display = 'none'));
    if (cardLogos[type]) cardLogos[type].style.display = 'block';
  }

  // Update card number and auto-tab
  cardNumberInputs.forEach((input, index) => {
    input.addEventListener('input', () => {
      // Move to next input if maxlength reached
      if (
        input.value.length === input.maxLength &&
        cardNumberInputs[index + 1]
      ) {
        cardNumberInputs[index + 1].focus();
      }

      // Update card number field
      let fullNumber = '';
      cardNumberInputs.forEach((el, i) => {
        fullNumber += el.value.padEnd(4, '#') + (i < 3 ? ' ' : '');
      });
      cardNumberField.textContent = fullNumber;

      // Update logo
      let rawNumber = Array.from(cardNumberInputs)
        .map((i) => i.value)
        .join('');
      updateCardLogo(rawNumber);
    });
  });

  // Update card holder name
  cardHolderInput.addEventListener('input', () => {
    cardHolderField.textContent = cardHolderInput.value || 'Full Name';
  });

  // Update expiration date
  function updateExpiration() {
    expField.textContent =
      (expMonth.value || 'MM') + '/' + (expYear.value || 'YY');
  }
  expMonth.addEventListener('change', updateExpiration);
  expYear.addEventListener('change', updateExpiration);

  // Update CCV and flip card
  ccvInput.addEventListener('focus', () => {
    document.querySelector('.credit-card-box').classList.add('hover');
  });
  ccvInput.addEventListener('blur', () => {
    document.querySelector('.credit-card-box').classList.remove('hover');
  });
  ccvInput.addEventListener('input', () => {
    ccvField.textContent = ccvInput.value || '###';
  });
});
