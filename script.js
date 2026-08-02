console.log("js successfully loaded");

// Expand work experience descriptions
document.querySelector('#work-experience').addEventListener('click', (e) => {
    const line = e.target.closest('.topic-line');
    if (!line) {
	return;
    }
    line.parentElement.toggleAttribute('open');
});

// Dialog related codes
document.querySelector('#projects').addEventListener('click', (e) => {
    const project = e.target.closest('.project-content');
    if (!project) {
	return;
    }
    dialog.showModal();
})
const dialog = document.getElementById("project-dialog");
dialog.returnValue = "hello";
const dialogClose = document.getElementById("close-button");


dialogClose.addEventListener('click', () => {
    dialog.returnValue = "";
    console.log("dialog closed!");
    dialog.close();
});

dialog.addEventListener('cancel', (event) => {
    console.log(`cancel_event: (dialogue.returnValue: "${dialog.returnValue}")`);
    dialog.returnValue = "";
});

fetchProjectData();
async function fetchProjectData() {
    try {
	const response = await fetch('./project-data.json');
	if (!response.ok) {
	    throw new Error("Http error");
	}
	const data = await response.json();
	console.log(data);
    } catch (error) {
	console.error("Could not load json.", error);
    }
}
