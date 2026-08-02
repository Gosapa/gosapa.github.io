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
document.querySelector('#projects').addEventListener('click', async (e) => {
    console.log(e.target);
    const project = e.target.closest('.project-content');
    if (!project) {
	return;
    }
    const data = await projectDataReady;
    const entry = data[project.dataset.projectId];

    if (!entry) {
	console.log("No entry found");
	return;
    }
    console.log(`${entry.title}`);
    dialog.querySelector('#dialog-title').textContent = entry.title;
    dialog.querySelector('.dialog-body').textContent = entry["description-long"];
    dialog.showModal();
})
const dialog = document.getElementById("project-dialog");
dialog.returnValue = "hello";
const dialogClose = document.getElementById("dialog-close-button");


dialogClose.addEventListener('click', () => {
    dialog.returnValue = "";
    console.log("dialog closed!");
    dialog.close();
});

dialog.addEventListener('cancel', (event) => {
    console.log(`cancel_event: (dialogue.returnValue: "${dialog.returnValue}")`);
    dialog.returnValue = "";
});

const projectDataReady = fetchProjectData();

async function fetchProjectData() {
    const response = await fetch('./project-data.json');
    if (!response.ok) {
	throw new Error("Http error");
    }
    return response.json();
}
