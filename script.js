
document.getElementById('form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg');
  msg.textContent = 'Испраќам...';

  const res = await fetch('/api/send-invite', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({email})
  });

  const data = await res.json();
  if(res.ok){
    msg.textContent = 'Провери е-пошта!';
  } else {
    msg.textContent = 'Грешка: ' + data.error;
  }
});
