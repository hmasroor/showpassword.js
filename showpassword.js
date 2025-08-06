/*
    showpassword.js
    A simple vanilla JS file to add a show/hide(eye-icon) toggle button for all HTML inputs with type="password".
    by Hossein Masroor (https://webenda.com)
*/

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll("input[type='password']").forEach(passwordInput => {
        // Skip input if already wrapped with password-wrapper class
        if (passwordInput.parentElement.classList.contains('password-wrapper')) return;

        // Detect input current computed styles
        const inputStyles = getComputedStyle(passwordInput);

        // Detect text direction
        const isRTL = inputStyles.direction === 'rtl';

        // Color for fill attribute of eye svg
        const eyeColor = 'black';

        // Eye icon paddings from input in px
        const eyePadding = 30;
        const inputPadding = parseFloat(inputStyles.paddingInlineEnd);

        // Create password-wrapper wrapper
        const wrapper = document.createElement('span');
        wrapper.className = 'password-wrapper';
        wrapper.style.cssText = `
            position: relative;
            display: inline-flex;
            align-items: center;
            flex-direction: ${isRTL ? 'row' : 'row-reverse'};
        `;

        // Insert wrapper and move input inside
        passwordInput.parentElement.insertBefore(wrapper, passwordInput);
        wrapper.appendChild(passwordInput);

        // Force a fixed width for input and wrapper based on current input width
        passwordInput.style.width = inputStyles.width;
        wrapper.style.width = inputStyles.width;

        // Adjust input padding to make space for icon
        if (inputPadding < eyePadding) {
            passwordInput.style.setProperty('padding-inline-end', eyePadding + 'px');
        }

        // Create icon container
        const iconWrapper = document.createElement('span');
        iconWrapper.tabIndex = 0;
        iconWrapper.style.cssText = `
            position: absolute;
            ${isRTL ? 'left' : 'right'}: 8px;
            top: 50%;
            transform: translateY(-50%);
            display: inline-flex;
            align-items: center;
            cursor: pointer;
            z-index: 10;
        `;

        // Make icon keyboard-accessible
        iconWrapper.setAttribute('tabindex', '0');
        iconWrapper.setAttribute('role', 'button');
        iconWrapper.setAttribute('aria-label', 'Show/hide password');

        // Create eye icon (hidden state)
        const eye = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        eye.setAttribute('width', '20');
        eye.setAttribute('height', '20');
        eye.setAttribute('viewBox', '0 0 640 640');
        eye.setAttribute('fill', eyeColor);
        eye.style.display = 'none';
        eye.innerHTML = `
            <path d="M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z"/>
        `;

        // Create eye slash icon (visible state)
        const eyeSlash = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        eyeSlash.setAttribute('width', '20');
        eyeSlash.setAttribute('height', '20');
        eyeSlash.setAttribute('viewBox', '0 0 640 640');
        eyeSlash.setAttribute('fill', eyeColor);
        eyeSlash.style.display = 'none';
        eyeSlash.innerHTML = `
            <path d="M73 39.1C63.6 29.7 48.4 29.7 39.1 39.1C29.8 48.5 29.7 63.7 39 73.1L567 601.1C576.4 610.5 591.6 610.5 600.9 601.1C610.2 591.7 610.3 576.5 600.9 567.2L504.5 470.8C507.2 468.4 509.9 466 512.5 463.6C559.3 420.1 590.6 368.2 605.5 332.5C608.8 324.6 608.8 315.8 605.5 307.9C590.6 272.2 559.3 220.2 512.5 176.8C465.4 133.1 400.7 96.2 319.9 96.2C263.1 96.2 214.3 114.4 173.9 140.4L73 39.1zM236.5 202.7C260 185.9 288.9 176 320 176C399.5 176 464 240.5 464 320C464 351.1 454.1 379.9 437.3 403.5L402.6 368.8C415.3 347.4 419.6 321.1 412.7 295.1C399 243.9 346.3 213.5 295.1 227.2C286.5 229.5 278.4 232.9 271.1 237.2L236.4 202.5zM357.3 459.1C345.4 462.3 332.9 464 320 464C240.5 464 176 399.5 176 320C176 307.1 177.7 294.6 180.9 282.7L101.4 203.2C68.8 240 46.4 279 34.5 307.7C31.2 315.6 31.2 324.4 34.5 332.3C49.4 368 80.7 420 127.5 463.4C174.6 507.1 239.3 544 320.1 544C357.4 544 391.3 536.1 421.6 523.4L357.4 459.2z"/>
        `;

        // Add icons
        iconWrapper.appendChild(eye);
        iconWrapper.appendChild(eyeSlash);
        wrapper.appendChild(iconWrapper);

        // Toggle password visibility
        iconWrapper.addEventListener('click', () => {
            const isHidden = passwordInput.type === 'password';
            passwordInput.type = isHidden ? 'text' : 'password';
            eye.style.display = isHidden ? 'none' : 'inline';
            eyeSlash.style.display = isHidden ? 'inline' : 'none';
        });

        // Keyboard support
        iconWrapper.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });

        // Show icon when input is focused
        const showIcon = () => {
            if (passwordInput.type === 'password') {
                eye.style.display = 'inline';
                eyeSlash.style.display = 'none';
            } else {
                eye.style.display = 'none';
                eyeSlash.style.display = 'inline';
            }
            if (inputPadding < eyePadding) {
                passwordInput.style.setProperty('padding-inline-end', eyePadding + 'px');
            }
        };

        // Hide icon when input and icon lose focus
        const hideIcon = () => {
            setTimeout(() => {
                if (
                    document.activeElement !== passwordInput &&
                    document.activeElement !== iconWrapper
                ) {
                    eye.style.display = 'none';
                    eyeSlash.style.display = 'none';
                    passwordInput.style.setProperty('padding-inline-end', inputPadding + 'px');
                }
            }, 100);
        };

        // Show/hide on focus and losing focus
        passwordInput.addEventListener('focus', showIcon);
        passwordInput.addEventListener('blur', hideIcon);
        iconWrapper.addEventListener('focus', showIcon);
        iconWrapper.addEventListener('blur', hideIcon);

        // Show/hide on mouse enter/leave input
        wrapper.addEventListener('mouseenter', showIcon);
        wrapper.addEventListener('mouseleave', hideIcon);
    });
});