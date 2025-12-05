const form = document.querySelector(".generate-form");
const inputField = document.querySelector(".text-input");
const imgQuantity = document.querySelector(".img-quantity");
const imageBox = document.querySelector(".generated-img");
const OPENAI_API_KEY = "API Key";

const generateImage = async (text, quantity) => {
	try {
		// send a request to OpenAI API to generate images based on user inputs
		const response = await fetch(
			"https://api.openai.com/v1/images/generations",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${OPENAI_API_KEY}`,
				},
				body: JSON.stringify({
					prompt: text,
					n: parseInt(quantity),
					size: "512x512",
					response_format: "b64_json",
				}),
			}
		);

		// check if there is a bad response
		if (!response.ok) {
			throw new Error("Failed to Generate Images! Please Try Again.");
		}
		// parse the response data
		const { data } = response.json();
		console.log(data);
	} catch (error) {
		alert(error.message);
	}
};

const handleFormSubmission = (e) => {
	e.preventDefault();

	// Get user input and image quantity values from the form
	const text = inputField.value;
	const quantity = imgQuantity.value;

	// create loading cards dynamically based on selected img quantity
	const loadingCard = Array.from(
		{ length: quantity },
		() =>
			`<div class="img-card loading">
        <img src="assets/loading.svg" alt="img" />
        <a href="#" class="download-btn">
        <img src="assets/download.svg" alt=""/>
        </a>
		</div>`
	).join("");

	// display loading cards
	imageBox.innerHTML = loadingCard;

	// call the function that generate an image
	generateImage(text, quantity);
};

form.addEventListener("submit", handleFormSubmission);
