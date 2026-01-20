document.addEventListener('DOMContentLoaded',()=>{
  const modal = document.getElementById('modal');
  const modalCloseBtns = document.querySelectorAll('.modal-close');
  const ticketInputs = {type: document.getElementById('ticketType'), price: document.getElementById('ticketPrice')};
  const buyForm = document.getElementById('buyForm');
  const success = document.getElementById('success');

  function openModal(type, price){
    ticketInputs.type.value = type || 'General';
    ticketInputs.price.value = price ? `$${price}` : '';
    success.hidden = true;
    modal.setAttribute('aria-hidden','false');
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
  }

  document.querySelectorAll('[data-ticket]').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const type = btn.dataset.ticket || btn.getAttribute('data-ticket') || 'General';
      const price = btn.getAttribute('data-price') || '';
      openModal(type.charAt(0).toUpperCase()+type.slice(1), price);
    })
  });

  modalCloseBtns.forEach(b=>b.addEventListener('click',closeModal));

  buyForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name = document.getElementById('buyerName').value.trim();
    const email = document.getElementById('buyerEmail').value.trim();
    if(!name || !email){
      alert('Por favor completa tu nombre y correo.');
      return;
    }
    // Simulación de compra (no hay backend)
    success.hidden = false;
    buyForm.reset();
    setTimeout(()=>{
      closeModal();
      alert('Compra simulada: se ha enviado una confirmación al correo (simulación).');
    },1200);
  });

  // Cerrar modal con Escape
  document.addEventListener('keydown',(e)=>{
    if(e.key === 'Escape') closeModal();
  });
});