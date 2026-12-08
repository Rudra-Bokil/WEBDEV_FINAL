document.addEventListener('DOMContentLoaded', function ()
{
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    if (menuToggle && mainNav)
      {
        menuToggle.addEventListener('click', function ()
        {
            const isOpen = mainNav.classList.toggle('open');

            menuToggle.setAttribute('aria-expanded', isOpen);
        }
      );
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm)
      {
        contactForm.addEventListener('submit', function (event)
        {
            event.preventDefault();

            const formData = new FormData(contactForm);

            const firstName = formData.get('firstName');
            const lastName = formData.get('lastName');
            const email = formData.get('email');
            const date = formData.get('date') || 'Not specified';
            const query = formData.get('query');

            const subject = encodeURIComponent(
                'Website enquiry from ' + firstName + ' ' + lastName
            );

            const message = encodeURIComponent(
                'Name: ' + firstName + ' ' + lastName +
                '\nEmail: ' + email +
                '\nPreferred date: ' + date +
                '\n\nMessage: ' + query
            );

            const feedback = contactForm.querySelector('.form-feedback');

            feedback.textContent =
                'Your email app will open with your message ready to send.';

            window.location.href =
                'mailto:hello@businessname.com?subject=' + subject +
                '&body=' + message;
        }
      );
    }

    const orderForm = document.getElementById('order-form');
    if (orderForm)
      {
        const itemCheckboxes = Array.from(
            orderForm.querySelectorAll('input[name="items"]')
        );
        const selectionSummary = document.getElementById('selection-summary');

        function updateSelection()
        {
            const selectedItems = itemCheckboxes.filter(function (checkbox)
            {
                return checkbox.checked;
            });
            if (selectedItems.length > 3)
              {
                selectedItems[selectedItems.length - 1].checked = false;
                updateSelection();
                return;
            }
            selectionSummary.textContent = selectedItems.length > 0
                ? selectedItems.map(function (item)
                {
                    return item.value;
                }).join(' · ')
                : 'No items selected yet';
        }

        itemCheckboxes.forEach(function (checkbox) {
            checkbox.addEventListener('change', updateSelection);
        });

        const urlParams = new URLSearchParams(window.location.search);
        const selectedItem = urlParams.get('item');
        if (selectedItem)
          {
            const matchingItem = itemCheckboxes.find(function (checkbox)
            {
                return checkbox.value === selectedItem;
            });

            if (matchingItem)
            {
                matchingItem.checked = true;
                updateSelection();
            }
        }

        orderForm.addEventListener('submit', function (event)
        {
            event.preventDefault();
            const formData = new FormData(orderForm);
            const selectedItems = itemCheckboxes
                .filter(function (checkbox)
                {
                    return checkbox.checked;
                })
                .map(function (checkbox)
                {
                    return checkbox.value;
                });

            if (selectedItems.length === 0)
            {
                selectionSummary.textContent =
                    'Please select at least one item.';
                return;
            }

            const firstName = formData.get('firstName');
            const lastName = formData.get('lastName');
            const email = formData.get('email');
            const date = formData.get('date') || 'Not specified';
            const address = formData.get('address');

            const subject = encodeURIComponent(
                'Order enquiry - ' + selectedItems.join(', ')
            );

            const message = encodeURIComponent(
                'Name: ' + firstName + ' ' + lastName +
                '\nEmail: ' + email +
                '\nPreferred date: ' + date +
                '\nAddress: ' + address +
                '\nSelected items: ' + selectedItems.join(', ')
            );
            const feedback = orderForm.querySelector('.form-feedback');
            feedback.textContent = 'Your email app will open with your order details ready to send.';

            window.location.href =
                'mailto:hello@businessname.com?subject=' + subject +
                '&body=' + message;
        }
      );
    }

}
);