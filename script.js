const inputField = document.querySelector(".text-input");
const imgQuantity = document.querySelector(".img-quantity");
const imageBox = document.querySelector(".generated-img");

function handleFormSubmission() {
	console.log("button clickd");

	// Get user input and image quantity values from the form
	const text = inputField.value;
	const quantity = imgQuantity.value;

	const loading = Array.from(
		{ length: quantity },
		() =>
			`<div class="img-card loading">
        <img src="assets/loading.svg" alt="img" />
        <a href="#" class="download-btn">
        <img src="assets/download.svg" alt=""/>
        </a>
		</div>`
	).join("");

	imageBox.innerHTML = loading;
}
