document.getElementById('contactForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    message: form.message.value.trim()
  };
  const status = document.getElementById('formStatus');
  status.textContent = 'Sending...';
  try{
    const res = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if(json && json.success){
      status.textContent = 'Thanks — your message was sent.';
      form.reset();
    } else {
      status.textContent = 'Failed to send. Please try again later.';
    }
  } catch(err){
    console.error(err);
    status.textContent = 'Error sending message.';
  }
});
