import { type Item, type ItemFormData } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export async function getItems(signal?: AbortSignal): Promise<Item[]> {
  const response = await fetch(`${API_BASE_URL}/items`, { signal });
  
  if (!response.ok) {
    throw new Error('Ошибка при получении объявлений');
  }
  
  return response.json();
}

export async function getItemById(id: number, signal?: AbortSignal): Promise<Item> {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, { signal });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Объявление не найдено');
    }
    throw new Error('Ошибка при получении объявления');
  }
  
  return response.json();
}

export async function createItem(data: ItemFormData): Promise<Item> {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Ошибка при создании объявления');
  }
  
  return response.json();
}

export async function updateItem(id: number, data: ItemFormData): Promise<Item> {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json', 
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Объявление не найдено');
    }
    throw new Error('Ошибка при обновлении объявления');
  }
  
  return response.json();
}

export async function deleteItem(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Объявление не найдено');
    }
    throw new Error('Ошибка при удалении объявления');
  }
}

