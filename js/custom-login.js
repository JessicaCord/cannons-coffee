const form = document.querySelector("#form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const dataObject = Object.fromEntries(formData);

    console.log({
        name: dataObject.name,
        email: dataObject.email,
        password: "******"
    });

    const message = `Welcome, ${dataObject.name}! You are logged in!`;

    document.querySelector("#message").textContent = message;

    form.hidden = true;
});