// ===========================
// PROJECT MANAGEMENT
// ===========================

// Load projects from JSON file
let allProjects = [];

document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
    loadProjectDetails();
});

function loadProjects() {
    // Determine the correct path based on current location
    const currentPath = window.location.pathname;
    const projectsPath = currentPath.includes('/projects/') 
        ? '../assets/projects.json' 
        : 'assets/projects.json';
    
    fetch(projectsPath)
        .then(response => response.json())
        .then(data => {
            allProjects = data;
            renderProjects();
        })
        .catch(error => console.error('Error loading projects:', error));
}

function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return; // Not on home page
    
    projectsGrid.innerHTML = allProjects.map(project => `
        <div class="project-card" onclick="goToProject('${project.id}')">
            <h4>${project.name}</h4>
            <p>${project.date}</p>
            <p>${project.description}</p>
            <button class="btn btn-primary" style="margin-top: auto;">View Project →</button>
        </div>
    `).join('');
}

function goToProject(projectId) {
    window.location.href = `projects/project.html?id=${projectId}`;
}

function loadProjectDetails() {
    const projectId = new URLSearchParams(window.location.search).get('id');
    if (!projectId) return;

    // Find project in allProjects array, with retry logic
    const findProject = () => {
        if (allProjects.length > 0) {
            const project = allProjects.find(p => p.id === projectId);
            if (project) {
                displayProjectDetails(project);
            } else {
                console.warn('Project with id ' + projectId + ' not found');
            }
        } else {
            // Wait for projects to load and try again
            setTimeout(findProject, 100);
        }
    };
    
    findProject();
}

function displayProjectDetails(project) {
    document.title = project.name + ' - My Portfolio';
    document.getElementById('projectTitle').textContent = project.name + ' - My Portfolio';
    document.getElementById('projectName').textContent = project.name;
    document.getElementById('projectDate').textContent = project.date || 'Project Date';
    document.getElementById('projectOverview').textContent = project.overview || 'No overview provided.';
    
    // Design Process - now as bullet points and images
    if (project.designProcess) {
        if (Array.isArray(project.designProcess)) {
            // Determine the correct path prefix based on current location
            const currentPath = window.location.pathname;
            const pathPrefix = currentPath.includes('/projects/') ? '../' : '';
            
            let processHTML = '<div class="design-process-content">';
            let listItems = [];
            
            project.designProcess.forEach((item) => {
                if (typeof item === 'string') {
                    listItems.push(`<li>${item}</li>`);
                } else if (item.type === 'text') {
                    listItems.push(`<li>${item.content}</li>`);
                } else if (item.type === 'image') {
                    // Close the list if we have items, add the image, then continue
                    if (listItems.length > 0) {
                        processHTML += '<ul>' + listItems.join('') + '</ul>';
                        listItems = [];
                    }
                    const imagePath = pathPrefix + item.src;
                    processHTML += `<div class="design-process-image"><img src="${imagePath}" alt="${item.alt}" style="max-width: 300px; height: auto; border-radius: 8px; margin: 1.5rem 0;"></div>`;
                }
            });
            
            // Close any remaining list
            if (listItems.length > 0) {
                processHTML += '<ul>' + listItems.join('') + '</ul>';
            }
            processHTML += '</div>';
            
            document.getElementById('projectDesignProcess').innerHTML = processHTML;
        } else {
            // Fallback for old string format
            document.getElementById('projectDesignProcess').innerHTML = project.designProcess.replace(/\n/g, '<br>');
        }
    }
    
    // Features
    if (project.features && project.features.length) {
        document.getElementById('projectFeatures').innerHTML = project.features
            .map(f => `<li>${f}</li>`)
            .join('');
    }

    // Technologies
    if (project.technologies && project.technologies.length) {
        document.getElementById('projectTech').innerHTML = project.technologies
            .map(t => `<span class="tech-tag">${t}</span>`)
            .join('');
    }

    // Links
    if (project.projectLink) {
        document.getElementById('projectLinks').innerHTML = `<a href="${project.projectLink}" class="btn btn-primary" target="_blank">View Project</a>`;
    }

    // Lessons
    if (project.lessonsLearned) {
        document.getElementById('projectLessons').innerHTML = project.lessonsLearned.replace(/\n/g, '<br>');
    }
}

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
