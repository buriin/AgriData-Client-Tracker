
const API_URL = 'http://localhost:5000/api/clients';

// Get all clients
export const getClients = async () => {
    const response = await fetch(API_URL);
    return response.json();
};

// Get one client by id
export const getClientById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    return response.json();
};

// Add a new client
export const AddClient = async (client) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(client)
    });
    return response.json();
};

// Delete a client
export const DeleteClient = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    return response.json();
};
