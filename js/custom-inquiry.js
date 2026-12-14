const form = document.querySelector("#form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const dataObject = Object.fromEntries(formData);

    console.log(dataObject);

    const message = `Thank you ${dataObject.name}! We appreciate your interest in ${dataObject.interested}. Your favorite coffee flavor is ${dataObject.coffeeFlavor} and your comments are ${dataObject.comments}. We will soon contact you at ${dataObject.email} or ${dataObject.phone}.`;

    document.querySelector("#message").textContent = message;

    form.hidden = true;
});