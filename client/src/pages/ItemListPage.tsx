// Страница списка всех объявлений с фильтрацией и поиском
// Поддерживает фильтры по категориям, подкатегориям и поиск по названию с пагинацией
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { getItems } from '@/lib/api';
import { type AutoItem, type ItemType, type RealEstateItem, type ServiceItem } from '@/types';
import { ITEMS_PER_PAGE } from '@/lib/constants';

export function ItemListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ItemType | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const [propertyTypeFilter, setPropertyTypeFilter] = useState<string>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [serviceTypeFilter, setServiceTypeFilter] = useState<string>('all');

  const { data: items = [], isLoading, error } = useQuery({
    queryKey: ['items'],
    queryFn: ({ signal }) => getItems(signal),
  });

  // Многоуровневая фильтрация объявлений с оптимизацией через useMemo
  const filteredItems = useMemo(() => {
    let result = items;

    // Фильтр по поисковому запросу (по названию)
    if (searchQuery) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Фильтр по основной категории
    if (categoryFilter !== 'all') {
      result = result.filter((item) => item.type === categoryFilter);

      // Дополнительные фильтры для каждой категории
      if (categoryFilter === 'Недвижимость' && propertyTypeFilter !== 'all') {
        result = result.filter(
          (item) =>
            item.type === 'Недвижимость' &&
            item.propertyType === propertyTypeFilter
        );
      }

      if (categoryFilter === 'Авто' && brandFilter !== 'all') {
        result = result.filter(
          (item) => item.type === 'Авто' && item.brand === brandFilter
        );
      }

      if (categoryFilter === 'Услуги' && serviceTypeFilter !== 'all') {
        result = result.filter(
          (item) =>
            item.type === 'Услуги' && item.serviceType === serviceTypeFilter
        );
      }
    }

    return result;
  }, [items, searchQuery, categoryFilter, propertyTypeFilter, brandFilter, serviceTypeFilter]);

  // Расчет пагинации на основе отфильтрованных данных
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredItems, currentPage]);

  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  // Формирование списков уникальных значений для выпадающих списков фильтров
  // Используем Set для автоматического удаления дубликатов
  const uniquePropertyTypes = useMemo(() => {
    const types = items
      .filter((item) => item.type === 'Недвижимость')
      .map((item) => (item as RealEstateItem).propertyType);
    return Array.from(new Set(types));
  }, [items]);

  const uniqueBrands = useMemo(() => {
    const brands = items
      .filter((item) => item.type === 'Авто')
      .map((item) => (item as AutoItem).brand);
    return Array.from(new Set(brands));
  }, [items]);

  const uniqueServiceTypes = useMemo(() => {
    const types = items
      .filter((item) => item.type === 'Услуги')
      .map((item) => (item as ServiceItem).serviceType);
    return Array.from(new Set(types));
  }, [items]);

  const getCategoryBadgeColor = (type: ItemType) => {
    switch (type) {
      case 'Недвижимость':
        return 'bg-blue-500';
      case 'Авто':
        return 'bg-green-500';
      case 'Услуги':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-red-500">
              Ошибка загрузки объявлений
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Список объявлений</h1>
        <Button onClick={() => navigate('/form')}>Разместить объявление</Button>
      </div>
      <Card className="mb-6">
        <CardContent>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Поиск по названию</Label>
              <Input
                id="search"
                placeholder="Введите название..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  handleFilterChange();
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Категория</Label>
              <Select
                value={categoryFilter}
                onValueChange={(value) => {
                  setCategoryFilter(value as ItemType | 'all');
                  setPropertyTypeFilter('all');
                  setBrandFilter('all');
                  setServiceTypeFilter('all');
                  handleFilterChange();
                }}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Все категории" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все категории</SelectItem>
                  <SelectItem value="Недвижимость">Недвижимость</SelectItem>
                  <SelectItem value="Авто">Авто</SelectItem>
                  <SelectItem value="Услуги">Услуги</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {categoryFilter === 'Недвижимость' && uniquePropertyTypes.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="propertyType">Тип недвижимости</Label>
                <Select
                  value={propertyTypeFilter}
                  onValueChange={(value) => {
                    setPropertyTypeFilter(value);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger id="propertyType">
                    <SelectValue placeholder="Все типы" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    {uniquePropertyTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {categoryFilter === 'Авто' && uniqueBrands.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="brand">Марка</Label>
                <Select
                  value={brandFilter}
                  onValueChange={(value) => {
                    setBrandFilter(value);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger id="brand">
                    <SelectValue placeholder="Все марки" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все марки</SelectItem>
                    {uniqueBrands.map((brand) => (
                      <SelectItem key={brand} value={brand}>
                        {brand}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {categoryFilter === 'Услуги' && uniqueServiceTypes.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="serviceType">Тип услуги</Label>
                <Select
                  value={serviceTypeFilter}
                  onValueChange={(value) => {
                    setServiceTypeFilter(value);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger id="serviceType">
                    <SelectValue placeholder="Все типы" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    {uniqueServiceTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">Загрузка...</p>
          </CardContent>
        </Card>
      ) : paginatedItems.length === 0 ? (
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">
              Объявления не найдены
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {paginatedItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="w-48 h-36 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        Нет фото
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{item.name}</h3>
                      <Badge className={getCategoryBadgeColor(item.type)}>
                        {item.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-2">
                      {item.location}
                    </p>
                    <p className="text-sm line-clamp-2 mb-4">
                      {item.description}
                    </p>
                    <Button onClick={() => navigate(`/item/${item.id}`)}>
                      Открыть
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Назад
          </Button>
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Вперед
          </Button>
        </div>
      )}
    </div>
  );
}
