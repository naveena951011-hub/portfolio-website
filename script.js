const apiBase = '/api';

function showMessage() {
    const formMessage = document.getElementById('form-message');
    formMessage.className = 'message success';
    formMessage.textContent = 'Hello! Thanks for visiting my portfolio.';
    formMessage.style.display = 'block';
}

function showNotification(type, text) {
    const messageEl = document.getElementById('form-message');
    if (!messageEl) return;
    messageEl.className = `message ${type}`;
    messageEl.textContent = text;
    messageEl.style.display = 'block';
}

function clearNotification() {
    const messageEl = document.getElementById('form-message');
    if (!messageEl) return;
    messageEl.style.display = 'none';
}

async function loadProjects() {
    const projectList = document.getElementById('project-list');
    if (!projectList) return;

    try {
        const response = await fetch(`${apiBase}/projects`);
        const projects = await response.json();

        if (!Array.isArray(projects) || projects.length === 0) {
            projectList.innerHTML = '<p>No saved projects yet. Add one through the form below.</p>';
            return;
        }

        projectList.innerHTML = projects.map(project => `
            <article class="project-card">
                ${project.image ? `<img src="${project.image}" alt="${project.title}" class="project-image">` : '<img src="images/placeholder.svg" alt="Project placeholder" class="project-image">'}
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <small>${project.technology}</small>
            </article>
        `).join('');
    } catch (error) {
        projectList.innerHTML = '<p>Unable to load saved projects right now.</p>';
        console.error('Load projects error:', error);
    }
}

async function submitProject(event) {
    event.preventDefault();
    clearNotification();

    const titleInput = document.getElementById('title');
    const descriptionInput = document.getElementById('description');
    const technologyInput = document.getElementById('technology');

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const technology = technologyInput.value.trim();

    if (!title || !description || !technology) {
        showNotification('error', 'Please complete all fields before submitting.');
        return;
    }

    try {
        const response = await fetch(`${apiBase}/add-project`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description, technology })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Unable to save project');
        }

        showNotification('success', result.message || 'Project added successfully.');
        titleInput.value = '';
        descriptionInput.value = '';
        technologyInput.value = '';
        loadProjects();
    } catch (error) {
        showNotification('error', 'Error saving project: ' + error.message);
        console.error('Submit project error:', error);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('project-form');
    if (form) form.addEventListener('submit', submitProject);
    loadProjects();
});
