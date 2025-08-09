// Main JavaScript file for AI Assistant Website

document.addEventListener('DOMContentLoaded', function() {
    console.log('AI Assistant Website Loaded');
    
    // Mobile Navigation Toggle
    const navSlide = () => {
        const burger = document.querySelector('.burger');
        const nav = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-links li');
        
        if (burger) {
            burger.addEventListener('click', () => {
                // Toggle Nav
                nav.classList.toggle('nav-active');
                
                // Animate Links
                navLinks.forEach((link, index) => {
                    if (link.style.animation) {
                        link.style.animation = '';
                    } else {
                        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                    }
                });
                
                // Burger Animation
                burger.classList.toggle('toggle');
            });
        }
    };
    
    navSlide();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            // Fix: Handle empty "#" href case and make proper selector
            if (targetId === "#") {
                // Scroll to top if href is just "#"
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                // For other anchors like "#home", we need to get the element by ID
                // The correct way is to remove the # and use getElementById
                const elementId = targetId.substring(1); // Remove the # character
                const targetElement = document.getElementById(elementId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Offset for header height
                        behavior: 'smooth'
                    });
                }
            }
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
            
            // Close mobile menu if open
            const nav = document.querySelector('.nav-links');
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                document.querySelector('.burger').classList.remove('toggle');
            }
        });
    });
    
    // Set the first nav link as active by default
    const firstNavLink = document.querySelector('.nav-links a');
    if (firstNavLink) {
        firstNavLink.classList.add('active');
    }
    
    // AI Chat Demo Functionality
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    
    // Sample AI responses
    const aiResponses = [
        "I'm here to help! What would you like to know about our AI technology?",
        "That's an interesting question. Our AI models are designed to understand context and provide relevant information.",
        "I can assist with various tasks including data analysis, content creation, and answering questions.",
        "Our technology uses state-of-the-art neural networks trained on diverse datasets.",
        "I'm constantly learning from interactions to improve my responses.",
        "Is there anything specific about AI technology you'd like me to explain?",
        "I can help you with programming, data science, or general knowledge questions.",
        "That's a great question! Let me provide you with a detailed explanation."
    ];
    
    // Function to add a message to the chat
    function addMessage(content, isUser) {
        if (!chatMessages) return; // Make sure chatMessages exists
        
        const messageDiv = document.createElement('div');
        messageDiv.className = isUser ? 'message user' : 'message ai';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageParagraph = document.createElement('p');
        messageParagraph.textContent = content;
        
        messageContent.appendChild(messageParagraph);
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to the bottom of the chat
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Function to handle user message submission
    function handleUserMessage() {
        if (!userInput) return; // Make sure userInput exists
        
        const message = userInput.value.trim();
        
        if (message !== '') {
            // Add user message to chat
            addMessage(message, true);
            
            // Clear input field
            userInput.value = '';
            
            // Simulate AI "thinking"
            setTimeout(() => {
                // Select random response from list
                const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
                
                // Add AI response to chat
                addMessage(randomResponse, false);
            }, 1000);
        }
    }
    
    // Add event listeners for sending messages
    if (sendButton) {
        sendButton.addEventListener('click', handleUserMessage);
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleUserMessage();
            }
        });
    }
    
    // Animation for elements as they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .pricing-card, .contact-form, .contact-info');
        
        elements.forEach(element => {
            // Add fade-in class if element is in viewport
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('fade-in');
            }
        });
    };
    
    // Run animation check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on initial load
    animateOnScroll();
    
    // Form validation for contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            // Simple validation
            if (nameInput && !nameInput.value.trim()) {
                alert('Please enter your name');
                isValid = false;
            } else if (emailInput && (!emailInput.value.trim() || !emailInput.value.includes('@'))) {
                alert('Please enter a valid email address');
                isValid = false;
            } else if (messageInput && !messageInput.value.trim()) {
                alert('Please enter a message');
                isValid = false;
            }
            
            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
    
    // Add interactive hover effect to pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            pricingCards.forEach(c => c.classList.remove('hover-effect'));
            this.classList.add('hover-effect');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-effect');
        });
    });
});

