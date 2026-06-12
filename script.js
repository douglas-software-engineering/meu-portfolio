
document.addEventListener("DOMContentLoaded", function () {
    
    // --- REQUISITO: Menu de Navegação Funcional (Mobile) ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
    }

    // --- REQUISITO: Efeito Interativo 1 (Destaque nos Cards de Projetos) ---
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach(card => {
        card.addEventListener("mouseenter", function () {
            this.classList.add("highlight");
        });
        card.addEventListener("mouseleave", function () {
            this.classList.remove("highlight");
        });
    });

    // --- REQUISITO: Efeito Interativo 2 (Mudança dinâmica no Footer baseado no horário) ---
    const footerP = document.querySelector("footer p");
    if (footerP) {
        const horaAtual = new Date().getHours();
        let saudacao = "";
        if (horaAtual >= 5 && horaAtual < 12) saudacao = "☀️ Bons estudos nesta manhã!";
        else if (horaAtual >= 12 && horaAtual < 18) saudacao = "🌤️ Produtividade nesta tarde!";
        else saudacao = "🌙 Foco nos códigos esta noite!";
        
        footerP.innerHTML += ` | <span style="color: #00adb5">${saudacao}</span>`;
    }

    // --- REQUISITO: Formulário com Validação via JavaScript ---
    const contactForm = document.getElementById("contactForm");
    
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Impede o envio padrão para tratar a validação
            
            // Elementos de Entrada
            const nameInput = document.getElementById("name");
            const emailInput = document.getElementById("email");
            const messageInput = document.getElementById("message");

            // Elementos de Erro
            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");
            const formSuccess = document.getElementById("formSuccess");

            let isValid = true;

            // Validação do Nome (Mínimo de 3 caracteres)
            if (nameInput.value.trim().length < 3) {
                nameError.textContent = "Por favor, digite seu nome completo (mínimo 3 caracteres).";
                nameInput.classList.add("invalid");
                isValid = false;
            } else {
                nameError.textContent = "";
                nameInput.classList.remove("invalid");
            }

            // Validação do E-mail (Regex padrão)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = "Insira um endereço de e-mail válido.";
                emailInput.classList.add("invalid");
                isValid = false;
            } else {
                emailError.textContent = "";
                emailInput.classList.remove("invalid");
            }

            // Validação da Mensagem (Não pode ser vazia)
            if (messageInput.value.trim() === "") {
                messageError.textContent = "O campo de mensagem não pode estar vazio.";
                messageInput.classList.add("invalid");
                isValid = false;
            } else {
                messageError.textContent = "";
                messageInput.classList.remove("invalid");
            }

            // Se tudo for válido, exibe caixa de sucesso
            if (isValid) {
                formSuccess.textContent = `Obrigado, ${nameInput.value.split(" ")[0]}! Sua mensagem foi simulada com sucesso.`;
                formSuccess.style.display = "block";
                contactForm.reset(); // Limpa o formulário
                
                // Esconde a mensagem de sucesso após 5 segundos
                setTimeout(() => {
                    formSuccess.style.display = "none";
                }, 5000);
            }
        });
    }
});