document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form");
    const formBox = document.querySelector(".contact-form-box");

    if (form) {
        form.addEventListener("submit", (e) => {
            // 1. Evitar que la página se recargue automáticamente
            e.preventDefault();

            // 2. Obtener los datos ingresados por el vecino
            const name = document.getElementById("name").value;
            const subjectElement = document.getElementById("subject");
            const subjectText = subjectElement.options[subjectElement.selectedIndex].text;

            // 3. Cambiar el estado del botón para simular el envío
            const submitBtn = form.querySelector(".btn-submit");
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = "Enviando solicitud...";
            submitBtn.disabled = true;

            // 4. Simular respuesta del servidor tras 1.5 segundos
            setTimeout(() => {
                // Reemplazar el formulario por un mensaje visual de éxito
                formBox.innerHTML = `
                    <div style="text-align: center; padding: 20px;">
                        <div style="font-size: 50px; color: #10b981; margin-bottom: 15px;">✓</div>
                        <h3 style="color: #1e3a8a; margin-bottom: 10px;">¡Envío Exitoso!</h3>
                        <p style="color: #4b5563; font-size: 15px; margin-bottom: 20px;">
                            Muchas gracias <strong>${name}</strong>. Hemos recibido tu solicitud sobre <strong>"${subjectText}"</strong> de manera correcta.
                        </p>
                        <p style="color: #6b7280; font-size: 14px; margin-bottom: 25px;">
                            Un miembro de la Junta de Acción Comunal revisará la información y te responderá al correo registrado lo antes posible.
                        </p>
                        <button id="btn-back" style="background-color: #1e3a8a; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
                            Enviar otro mensaje
                        </button>
                    </div>
                `;

                // Botón para restablecer el formulario si el usuario quiere enviar otro mensaje
                document.getElementById("btn-back").addEventListener("click", () => {
                    location.reload(); 
                });

            }, 1500);
        });
    }
});