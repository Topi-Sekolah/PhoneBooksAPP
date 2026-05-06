import { API_CONFIG } from '../config';

// API Base URL
const API_BASE_URL = `${API_CONFIG.BASE_URL}/api/phonebooks`;

export const phonebookService = {
  // Get all phonebooks
  getAllPhonebooks: async () => {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch phonebooks');
      return await response.json();
    } catch (error) {
      console.error('Error fetching phonebooks:', error);
      throw error;
    }
  },

  // Get phonebook by ID
  getPhonebookById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) throw new Error('Failed to fetch phonebook');
      return await response.json();
    } catch (error) {
      console.error('Error fetching phonebook:', error);
      throw error;
    }
  },

  // Create new phonebook
  createPhonebook: async (phonebook) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(phonebook),
      });
      if (!response.ok) throw new Error('Failed to create phonebook');
      return await response.json();
    } catch (error) {
      console.error('Error creating phonebook:', error);
      throw error;
    }
  },

  // Update phonebook
  updatePhonebook: async (id, phonebook) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(phonebook),
      });
      if (!response.ok) throw new Error('Failed to update phonebook');
      return await response.json();
    } catch (error) {
      console.error('Error updating phonebook:', error);
      throw error;
    }
  },

  // Delete phonebook
  deletePhonebook: async (id) => {
    try {
      console.log('Calling DELETE API for ID:', id);
      console.log('URL:', `${API_BASE_URL}/${id}`);
      
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      
      console.log('Delete response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Delete failed:', errorText);
        throw new Error(`Failed to delete phonebook: ${response.status}`);
      }
      
      console.log('Delete successful');
      return true;
    } catch (error) {
      console.error('Error deleting phonebook:', error);
      throw error;
    }
  },
};
