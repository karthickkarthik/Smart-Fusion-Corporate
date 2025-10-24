// SmartFusion Contact Form with Real-time Validation
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Form elements
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const company = document.getElementById('company');
    const website = document.getElementById('website');
    const service = document.getElementById('service');
    const budget = document.getElementById('budget');
    const timeline = document.getElementById('timeline');
    const message = document.getElementById('message');
    const newsletter = document.getElementById('newsletter');
    const privacy = document.getElementById('privacy');
    
    // Real-time validation for all fields
    const fields = [
        { element: firstName, rules: ['required', 'minLength:2', 'name'] },
        { element: lastName, rules: ['required', 'minLength:2', 'name'] },
        { element: email, rules: ['required', 'email'] },
        { element: phone, rules: ['required', 'phone'] },
        { element: company, rules: ['optional'] },
        { element: website, rules: ['optional', 'url'] },
        { element: service, rules: ['required'] },
        { element: budget, rules: ['optional'] },
        { element: timeline, rules: ['optional'] },
        { element: message, rules: ['required', 'minLength:10'] },
        { element: privacy, rules: ['required'] }
    ];
    
    // Add event listeners for real-time validation
    fields.forEach(field => {
        if (field.element) {
            field.element.addEventListener('input', () => validateField(field.element, field.rules));
            field.element.addEventListener('blur', () => validateField(field.element, field.rules));
        }
    });
    
    // Phone number formatting
    if (phone) {
        phone.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 10) {
                    value = value.replace(/(\d{5})(\d{5})/, '$1 $2');
                } else if (value.length <= 12) {
                    value = value.replace(/(\d{2})(\d{5})(\d{5})/, '+$1 $2 $3');
                }
            }
            this.value = value;
        });
    }
    
    // Website URL formatting
    if (website) {
        website.addEventListener('blur', function() {
            let value = this.value.trim();
            if (value && !value.startsWith('http://') && !value.startsWith('https://')) {
                this.value = 'https://' + value;
            }
        });
    }
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        fields.forEach(field => {
            if (field.element && !validateField(field.element, field.rules)) {
                isValid = false;
            }
        });
        
        if (isValid) {
            submitForm();
        } else {
            showNotification('Please correct the errors and try again.', 'error');
            // Scroll to first error
            const firstError = contactForm.querySelector('.is-invalid');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
    
    // Validation function
    function validateField(element, rules) {
        const value = element.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required validation
        if (rules.includes('required') && !value) {
            isValid = false;
            errorMessage = `${getFieldName(element)} is required.`;
        }
        
        // Email validation
        if (rules.includes('email') && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }
        
        // Phone validation
        if (rules.includes('phone') && value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number.';
            }
        }
        
        // URL validation
        if (rules.includes('url') && value) {
            try {
                new URL(value);
            } catch {
                isValid = false;
                errorMessage = 'Please enter a valid URL.';
            }
        }
        
        // Name validation
        if (rules.includes('name') && value) {
            const nameRegex = /^[a-zA-Z\s]+$/;
            if (!nameRegex.test(value)) {
                isValid = false;
                errorMessage = 'Name can only contain letters and spaces.';
            }
        }
        
        // Minimum length validation
        const minLengthRule = rules.find(rule => rule.startsWith('minLength:'));
        if (minLengthRule && value) {
            const minLength = parseInt(minLengthRule.split(':')[1]);
            if (value.length < minLength) {
                isValid = false;
                errorMessage = `${getFieldName(element)} must be at least ${minLength} characters long.`;
            }
        }
        
        // Update field appearance
        updateFieldValidation(element, isValid, errorMessage);
        
        return isValid;
    }
    
    // Update field validation appearance
    function updateFieldValidation(element, isValid, errorMessage) {
        // Remove existing validation classes
        element.classList.remove('is-valid', 'is-invalid');
        
        // Remove existing feedback
        const existingFeedback = element.parentNode.querySelector('.valid-feedback, .invalid-feedback');
        if (existingFeedback) {
            existingFeedback.remove();
        }
        
        if (isValid) {
            element.classList.add('is-valid');
            if (errorMessage) {
                const validFeedback = document.createElement('div');
                validFeedback.className = 'valid-feedback';
                validFeedback.textContent = 'Looks good!';
                element.parentNode.appendChild(validFeedback);
            }
        } else {
            element.classList.add('is-invalid');
            if (errorMessage) {
                const invalidFeedback = document.createElement('div');
                invalidFeedback.className = 'invalid-feedback';
                invalidFeedback.textContent = errorMessage;
                element.parentNode.appendChild(invalidFeedback);
            }
        }
    }
    
    // Get field name for error messages
    function getFieldName(element) {
        const label = element.parentNode.querySelector('label');
        if (label) {
            return label.textContent.replace('*', '').trim();
        }
        return element.name || 'This field';
    }
    
    // Form submission function
    function submitForm() {
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Show success message
            showNotification('Thank you! Your message has been sent successfully. We will get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Remove validation classes
            fields.forEach(field => {
                if (field.element) {
                    field.element.classList.remove('is-valid', 'is-invalid');
                    const feedback = field.element.parentNode.querySelector('.valid-feedback, .invalid-feedback');
                    if (feedback) {
                        feedback.remove();
                    }
                }
            });
            
            // Scroll to top of form
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
        }, 2000);
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas fa-${getNotificationIcon(type)} me-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '400px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
        });
        
        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            info: '#17a2b8',
            warning: '#ffc107'
        };
        notification.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    // Get notification icon based on type
    function getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            info: 'info-circle',
            warning: 'exclamation-triangle'
        };
        return icons[type] || 'info-circle';
    }
    
    // Character counter for message field
    if (message) {
        const charCounter = document.createElement('div');
        charCounter.className = 'text-muted text-end mt-1';
        charCounter.style.fontSize = '0.875rem';
        message.parentNode.appendChild(charCounter);
        
        function updateCharCounter() {
            const length = message.value.length;
            const maxLength = 1000;
            charCounter.textContent = `${length}/${maxLength} characters`;
            
            if (length > maxLength * 0.9) {
                charCounter.style.color = '#dc3545';
            } else if (length > maxLength * 0.7) {
                charCounter.style.color = '#ffc107';
            } else {
                charCounter.style.color = '#6c757d';
            }
        }
        
        message.addEventListener('input', updateCharCounter);
        updateCharCounter();
    }
    
    // Auto-save form data to localStorage
    const formData = {};
    fields.forEach(field => {
        if (field.element && field.element.type !== 'checkbox') {
            // Load saved data
            const savedValue = localStorage.getItem(`contactForm_${field.element.name}`);
            if (savedValue) {
                field.element.value = savedValue;
            }
            
            // Save data on input
            field.element.addEventListener('input', () => {
                localStorage.setItem(`contactForm_${field.element.name}`, field.element.value);
            });
        }
    });
    
    // Clear saved data on successful submission
    contactForm.addEventListener('submit', function() {
        fields.forEach(field => {
            if (field.element) {
                localStorage.removeItem(`contactForm_${field.element.name}`);
            }
        });
    });
    
    console.log('Contact form with real-time validation initialized!');
});
