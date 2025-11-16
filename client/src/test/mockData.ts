import type { Item, RealEstateItem, AutoItem, ServiceItem } from '@/types';

export const mockRealEstateItem: RealEstateItem = {
  id: 1,
  name: 'Квартира в центре',
  description: 'Просторная квартира с отличным ремонтом',
  location: 'Москва, ул. Тверская, 1',
  type: 'Недвижимость',
  propertyType: 'Квартира',
  area: 100,
  rooms: 3,
  price: 15000000,
  image: 'https://example.com/image.jpg',
};

export const mockAutoItem: AutoItem = {
  id: 2,
  name: 'Toyota Camry',
  description: 'Надежный автомобиль в отличном состоянии',
  location: 'Москва',
  type: 'Авто',
  brand: 'Toyota',
  model: 'Camry',
  year: 2020,
  mileage: 15000,
};

export const mockServiceItem: ServiceItem = {
  id: 3,
  name: 'Ремонт квартир',
  description: 'Качественный ремонт квартир под ключ',
  location: 'Москва',
  type: 'Услуги',
  serviceType: 'Ремонт',
  experience: 5,
  cost: 50000,
  workSchedule: 'Пн-Пт, 9:00-18:00',
};

export const mockItems: Item[] = [
  mockRealEstateItem,
  mockAutoItem,
  mockServiceItem,
];

