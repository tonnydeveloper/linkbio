const copyButton = document.querySelector(".domain-pill");
const emailCard = document.querySelector("#copy-email");

if(copyButton){
    const label = copyButton.querySelector("span");
    const icon = copyButton.querySelector("i");
    const originalText = label.textContent;

    copyButton.addEventListener("click", async () => {
        const urlToCopy = window.location.href;

        try{
            await navigator.clipboard.writeText(urlToCopy);
            label.textContent = "Copiado!";
            icon.classList.replace("fa-regular", "fa-solid");
            icon.classList.replace("fa-copy", "fa-check");
            copyButton.classList.add("copied");

             setTimeout(() => {
                label.textContent = originalText;
                icon.classList.replace("fa-solid", "fa-regular");
                icon.classList.replace("fa-check", "fa-copy");
                copyButton.classList.remove("copied");
            }, 2000);
        } catch (err){
            console.error("Erro ao copiar o link: ", err);
        }
    })
}

if (emailCard) {
    const email = emailCard.dataset.email;
    const subtitle = emailCard.querySelector("small");
    const icon = emailCard.querySelector(".arrow");
    const originalSubtitle = subtitle.textContent;

    emailCard.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(email);
            subtitle.textContent = "E-mail copiado!";
            icon.classList.replace("fa-regular", "fa-solid");
            icon.classList.replace("fa-copy", "fa-check");

            console.log(email)

            setTimeout(() => {
                subtitle.textContent = originalSubtitle;
                icon.classList.replace("fa-solid", "fa-regular");
                icon.classList.replace("fa-check", "fa-copy");
            }, 2000);
        } catch (err) {
            console.error("Erro ao copiar e-mail:", err);
        }
    });
}