import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import UserRegistration from './UserRegistration';

describe('UserRegistration Component - 5 Testes Unitários', () => {
  const mockOnRegistrationSuccess = jest.fn();

  beforeEach(() => {
    mockOnRegistrationSuccess.mockClear();
  });

  // Teste 1: Verificar se o nome está preenchido
  test('deve mostrar erro quando o nome estiver vazio', async () => {
    render(<UserRegistration onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const submitButton = screen.getByTestId('cadastrar-btn');
    await userEvent.click(submitButton);
    
    expect(screen.getByTestId('nome-error')).toHaveTextContent('Nome é obrigatório');
  });

  // Teste 2: Validar CPF
  test('deve validar CPF corretamente', async () => {
    render(<UserRegistration onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const cpfInput = screen.getByTestId('cpf-input');
    
    // Testar CPF inválido
    await userEvent.type(cpfInput, '123.456.789-00');
    const submitButton = screen.getByTestId('cadastrar-btn');
    await userEvent.click(submitButton);
    
    expect(screen.getByTestId('cpf-error')).toHaveTextContent('CPF inválido');
  });

  // Teste 3: Validar email
  test('deve validar email corretamente', async () => {
    render(<UserRegistration onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const emailInput = screen.getByTestId('email-input');
    
    // Testar email inválido
    await userEvent.type(emailInput, 'email-invalido');
    const submitButton = screen.getByTestId('cadastrar-btn');
    await userEvent.click(submitButton);
    
    expect(screen.getByTestId('email-error')).toHaveTextContent('Email inválido');
  });

  // Teste 4: Validar senha com critérios específicos
  test('deve validar senha com pelo menos 8 dígitos, 1 maiúscula, 1 minúscula e 1 caractere especial', async () => {
    render(<UserRegistration onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const senhaInput = screen.getByTestId('senha-input');
    
    // Testar senha que não atende aos critérios
    await userEvent.type(senhaInput, 'senha123');
    const submitButton = screen.getByTestId('cadastrar-btn');
    await userEvent.click(submitButton);
    
    expect(screen.getByTestId('senha-error')).toHaveTextContent(
      'Senha deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula e 1 caractere especial'
    );
  });

  // Teste 5: Navegação para o contador quando todos os campos são válidos
  test('deve navegar para o contador quando todos os campos são válidos', async () => {
    render(<UserRegistration onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    // Preencher todos os campos com dados válidos
    await userEvent.type(screen.getByTestId('nome-input'), 'João Silva');
    await userEvent.type(screen.getByTestId('cpf-input'), '12345678909');
    await userEvent.type(screen.getByTestId('email-input'), 'joao@exemplo.com');
    await userEvent.type(screen.getByTestId('senha-input'), 'MinhaSenh@123');
    
    const submitButton = screen.getByTestId('cadastrar-btn');
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnRegistrationSuccess).toHaveBeenCalledWith({
        nome: 'João Silva',
        cpf: '123.456.789-09',
        email: 'joao@exemplo.com',
        senha: 'MinhaSenh@123'
      });
    });
  });
});