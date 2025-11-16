import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getItems, getItemById, createItem, updateItem, deleteItem } from './api';
import type { Item, ItemFormData } from '@/types';

const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

describe('API Client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getItems', () => {
    it('должна возвращать список объявлений', async () => {
      const mockItems: Item[] = [
        {
          id: 1,
          name: 'Тест',
          description: 'Описание',
          location: 'Москва',
          type: 'Недвижимость',
          propertyType: 'Квартира',
          area: 100,
          rooms: 3,
          price: 1000000,
        },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockItems,
      } as Response);

      const result = await getItems();
      expect(result).toEqual(mockItems);
      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3000/items',
        expect.objectContaining({})
      );
    });

    it('должна выбрасывать ошибку при неудачном запросе', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(getItems()).rejects.toThrow('Ошибка при получении объявлений');
    });
  });

  describe('getItemById', () => {
    it('должна возвращать объявление по ID', async () => {
      const mockItem: Item = {
        id: 1,
        name: 'Тест',
        description: 'Описание',
        location: 'Москва',
        type: 'Авто',
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockItem,
      } as Response);

      const result = await getItemById(1);
      expect(result).toEqual(mockItem);
    });

    it('должна выбрасывать специфичную ошибку для 404', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(getItemById(999)).rejects.toThrow('Объявление не найдено');
    });
  });

  describe('createItem', () => {
    it('должна создавать новое объявление', async () => {
      const newItem = {
        name: 'Новое объявление',
        description: 'Описание нового объявления',
        location: 'Санкт-Петербург',
        type: 'Услуги' as const,
        serviceType: 'Ремонт',
        experience: 5,
        cost: 50000,
      };

      const createdItem: Item = {
        id: 1,
        name: 'Новое объявление',
        description: 'Описание нового объявления',
        location: 'Санкт-Петербург',
        type: 'Услуги',
        serviceType: 'Ремонт',
        experience: 5,
        cost: 50000,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => createdItem,
      } as Response);

      const result = await createItem(newItem);
      expect(result).toEqual(createdItem);
      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3000/items',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newItem),
        })
      );
    });

    it('должна выбрасывать ошибку при неудачном создании', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Validation error' }),
      } as Response);

      await expect(createItem({} as ItemFormData)).rejects.toThrow();
    });
  });

  describe('updateItem', () => {
    it('должна обновлять существующее объявление', async () => {
      const updatedData = {
        name: 'Обновленное объявление',
        description: 'Обновленное описание',
        location: 'Москва',
        type: 'Недвижимость' as const,
        propertyType: 'Дом',
        area: 150,
        rooms: 4,
        price: 2000000,
      };

      const updatedItem: Item = {
        id: 1,
        name: 'Обновленное объявление',
        description: 'Обновленное описание',
        location: 'Москва',
        type: 'Недвижимость',
        propertyType: 'Дом',
        area: 150,
        rooms: 4,
        price: 2000000,
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => updatedItem,
      } as Response);

      const result = await updateItem(1, updatedData);
      expect(result).toEqual(updatedItem);
    });
  });

  describe('deleteItem', () => {
    it('должна удалять объявление', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
      } as Response);

      await expect(deleteItem(1)).resolves.toBeUndefined();
      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3000/items/1',
        expect.objectContaining({ method: 'DELETE' })
      );
    });

    it('должна выбрасывать ошибку для несуществующего объявления', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response);

      await expect(deleteItem(999)).rejects.toThrow('Объявление не найдено');
    });
  });
});

