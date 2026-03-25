// Toggle Mobile Menu
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    // Simple toggle logic
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        // Basic mobile menu styling adjustment
        nav.style.position = 'absolute';
        nav.style.top = '70px';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = '#fff';
        nav.style.flexDirection = 'column';
        nav.style.padding = '20px';
        nav.style.boxShadow = '0 10px 10px rgba(0,0,0,0.05)';
        
        // Adjust links for mobile view
        const links = nav.querySelectorAll('li');
        links.forEach(li => {
            li.style.margin = '10px 0';
            li.style.textAlign = 'center';
        });
    }
}

// Ensure menu closes when a link is clicked (on mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            toggleMenu();
        }
    });
});

// Real-time Email Sending using EmailJS (Setup needed)
(function() {
    // ⚠️ CRUCIAL: Replace with your actual EmailJS Public Key
    emailjs.init("YOUR_PUBLIC_KEY"); 
})();

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // ⚠️ CRUCIAL: Replace with your actual Service ID and Template ID
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';

    // Show loading or disable button (optional improvement)
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            alert('Your beauty request has been sent! We will contact you soon.');
            document.getElementById('contact-form').reset();
            submitBtn.innerText = "Send Request";
            submitBtn.disabled = false;
        }, (err) => {
            alert('Failed to send request. Please try again or WhatsApp us.');
            console.log(JSON.stringify(err));
            submitBtn.innerText = "Send Request";
            submitBtn.disabled = false;
        });
});