document.addEventListener("DOMContentLoaded", function () {
	alert("Hello Professor, Welcome to Yeamin's Student Life in Japan!");
});


function createGreeting() {
	const name = document.getElementById("visitorName").value.trim();
	const result = document.getElementById("greetingResult");

	if (name === "") {
		result.textContent = "Please enter your name first.";
	} else {
		result.textContent =
			"Hello, " + name + "! Welcome to my student life in Japan!";
	}
}