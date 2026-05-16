const API_URL = 'http://localhost:5000/api/installations';

export const getUpdates = async () => {
    const response = await fetch(API_URL);
    return response.json();
};

export const getUpdatesByClient = async (client_id) => {
    const response = await fetch(`${API_URL}/${client_id}`);
    return response.json();
};

export const addInstallation = async (installation) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(installation)
    });
    return response.json();
};

//sends PUT request with updated data
export const editInstallation = async (id, installation) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(installation)
    });
    return response.json();
};

export const deleteInstallation = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    return response.json();
};