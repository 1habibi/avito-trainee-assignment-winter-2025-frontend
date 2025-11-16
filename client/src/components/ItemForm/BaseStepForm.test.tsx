import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm, FormProvider } from 'react-hook-form';
import { BaseStepForm } from './BaseStepForm';
import type { ItemFormData } from '@/types';

function TestWrapper() {
  const form = useForm<ItemFormData>({
    defaultValues: {
      name: '',
      description: '',
      location: '',
      image: '',
      type: undefined,
    },
  });

  return (
    <FormProvider {...form}>
      <BaseStepForm form={form} />
    </FormProvider>
  );
}

describe('BaseStepForm', () => {
  it('должна рендерить все обязательные поля', () => {
    render(<TestWrapper />);

    expect(screen.getByLabelText(/Название/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Описание/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Локация/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Категория объявления/i)).toBeInTheDocument();
  });

  it('должна показывать звездочки для обязательных полей', () => {
    const { container } = render(<TestWrapper />);

    const requiredMarkers = container.querySelectorAll('.text-red-500');
    expect(requiredMarkers.length).toBeGreaterThan(0);
  });

  it('должна позволять вводить текст в поля', async () => {
    const user = userEvent.setup();
    
    render(<TestWrapper />);

    const nameInput = screen.getByPlaceholderText(/Например: Квартира в центре/i);
    await user.type(nameInput, 'Тестовое название');
    
    expect(nameInput).toHaveValue('Тестовое название');
  });

  it('должна показывать поле для фото как необязательное', () => {
    render(<TestWrapper />);

    const photoLabel = screen.getByText(/Фото \(URL\)/i);
    expect(photoLabel).toBeInTheDocument();
    expect(photoLabel.querySelector('.text-red-500')).not.toBeInTheDocument();
  });
});