// Payment Modal Functionality
function setupPaymentModal() {
    const modal = document.getElementById('payment-modal');
    const premiumBtn = document.getElementById('premium-upgrade-btn');
    const closeBtns = document.querySelectorAll('.close');
    const paymentForm = document.getElementById('premium-payment-form');
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    const successScreen = document.querySelector('.payment-success');
    const paymentFormContainer = document.querySelector('.payment-form');
    const continueBtn = document.getElementById('continue-to-premium');
    const premiumChatModal = document.getElementById('premium-chat-modal');
    
    // Helper function to format card number
    function formatCardNumber(value) {
        // Remove all non-digit characters
        const v = value.replace(/\D/g, '');
        
        // Add spaces after every 4 digits
        const matches = v.match(/\d{1,4}/g);
        const match = matches && matches.join(' ');
        
        return match || '';
    }
    
    // Format expiry date as MM/YY
    function formatExpiryDate(value) {
        const v = value.replace(/\D/g, '');
        
        if (v.length >= 2) {
            return v.slice(0, 2) + '/' + v.slice(2, 4);
        }
        
        return v;
    }
    
    // Set up card input formatting
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            this.value = formatCardNumber(this.value);
        });
    }
    
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function() {
            this.value = formatExpiryDate(this.value);
        });
    }
    
    // Open modal when premium button is clicked
    if (premiumBtn) {
        premiumBtn.addEventListener('click', function() {
            if (modal) modal.style.display = 'block';
        });
    }
    
    // Close modals when close button is clicked
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const parentModal = this.closest('.modal');
            if (parentModal) parentModal.style.display = 'none';
        });
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === premiumChatModal) {
            premiumChatModal.style.display = 'none';
        }
    });
    
    // Handle payment form submission
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
            const cardholderName = document.getElementById('cardholder-name').value;
            const expiryDate = document.getElementById('expiry-date').value;
            const cvv = document.getElementById('cvv').value;
            const billingAddress = document.getElementById('billing-address').value;
            
            if (!cardholderName || !cardNumber || !expiryDate || !cvv || !billingAddress) {
                alert('Please fill in all payment details');
                return;
            }
            
            // Show the success message
            if (paymentFormContainer) paymentFormContainer.style.display = 'none';
            if (successScreen) successScreen.style.display = 'block';
            
            // Store premium status in localStorage
            localStorage.setItem('isPremiumUser', 'true');
        });
    }
    
    // Continue to premium chat after payment
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            if (modal) modal.style.display = 'none';
            if (premiumChatModal) premiumChatModal.style.display = 'block';
            
            // Update UI to reflect premium status
            updatePremiumUI();
        });
    }
    
    // Premium Chat Functionality
    const premiumChatMessages = document.getElementById('premium-chat-messages');
    const premiumUserInput = document.getElementById('premium-user-input');
    const premiumSendButton = document.getElementById('premium-send-button');
    
    // Code examples for the premium chat
    const codeExamples = {
        'javascript': `function calculateTotal(items) {
  return items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}

// Example usage
const cart = [
  { name: 'Product 1', price: 10, quantity: 2 },
  { name: 'Product 2', price: 15, quantity: 1 },
  { name: 'Product 3', price: 5, quantity: 4 }
];

const total = calculateTotal(cart);
console.log(\`Total: $\${total}\`); // Output: Total: $55`,

        'python': `def analyze_data(data):
    """
    Analyze a dataset and return summary statistics
    """
    if not data:
        return None
        
    results = {
        'count': len(data),
        'sum': sum(data),
        'average': sum(data) / len(data),
        'max': max(data),
        'min': min(data)
    }
    
    return results

# Example usage
sample_data = [12, 45, 67, 23, 89, 34, 56]
analysis = analyze_data(sample_data)
print(f"Data analysis results: {analysis}")`,

        'html': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Card Layout</title>
    <style>
        .card-container {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            justify-content: center;
        }
        .card {
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            padding: 20px;
            width: 300px;
        }
        .card-title {
            font-size: 18px;
            margin-bottom: 10px;
        }
        .card-content {
            color: #666;
        }
    </style>
</head>
<body>
    <div class="card-container">
        <div class="card">
            <h2 class="card-title">Card Title 1</h2>
            <p class="card-content">This is the content for card 1.</p>
        </div>
        <div class="card">
            <h2 class="card-title">Card Title 2</h2>
            <p class="card-content">This is the content for card 2.</p>
        </div>
    </div>
</body>
</html>`
    };
    
    // Function to add a message to premium chat
    function addPremiumMessage(content, isUser, isCode = false) {
        if (!premiumChatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = isUser ? 'message user' : 'message ai';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (isCode) {
            // Format code with syntax highlighting (simple version)
            const preElement = document.createElement('pre');
            preElement.style.background = '#f4f4f4';
            preElement.style.padding = '15px';
            preElement.style.borderRadius = '5px';
            preElement.style.overflowX = 'auto';
            preElement.style.fontFamily = 'Consolas, monospace';
            preElement.style.fontSize = '14px';
            preElement.style.lineHeight = '1.5';
            preElement.textContent = content;
            
            messageContent.appendChild(preElement);
        } else {
            const messageParagraph = document.createElement('p');
            messageParagraph.textContent = content;
            messageContent.appendChild(messageParagraph);
        }
        
        messageDiv.appendChild(messageContent);
        premiumChatMessages.appendChild(messageDiv);
        
        // Scroll to the bottom
        premiumChatMessages.scrollTop = premiumChatMessages.scrollHeight;
    }
    
    // Handle premium chat messages
    function handlePremiumMessage() {
        if (!premiumUserInput) return;
        
        const message = premiumUserInput.value.trim();
        
        if (message !== '') {
            // Add user message
            addPremiumMessage(message, true);
            
            // Clear input
            premiumUserInput.value = '';
            
            // Simulate AI thinking
            setTimeout(() => {
                let response;
                let isCode = false;
                
                // Check for code generation commands
                if (message.toLowerCase().includes('write code for') || 
                    message.toLowerCase().includes('create function') || 
                    message.toLowerCase().includes('code example')) {
                    
                    isCode = true;
                    
                    // Select a random language
                    const languages = Object.keys(codeExamples);
                    const randomLang = languages[Math.floor(Math.random() * languages.length)];
                    
                    response = `Here's the code I've generated for you:\n\n${codeExamples[randomLang]}`;
                    
                } else if (message.toLowerCase().includes('debug')) {
                    isCode = true;
                    response = `I've analyzed your code and found these issues:\n\n1. Missing semicolon on line 24\n2. Undefined variable 'result' on line 36\n3. Function 'calculateTotal' is missing a return statement\n\nHere's the fixed code:\n\nfunction calculateTotal(items) {\n  let sum = 0;\n  for (let i = 0; i < items.length; i++) {\n    sum += items[i].price;\n  }\n  return sum; // Added return statement\n}`;
                    
                } else if (message.toLowerCase().includes('explain')) {
                    response = "Let me explain this concept for you. In computer science, asynchronous programming is a form of parallel programming that allows a unit of work to run separately from the primary application thread. When the work is complete, it notifies the main thread about completion or failure of the work. This makes it possible to handle potentially blocking operations without actually blocking the main execution thread.";
                    
                } else {
                    response = "As a premium user, you have access to advanced features like code generation. Try asking me to 'Write code for a login form', 'Create function to calculate totals', 'Debug my JavaScript function', or 'Explain asynchronous programming'.";
                }
                
                // Add AI response
                addPremiumMessage(response, false, isCode);
                
            }, 1200);
        }
    }
    
    // Event listeners for premium chat
    if (premiumSendButton) {
        premiumSendButton.addEventListener('click', handlePremiumMessage);
    }
    
    if (premiumUserInput) {
        premiumUserInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handlePremiumMessage();
            }
        });
    }
    
    // Check if user is premium and update UI accordingly
    function updatePremiumUI() {
        const isPremium = localStorage.getItem('isPremiumUser') === 'true';
        
        if (isPremium) {
            // Update premium button to show user is premium
            if (premiumBtn) {
                premiumBtn.textContent = 'Access Premium Features';
                premiumBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (premiumChatModal) premiumChatModal.style.display = 'block';
                    if (modal) modal.style.display = 'none';
                });
            }
            
            // Add premium indicator to the nav
            const nav = document.querySelector('.nav-links');
            if (nav) {
                const premiumIndicator = document.createElement('li');
                premiumIndicator.innerHTML = '<a href="#" class="premium-status"><i class="fas fa-crown" style="color: gold;"></i> Premium</a>';
                nav.appendChild(premiumIndicator);
                
                // Add event listener to the premium status indicator
                const premiumStatus = document.querySelector('.premium-status');
                if (premiumStatus) {
                    premiumStatus.addEventListener('click', function(e) {
                        e.preventDefault();
                        if (premiumChatModal) premiumChatModal.style.display = 'block';
                    });
                }
            }
        }
    }
    
    // Check premium status on load
    updatePremiumUI();
}

// Add typing animation effect to the hero heading
window.onload = function() {
    const heroHeading = document.querySelector('.hero-content h1');
    if (heroHeading) {
        heroHeading.classList.add('typing');
    }
    
    // Initialize payment and premium chat functionality
    setupPaymentModal();
};