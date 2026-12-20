const data = {
  ai: ['Intelligent experiences','Work smarter with AI.','Streamline repetitive tasks, uncover useful insights and build connected experiences with responsible AI and intelligent automation.','✳'],
  cloud: ['Cloud engineering','Scale without complexity.','Build resilient cloud environments, improve delivery pipelines and create infrastructure designed to grow with your ambitions.','☁'],
  enterprise: ['Connected business systems','Power your enterprise.','Design streamlined enterprise platforms that connect teams, simplify operations and support complex business workflows.','▦']
};
document.querySelectorAll('[data-tab]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(tab => {
      const selected = tab === button;
      tab.classList.toggle('active',selected);
      tab.setAttribute('aria-selected',String(selected));
    });
    const [tag,title,description,symbol] = data[button.dataset.tab];
    document.getElementById('feature-tag').textContent = tag;
    document.getElementById('feature-title').textContent = title;
    document.getElementById('feature-description').textContent = description;
    document.getElementById('feature-symbol').textContent = symbol;
  });
});
document.getElementById('contact-form').addEventListener('submit',event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById('form-status').textContent = 'Demo only: your message has not been sent. Connect a form backend to receive enquiries.';
  form.reset();
});
