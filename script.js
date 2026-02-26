let jobs = [
    { id: 1, title: 'Backend Developer Intern', company: 'Google', location: 'Bangalore', exp: '0-2 Yrs', salary: 'Not Disclosed' },
    { id: 2, title: 'Frontend Developer', company: 'Microsoft', location: 'Hyderabad', exp: '1-3 Yrs', salary: '₹12-18 LPA' }
];

const postJobForm = document.getElementById('postJobForm');
const jobList = document.getElementById('jobList');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const submitJobBtn = document.getElementById('submitJobBtn');
const editJobIdInput = document.getElementById('editJobId');

function renderJobs(jobsToRender) {
    jobList.innerHTML = '';

    if (jobsToRender.length === 0) {
        jobList.innerHTML = '<p>No jobs found.</p>';
        return;
    }

    jobsToRender.forEach(job => {
        const div = document.createElement('div');
        div.className = 'job-card';
        div.innerHTML = `
            <div class="job-card-header">
                <div>
                    <h3>${job.title}</h3>
                    <p class="company">${job.company}</p>
                </div>
            </div>
            <p class="details">📍 ${job.location} | 💼 ${job.exp} | 💰 ${job.salary}</p>
            <div class="job-actions">
                <button class="apply-btn">Apply Now</button>
                <button class="edit-btn" onclick="editJob(${job.id})">Edit</button>
                <button class="delete-btn" onclick="deleteJob(${job.id})">Delete</button>
            </div>
        `;
        jobList.appendChild(div);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = editJobIdInput.value;
    const title = document.getElementById('jobTitle').value;
    const company = document.getElementById('companyName').value;
    const location = document.getElementById('jobLocation').value;
    const exp = document.getElementById('experience').value;
    const salary = document.getElementById('salary').value;

    if (id) {
        // Edit existing job
        const jobIndex = jobs.findIndex(j => j.id === parseInt(id));
        if (jobIndex > -1) {
            jobs[jobIndex] = { id: parseInt(id), title, company, location, exp, salary };
            submitJobBtn.textContent = 'Post Job';
        }
    } else {
        // Add new job
        const newJob = {
            id: Date.now(),
            title,
            company,
            location,
            exp,
            salary
        };
        jobs.unshift(newJob);
    }

    renderJobs(jobs);
    postJobForm.reset();
    editJobIdInput.value = '';
}

function editJob(id) {
    const job = jobs.find(j => j.id === id);
    if (!job) return;

    document.getElementById('editJobId').value = job.id;
    document.getElementById('jobTitle').value = job.title;
    document.getElementById('companyName').value = job.company;
    document.getElementById('jobLocation').value = job.location;
    document.getElementById('experience').value = job.exp;
    document.getElementById('salary').value = job.salary;

    submitJobBtn.textContent = 'Update Job';

    // Scroll to form
    document.querySelector('.post-job-section').scrollIntoView({ behavior: 'smooth' });
}

function deleteJob(id) {
    if (confirm('Are you sure you want to delete this job?')) {
        jobs = jobs.filter(j => j.id !== id);
        renderJobs(jobs);
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query)
    );
    renderJobs(filteredJobs);
}

postJobForm.addEventListener('submit', handleFormSubmit);
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
});
clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    renderJobs(jobs);
});

// Initial render
renderJobs(jobs);
