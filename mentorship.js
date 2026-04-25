/* ============================================================
   Mentorship page — UPI payment modal & booking flow
   ============================================================ */

(() => {
  'use strict';

  // === CONFIGURATION ===
  const CONFIG = {
    upiId: '7981583743@icici',
    upiName: 'Likhitha Pallerla',
    contactEmail: 'likhip1807@gmail.com'
  };

  const modal = document.getElementById('paymentModal');
  const modalPlan = document.getElementById('modalPlan');
  const modalAmount = document.getElementById('modalAmount');
  const modalClose = document.getElementById('modalClose');
  const upiBtn = document.getElementById('upiBtn');
  const emailBtn = document.getElementById('emailBtn');
  const upiIdDisplay = document.getElementById('upiIdDisplay');
  const copyUpiBtn = document.getElementById('copyUpiBtn');
  const qrImg = document.getElementById('upiQr');

  if (!modal) return;

  if (upiIdDisplay) upiIdDisplay.textContent = CONFIG.upiId;

  const buildUpiUri = (amount, plan) =>
    `upi://pay?pa=${encodeURIComponent(CONFIG.upiId)}` +
    `&pn=${encodeURIComponent(CONFIG.upiName)}` +
    `&am=${amount}&cu=INR&tn=${encodeURIComponent(plan)}`;

  const openModal = (plan, amount) => {
    modalPlan.textContent = plan;
    modalAmount.textContent = '₹' + Number(amount).toLocaleString('en-IN');

    const upiUri = buildUpiUri(amount, plan);
    upiBtn.href = upiUri;

    // QR code for desktop users — uses free QR generator API (no KYC, no auth)
    if (qrImg) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(upiUri)}`;
      qrImg.alt = `UPI QR for ${plan} – ₹${amount}`;
    }

    emailBtn.href = `mailto:${CONFIG.contactEmail}` +
      `?subject=${encodeURIComponent('Booking confirmation: ' + plan)}` +
      `&body=${encodeURIComponent(
        `Hi Likhitha,\n\nI'd like to book "${plan}" (₹${amount}).\n\n` +
        `Payment status: \n  [ ] Paid via UPI (txn ID: _______)\n  [ ] Need international payment link (Stripe/PayPal)\n\n` +
        `A bit about me:\n- Current role: \n- Goal: \n- Preferred time slot: \n\nThanks!`
      )}`;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.plan-cta[data-plan]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.plan, btn.dataset.amount);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // Copy UPI ID
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.upiId);
        const orig = copyUpiBtn.textContent;
        copyUpiBtn.textContent = '✓ Copied!';
        copyUpiBtn.classList.add('copied');
        setTimeout(() => {
          copyUpiBtn.textContent = orig;
          copyUpiBtn.classList.remove('copied');
        }, 1800);
      } catch {
        alert('UPI ID: ' + CONFIG.upiId);
      }
    });
  }
})();

