const formData = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');
const key = 'feedback-form-state';

const currentData = localStorage.getItem(key);

if (currentData !== null) {
  const parseData = JSON.parse(currentData);
  formData.email = parseData.email;
  formData.message = parseData.message;

  form.elements.email.value = parseData.email;
  form.elements.message.value = parseData.message;
}

form.addEventListener('input', event => {
  if (event.target.name === 'email') {
    formData.email = event.target.value.trim();
  }
  if (event.target.name === 'message') {
    formData.message = event.target.value.trim();
  }
  localStorage.setItem(key, JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (formData.email === '' || formData.message === '') {
    alert('Будь ласка заповніть поля');
    return;
  }
  console.log(formData);

  localStorage.removeItem(key);
  formData.email = '';
  formData.message = '';
  form.reset();
});
