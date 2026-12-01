document.addEventListener('DOMContentLoaded', function () {
    // Actualiza el año del pie de página.
    document.querySelectorAll('.current-year').forEach(function (item) {
        item.textContent = new Date().getFullYear();
    });

    // Marca la página actual en el menú de navegación.
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.navbar .nav-link').forEach(function (link) {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // Valida el formulario de contacto.
    if (window.jQuery && $('#contactForm').length) {
        $('#contactForm').validate({
            errorClass: 'error',
            rules: {
                nombre: {
                    required: true,
                    minlength: 3
                },
                correo: {
                    required: true,
                    email: true
                },
                motivo: {
                    required: true
                },
                mensaje: {
                    required: true,
                    minlength: 10
                }
            },
            messages: {
                nombre: {
                    required: 'Escribe tu nombre.',
                    minlength: 'Ingresa al menos 3 caracteres.'
                },
                correo: {
                    required: 'Escribe tu correo.',
                    email: 'Ingresa un correo válido.'
                },
                motivo: {
                    required: 'Selecciona un motivo.'
                },
                mensaje: {
                    required: 'Escribe tu mensaje.',
                    minlength: 'El mensaje debe tener al menos 10 caracteres.'
                }
            },
            submitHandler: function (form) {
                $('#formFeedback').html(
                    '<div class="alert alert-success mb-0" role="alert">¡Gracias! Tus datos se han validado correctamente.</div>'
                );

                form.reset();
                return false;
            }
        });
    }
});
