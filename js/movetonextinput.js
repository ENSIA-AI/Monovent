// document.addEventListener('DOMContentLoaded', function() {
//     const codeInputs = document.querySelectorAll('.code-box');
//     const submitBtn = document.querySelector('.btn-verify');

//     // Auto-move to next input
//     codeInputs.forEach((input, index) => {
//         input.addEventListener('input', e => {
//             e.target.value = e.target.value.replace(/\D/g, '').charAt(0) || '';
//             if(input.value && index < codeInputs.length - 1) codeInputs[index + 1].focus();
//         });

//         input.addEventListener('keydown', e => {
//             if(e.key === 'Backspace' && !input.value && index > 0) codeInputs[index-1].focus();
//         });
//     });

//     // Simple submit
//     submitBtn.addEventListener('click', e => {
//         const code = Array.from(codeInputs).map(i => i.value).join('');
//         if(code.length < codeInputs.length) {
//             alert('Please enter all digits');
//             return;
//         }
//         if(!/^\d+$/.test(code)) {
//             alert('Only numbers are allowed');
//             return;
//         }
//         alert('Code submitted: ' + code);
       
//     });
// });
document.addEventListener('DOMContentLoaded', function() {
    const codeInputs = document.querySelectorAll('.code-box');
    const form = document.querySelector('.code-form');
    const resendLink = document.querySelector('.resend-link');
    const submitBtn = form.querySelector('.btn-verify');

    let countdown = 60;

    // ===== Helper functions =====
    const getFullCode = () => Array.from(codeInputs).map(i => i.value).join('');
    const isFormComplete = () => Array.from(codeInputs).every(i => i.value.length === 1);
    const isFormValid = () => Array.from(codeInputs).every(i => /^\d$/.test(i.value));

    function showMessage(message, type='error') {
        const existing = form.querySelector('.error-message, .success-message');
        if (existing) existing.remove();

        const div = document.createElement('div');
        div.className = type === 'error' ? 'error-message' : 'success-message';
        div.style.cssText = type === 'error' 
            ? 'color:#ff4444;background:#ffeaea;padding:10px;border-radius:5px;margin:10px 0;text-align:center;border:1px solid #ff4444;' 
            : 'color:#4CAF50;background:#e8f5e8;padding:10px;border-radius:5px;margin:10px 0;text-align:center;border:1px solid #4CAF50;';
        div.textContent = message;
        form.insertBefore(div, submitBtn);

        if(type === 'error'){
            codeInputs.forEach(i => i.style.animation = 'shake 0.5s ease-in-out');
            setTimeout(() => codeInputs.forEach(i => i.style.animation = ''), 500);
        }
    }

    function clearForm() {
        codeInputs.forEach(i => i.value = '');
        codeInputs[0].focus();
    }

    function simulateVerification(code) {
        submitBtn.textContent = 'Verifying...';
        submitBtn.disabled = true;
        setTimeout(() => {
            submitBtn.textContent = 'Verify';
            submitBtn.disabled = false;

            if (Math.random() > 0.3) {
                showMessage('Verification successful! Redirecting...', 'success');
                setTimeout(() => window.location.href = '../html/index.html', 2000);
            } else {
                showMessage('Invalid verification code. Please try again.');
                clearForm();
            }
        }, 1500);
    }

    function simulateResend() {
        showMessage('New verification code sent to your email!', 'success');
        clearForm();
        startResendTimer();
    }

    // ===== Input navigation & paste =====
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', e => {
            e.target.value = e.target.value.replace(/\D/g, '').charAt(0) || '';
            if (input.value && index < codeInputs.length - 1) codeInputs[index + 1].focus();
            if(isFormComplete() && isFormValid()) simulateVerification(getFullCode());
        });

        input.addEventListener('keydown', e => {
            if(e.key === 'Backspace' && !input.value && index > 0) codeInputs[index-1].focus();
            if(!/^\d$|Backspace|Delete|ArrowLeft|ArrowRight|Tab/.test(e.key)) e.preventDefault();
        });

        input.addEventListener('keyup', e => {
            if(e.key==='ArrowLeft' && index>0) codeInputs[index-1].focus();
            else if(e.key==='ArrowRight' && index<codeInputs.length-1) codeInputs[index+1].focus();
        });
    });

    codeInputs[0].addEventListener('paste', e => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g,'').slice(0,6);
        pasted.split('').forEach((v,i)=>codeInputs[i].value=v);
        codeInputs[Math.min(pasted.length,5)].focus();
        if(isFormComplete() && isFormValid()) simulateVerification(getFullCode());
    });

    // ===== Form submit =====
    form.addEventListener('submit', e => {
        e.preventDefault();
        if(!isFormComplete()) return showMessage('Please enter all 6 digits');
        if(!isFormValid()) return showMessage('Please enter numbers only');
        simulateVerification(getFullCode());
    });

    // ===== Resend timer =====
    function startResendTimer() {
        resendLink.style.pointerEvents = 'none';
        resendLink.style.opacity = '0.6';
        let timer = countdown;
        const interval = setInterval(() => {
            if(timer <= 0){
                clearInterval(interval);
                resendLink.textContent = 'Resend Code';
                resendLink.style.pointerEvents = 'auto';
                resendLink.style.opacity = '1';
            } else {
                resendLink.textContent = `Resend Code (${timer--}s)`;
            }
        }, 1000);
    }
    startResendTimer();

    resendLink.addEventListener('click', e => {
        e.preventDefault();
        if(resendLink.style.pointerEvents === 'auto') simulateResend();
    });

    // ===== Shake animation =====
    const style = document.createElement('style');
    style.textContent = `@keyframes shake {0%,100%{transform:translateX(0);}25%{transform:translateX(-5px);}75%{transform:translateX(5px);}}`;
    document.head.appendChild(style);
});
