import { describe, it, expect } from 'vitest';
import type { RealEstateItem, AutoItem, ServiceItem, ItemFormData } from './index';

describe('Types', () => {
  describe('RealEstateItem', () => {
    it('должна иметь все обязательные поля', () => {
      const item: RealEstateItem = {
        id: 1,
        name: 'Квартира',
        description: 'Описание',
        location: 'Москва',
        type: 'Недвижимость',
        propertyType: 'Квартира',
        area: 100,
        rooms: 3,
        price: 1000000,
      };

      expect(item.type).toBe('Недвижимость');
      expect(item.propertyType).toBeDefined();
      expect(item.area).toBeDefined();
      expect(item.rooms).toBeDefined();
      expect(item.price).toBeDefined();
    });
  });

  describe('AutoItem', () => {
    it('должна иметь все обязательные поля', () => {
      const item: AutoItem = {
        id: 1,
        name: 'Toyota',
        description: 'Описание',
        location: 'Москва',
        type: 'Авто',
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
      };

      expect(item.type).toBe('Авто');
      expect(item.brand).toBeDefined();
      expect(item.model).toBeDefined();
      expect(item.year).toBeDefined();
    });

    it('может иметь опциональный пробег', () => {
      const itemWithMileage: AutoItem = {
        id: 1,
        name: 'Toyota',
        description: 'Описание',
        location: 'Москва',
        type: 'Авто',
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
        mileage: 15000,
      };

      expect(itemWithMileage.mileage).toBe(15000);
    });
  });

  describe('ServiceItem', () => {
    it('должна иметь все обязательные поля', () => {
      const item: ServiceItem = {
        id: 1,
        name: 'Ремонт',
        description: 'Описание',
        location: 'Москва',
        type: 'Услуги',
        serviceType: 'Ремонт',
        experience: 5,
        cost: 50000,
      };

      expect(item.type).toBe('Услуги');
      expect(item.serviceType).toBeDefined();
      expect(item.experience).toBeDefined();
      expect(item.cost).toBeDefined();
    });
  });

  describe('ItemFormData', () => {
    it('должна быть Item без поля id', () => {
      // Создаем объект типа ServiceItem без id
      const serviceFormData = {
        name: 'Услуга',
        description: 'Описание',
        location: 'Москва',
        type: 'Услуги' as const,
        serviceType: 'Уборка',
        experience: 3,
        cost: 30000,
      };

      // Проверяем, что он совместим с ItemFormData
      const formData: ItemFormData = serviceFormData;

      expect(formData.type).toBe('Услуги');
      expect('id' in formData).toBe(false);
    });
  });
});

