// Страница просмотра детальной информации об объявлении
// Отображает все поля объявления в зависимости от его типа (недвижимость, авто, услуги)
import { useParams, useNavigate } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getItemById } from '@/lib/api';

export function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: item, isLoading, error } = useQuery({
    queryKey: ['item', id],
    queryFn: ({ signal }) => getItemById(Number(id), signal),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">Загрузка...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-red-500">
              Объявление не найдено
            </p>
            <div className="flex justify-center mt-4">
              <Button onClick={() => navigate('/list')}>
                Вернуться к списку
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Возвращает цвет бейджа в зависимости от типа объявления для визуального отличия категорий
  const getCategoryBadgeColor = () => {
    switch (item.type) {
      case 'Недвижимость':
        return 'bg-blue-500'; // Синий для недвижимости
      case 'Авто':
        return 'bg-green-500'; // Зеленый для автомобилей
      case 'Услуги':
        return 'bg-purple-500'; // Фиолетовый для услуг
      default:
        return 'bg-gray-500'; // Серый для неизвестных типов
    }
  };

  // Отображает специфичные поля в зависимости от типа объявления
  // Каждый тип имеет свой набор характеристик для показа
  const renderCategoryFields = () => {
    switch (item.type) {
      case 'Недвижимость':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Тип недвижимости</p>
              <p className="font-medium">{item.propertyType}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Площадь</p>
              <p className="font-medium">{item.area} кв. м</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Количество комнат</p>
              <p className="font-medium">{item.rooms}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Цена</p>
              <p className="font-medium text-lg">
                {item.price.toLocaleString('ru-RU')} ₽
              </p>
            </div>
          </div>
        );

      case 'Авто':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Марка</p>
              <p className="font-medium">{item.brand}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Модель</p>
              <p className="font-medium">{item.model}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Год выпуска</p>
              <p className="font-medium">{item.year}</p>
            </div>
            {item.mileage !== undefined && (
              <div>
                <p className="text-sm text-muted-foreground">Пробег</p>
                <p className="font-medium">
                  {item.mileage.toLocaleString('ru-RU')} км
                </p>
              </div>
            )}
          </div>
        );

      case 'Услуги':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Тип услуги</p>
              <p className="font-medium">{item.serviceType}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Опыт работы</p>
              <p className="font-medium">{item.experience} лет</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Стоимость</p>
              <p className="font-medium text-lg">
                {item.cost.toLocaleString('ru-RU')} ₽
              </p>
            </div>
            {item.workSchedule && (
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground">График работы</p>
                <p className="font-medium">{item.workSchedule}</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <div className="mb-4">
        <Button variant="outline" onClick={() => navigate('/list')}>
          ← Назад к списку
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-3xl mb-2">{item.name}</CardTitle>
              <p className="text-muted-foreground">{item.location}</p>
            </div>
            <Badge className={getCategoryBadgeColor()}>{item.type}</Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {item.image && (
            <div className="w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold mb-2">Описание</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">
              {item.description}
            </p>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold mb-4">Характеристики</h3>
            {renderCategoryFields()}
          </div>

          <Separator />

          <div className="flex gap-3">
            <Button onClick={() => navigate(`/form/${item.id}`)}>
              Редактировать объявление
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
