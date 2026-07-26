console.log("js successfully loaded");

document.querySelector('#work-experience').addEventListener('click', (e) => {
	const line = e.target.closest('.topic-line');
	if (!line) {
		return;
	}
	line.parentElement.toggleAttribute('open');
})
