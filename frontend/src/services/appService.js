const API_URL = 'http://localhost:5000/api/applications';

// Get all applications
export const getApplications = async () => {
    const response = await fetch(API_URL);
    return response.json();
};

// Get one application by id
export const getApplicationById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    return response.json();
};

// Add a new application
export const AddApplication = async (application) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(application)
    });
    return response.json();
};

// Delete an application
export const DeleteApplication = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    return response.json();
};
