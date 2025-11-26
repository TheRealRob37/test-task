document.addEventListener('DOMContentLoaded', () => {
    const rangeInput = document.querySelector('.order-form__range');
    const rangeValue = document.querySelector('.order-form__range-value');

    if (rangeInput && rangeValue) {
        const updateRangeLabel = (value) => {
            rangeValue.textContent = `${value} %`;
            const percentage = value; // Assuming min is 0 and max is 100
            rangeInput.style.background = `linear-gradient(to right, #3e9cdc 0%, #3e9cdc ${percentage}%, rgba(255, 255, 255, 0.5) ${percentage}%, rgba(255, 255, 255, 0.5) 100%)`;
        };

        updateRangeLabel(rangeInput.value);
        rangeInput.addEventListener('input', (event) => {
            updateRangeLabel(event.target.value);
        });
    }

    const fileInput = document.querySelector('.order-form__file-input');
    const fileName = document.querySelector('.order-form__file-name');
    const fileText = document.querySelector('.order-form__file-text');

    if (fileInput && fileName && fileText) {
        fileInput.addEventListener('change', () => {
            if (fileInput.files && fileInput.files.length > 0) {
                const { name } = fileInput.files[0];
                fileName.textContent = name;
                fileText.textContent = 'Файл выбран';
            } else {
                fileName.textContent = 'Файл не выбран';
                fileText.textContent = 'Прикрепить файл';
            }
        });
    }

    const burger = document.querySelector('.header__burger');
    const menu = document.querySelector('.header__menu');

    if (burger && menu) {
        const closeMenu = () => {
            burger.classList.remove('is-active');
            menu.classList.remove('header__menu--open');
            burger.setAttribute('aria-expanded', 'false');
        };

        burger.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('header__menu--open');
            burger.classList.toggle('is-active', isOpen);
            burger.setAttribute('aria-expanded', String(isOpen));
        });

        menu.querySelectorAll('.header__link').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    // Custom Select Implementation
    const customSelects = document.querySelectorAll('.order-form__input--select');

    customSelects.forEach(select => {
        // Create custom select wrapper
        const wrapper = document.createElement('div');
        wrapper.classList.add('custom-select');

        // Create trigger
        const trigger = document.createElement('div');
        trigger.classList.add('custom-select__trigger');
        const selectedOption = select.options[select.selectedIndex];
        trigger.textContent = selectedOption.value === "" ? selectedOption.text : selectedOption.text;

        // Create dropdown
        const dropdown = document.createElement('div');
        dropdown.classList.add('custom-select__dropdown');

        // Create options
        Array.from(select.options).forEach(option => {
            if (option.disabled) return; // Skip placeholder if disabled

            const customOption = document.createElement('div');
            customOption.classList.add('custom-select__option');
            customOption.textContent = option.text;
            customOption.dataset.value = option.value;

            if (option.selected) {
                customOption.classList.add('selected');
            }

            customOption.addEventListener('click', () => {
                // Update native select
                select.value = option.value;
                select.dispatchEvent(new Event('change'));

                // Update trigger text
                trigger.textContent = option.text;
                trigger.classList.add('has-value');

                // Update active state
                dropdown.querySelectorAll('.custom-select__option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                customOption.classList.add('selected');

                // Close dropdown
                wrapper.classList.remove('open');
            });

            dropdown.appendChild(customOption);
        });

        wrapper.appendChild(trigger);
        wrapper.appendChild(dropdown);

        // Insert custom select after the native select
        select.parentNode.insertBefore(wrapper, select.nextSibling);

        // Hide native select visually but keep it accessible/functional
        select.style.display = 'none';

        // Toggle dropdown
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close other selects
            document.querySelectorAll('.custom-select').forEach(s => {
                if (s !== wrapper) s.classList.remove('open');
            });
            wrapper.classList.toggle('open');
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.custom-select')) {
            document.querySelectorAll('.custom-select').forEach(wrapper => {
                wrapper.classList.remove('open');
            });
        }
    });
});