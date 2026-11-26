// Small wrapper so Blazor can talk to Stripe.js
window.stripePayment = (function () {
    let stripe = null;
    let elements = null;
    let paymentElement = null;

    // Tracks whether Stripe's card form finished loading successfully
    let isReady = false;
    let loadErrorMessage = null;

    return {
        // Called once when the page loads: builds and shows the card form
        init: function (publishableKey, clientSecret, containerSelector) {
            isReady = false;
            loadErrorMessage = null;

            // Safety check: Stripe.js must be loaded first (see App.razor)
            if (typeof Stripe === 'undefined') {
                loadErrorMessage = 'Stripe.js is not loaded. Check the script tag in App.razor.';
                console.error(loadErrorMessage);
                return;
            }

            // Remove an older form if init runs again (e.g. page revisited)
            if (paymentElement) {
                paymentElement.destroy();
                paymentElement = null;
            }

            stripe = Stripe(publishableKey);

            // "appearance" = your custom theme (gold on black)
            const appearance = {
                theme: 'night',
                variables: {
                    colorPrimary: '#D4A017',
                    colorBackground: '#1b1b1b',
                    colorText: '#ffffff',
                    colorTextSecondary: '#bdbdbd',
                    colorDanger: '#ff6b6b',
                    fontFamily: 'Roboto, system-ui, sans-serif',
                    borderRadius: '8px',
                    spacingUnit: '4px'
                },
                rules: {
                    '.Input': { border: '1px solid #333' },
                    '.Input:focus': { border: '1px solid #D4A017' }
                }
            };

            elements = stripe.elements({
                clientSecret: clientSecret,
                appearance: appearance
            });

            paymentElement = elements.create('payment', { layout: 'tabs' });

            // Fired when the card form is fully loaded and usable
            paymentElement.on('ready', function () {
                isReady = true;
            });

            // Fired when Stripe rejects the keys / client secret (your 400 error).
            // Look at this message in the console - it tells you what is wrong.
            paymentElement.on('loaderror', function (event) {
                loadErrorMessage =
                    (event.error && event.error.message) ||
                    'The payment form could not be loaded.';
                console.error('Stripe Payment Element load error:', event.error);
            });

            paymentElement.mount(containerSelector);
        },

        // Called when the user clicks "Pay".
        // On success Stripe redirects the browser to returnUrl.
        // If something goes wrong, we return the error text to show it.
        confirm: async function (returnUrl) {
            // Don't call Stripe if the form never loaded
            if (loadErrorMessage) {
                return 'Payment form failed to load: ' + loadErrorMessage;
            }

            if (!isReady) {
                return 'The payment form is still loading. Please wait a moment.';
            }

            try {
                const result = await stripe.confirmPayment({
                    elements: elements,
                    confirmParams: { return_url: returnUrl }
                });

                // Only reached if there was a problem (e.g. card declined)
                if (result.error) {
                    return result.error.message;
                }
                return null;
            } catch (err) {
                console.error('confirmPayment failed:', err);
                return err.message || 'Something went wrong while paying.';
            }
        }
    };
})();