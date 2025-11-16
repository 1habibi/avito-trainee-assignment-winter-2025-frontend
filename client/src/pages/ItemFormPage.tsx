// Страница формы создания и редактирования объявлений
// Реализует многошаговую форму с валидацией, сохранением черновиков и поддержкой разных типов объявлений
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { BaseStepForm } from '@/components/ItemForm/BaseStepForm';
import { RealEstateStepForm } from '@/components/ItemForm/RealEstateStepForm';
import { AutoStepForm } from '@/components/ItemForm/AutoStepForm';
import { ServiceStepForm } from '@/components/ItemForm/ServiceStepForm';
import { baseStepSchema, realEstateStepSchema, autoStepSchema, serviceStepSchema } from '@/lib/validation';
import { createItem, updateItem, getItemById } from '@/lib/api';
import { type AutoItem, type ItemFormData, type RealEstateItem, type ServiceItem } from '@/types';
import { type UseFormReturn } from 'react-hook-form';

const DRAFT_KEY = 'item-form-draft';

export function ItemFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editForm = Boolean(id);
  const [currentStep, setCurrentStep] = useState(1);

  const { data: existingItem, isLoading } = useQuery({
    queryKey: ['item', id],
    queryFn: ({ signal }) => getItemById(Number(id), signal),
    enabled: editForm,
  });

  const form = useForm<ItemFormData>({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      description: '',
      location: '',
      image: '',
      type: undefined,
    },
  });

  const { handleSubmit, watch, reset } = form;
  const selectedType = watch('type');

  // Загрузка данных при редактировании или восстановление черновика при создании
  useEffect(() => {
    if (editForm && existingItem) {
      reset(existingItem);
    } else if (!editForm) {
      // При создании нового объявления пытаемся восстановить черновик из localStorage
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        try {
          const parsedDraft = JSON.parse(draft);
          reset(parsedDraft);
        } catch (e) {
          console.error('Ошибка при парсинге черновика:', e);
        }
      }
    }
  }, [existingItem, editForm, reset]);

  // Автосохранение черновика формы в localStorage при изменении данных
  // Только для режима создания (не редактирования)
  useEffect(() => {
    if (!editForm) {
      const subscription = watch((data) => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      });
      return () => subscription.unsubscribe(); // Очистка подписки при размонтировании
    }
  }, [watch, editForm]);

  const mutation = useMutation({
    mutationFn: (data: ItemFormData) => {
      if (editForm && id) {
        return updateItem(Number(id), data);
      }
      return createItem(data);
    },
    onSuccess: (data) => {
      if (!editForm) {
        localStorage.removeItem(DRAFT_KEY);
      }
      navigate(`/item/${data.id}`);
    },
    onError: (error) => {
      alert(`Ошибка при сохранении объявления: ${error.message}`);
    },
  });

  // Обработчик перехода на второй шаг формы
  // Выполняет валидацию первого шага и устанавливает ошибки в поля формы
  const handleNext = async () => {
    const data = form.getValues();
    const result = baseStepSchema.safeParse(data); // Валидация по схеме Zod

    if (!result.success) {
      // Преобразуем ошибки Zod в ошибки react-hook-form для отображения в UI
      result.error.issues.forEach((issue) => {
        const fieldPath = issue.path.join('.');
        if (fieldPath) {
          form.setError(fieldPath as keyof ItemFormData, {
            type: issue.code,
            message: issue.message,
          });
        }
      });
      return;
    }

    form.clearErrors(); // Очищаем предыдущие ошибки
    setCurrentStep(2); // Переходим на второй шаг
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  // Финальная отправка формы с полной валидацией
  const onSubmit = async (data: ItemFormData) => {
    const fullSchema = getFullSchema(selectedType); // Получаем схему валидации в зависимости от типа объявления
    const result = fullSchema.safeParse(data); // Полная валидация всех полей

    if (!result.success) {
      console.log('Ошибки валидации:', result.error.issues);

      // Устанавливаем ошибки в форму для отображения пользователю
      result.error.issues.forEach((issue) => {
        const fieldPath = issue.path.join('.');
        if (fieldPath) {
          form.setError(fieldPath as keyof ItemFormData, {
            type: issue.code,
            message: issue.message,
          });
        }
      });

      // Если есть ошибки первого шага и мы на втором шаге, возвращаемся на первый
      const firstStepFields = ['name', 'description', 'location', 'type'];
      const hasFirstStepErrors = result.error.issues.some(issue =>
        firstStepFields.includes(issue.path[0] as string)
      );

      if (hasFirstStepErrors && currentStep === 2) {
        setCurrentStep(1); // Автоматический возврат на первый шаг
      }

      return;
    }

    mutation.mutate(data); // Отправка данных на сервер
  };
  

  // Формирует полную схему валидации в зависимости от выбранного типа объявления
  // Объединяет базовую схему с специфичными полями для каждого типа
  const getFullSchema = (type: ItemFormData['type']) => {
    switch (type) {
      case 'Недвижимость':
        return baseStepSchema.extend(realEstateStepSchema.shape); // + площадь, комнаты, цена
      case 'Авто':
        return baseStepSchema.extend(autoStepSchema.shape); // + марка, модель, год, пробег
      case 'Услуги':
        return baseStepSchema.extend(serviceStepSchema.shape); // + тип услуги, опыт, стоимость
      default:
        return baseStepSchema; // Только базовые поля
    }
  };

  if (editForm && isLoading) {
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

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            {editForm ? 'Редактирование объявления' : 'Создание объявления'}
          </CardTitle>
          <div className="flex items-center gap-2 mt-4">
            <div
              className={`h-2 flex-1 rounded ${
                currentStep >= 1 ? 'bg-primary' : 'bg-gray-200'
              }`}
            />
            <div
              className={`h-2 flex-1 rounded ${
                currentStep >= 2 ? 'bg-primary' : 'bg-gray-200'
              }`}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Шаг {currentStep} из 2
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            {currentStep === 1 && (
              <>
                <BaseStepForm form={form} />
                <Separator className="my-6" />
                <div className="flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/list')}
                  >
                    Отмена
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!selectedType}
                  >
                    Далее
                  </Button>
                </div>
              </>
            )}

            {currentStep === 2 && selectedType === 'Недвижимость' && (
              <>
                <RealEstateStepForm form={form as unknown as UseFormReturn<RealEstateItem>} />
                <Separator className="my-6" />
                <div className="flex justify-between gap-3">
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Назад
                  </Button>
                  <Button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending
                      ? 'Сохранение...'
                      : editForm
                      ? 'Сохранить изменения'
                      : 'Создать объявление'}
                  </Button>
                </div>
              </>
            )}

            {currentStep === 2 && selectedType === 'Авто' && (
              <>
                <AutoStepForm form={form as unknown as UseFormReturn<AutoItem>} />
                <Separator className="my-6" />
                <div className="flex justify-between gap-3">
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Назад
                  </Button>
                  <Button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending
                      ? 'Сохранение...'
                      : editForm
                      ? 'Сохранить изменения'
                      : 'Создать объявление'}
                  </Button>
                </div>
              </>
            )}

            {currentStep === 2 && selectedType === 'Услуги' && (
              <>
                <ServiceStepForm form={form as unknown as UseFormReturn<ServiceItem>} />
                <Separator className="my-6" />
                <div className="flex justify-between gap-3">
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Назад
                  </Button>
                  <Button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending
                      ? 'Сохранение...'
                      : editForm
                      ? 'Сохранить изменения'
                      : 'Создать объявление'}
                  </Button>
                </div>
              </>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
