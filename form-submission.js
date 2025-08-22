document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('entry.833218151', document.querySelector('[name="name"]').value);
    formData.append('entry.2036943086', document.querySelector('[name="email"]').value);
    formData.append('entry.502023501', document.querySelector('[name="phone"]').value);    
    
    // Get the selected service text (important for multiple choice)
    const serviceSelect = document.querySelector('[name="service"]');
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    formData.append('entry.708437743', serviceText);
    
    formData.append('entry.230820443', document.querySelector('[name="message"]').value);
    
    fetch('https://docs.google.com/forms/d/e/1FAIpQLSf0Q8ysjHKUSfqOKmgUxaiUHiDm1l3YsFfDI_7RPg7tt-C05A/formResponse', {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
    })
    .then(() => {
        alert('Form submitted successfully! Check your Google Form responses to verify.');
        this.reset();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error submitting form. Check console for details.');
    });
});