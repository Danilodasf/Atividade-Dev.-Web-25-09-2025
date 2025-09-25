import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormPage from './FormPage';

describe('FormPage Component - 5 Testes Unitários', () => {
  const mockOnRegistrationSuccess = jest.fn();

  beforeEach(() => {
    mockOnRegistrationSuccess.mockClear();
  });

  // 1. Teste de validação do nome
  test('deve mostrar erro quando nome estiver vazio', async () => {
    render(<FormPage onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Nome é obrigatório')).toBeInTheDocument();
    });
  });

  // 2. Teste de validação do CPF
  test('deve validar CPF corretamente', async () => {
    render(<FormPage onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const cpfInput = screen.getByLabelText(/cpf/i);
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    
    // Teste com CPF inválido
    userEvent.type(cpfInput, '111.111.111-11');
    userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('CPF inválido')).toBeInTheDocument();
    });
  });

  // 3. Teste de validação do email
  test('deve validar email corretamente', async () => {
    render(<FormPage onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    
    // Teste com email inválido
    userEvent.type(emailInput, 'email-invalido');
    userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('Email inválido')).toBeInTheDocument();
    });
  });

  // 4. Teste de validação da senha
  test('deve validar critérios da senha', async () => {
    render(<FormPage onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    const senhaInput = screen.getByLabelText(/senha/i);
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    
    // Teste com senha que não atende aos critérios
    userEvent.type(senhaInput, '123');
    userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/senha deve ter pelo menos 8 caracteres/i)).toBeInTheDocument();
    });
  });

  // 5. Teste de navegação com dados válidos
  test('deve navegar para tela do contador com dados válidos', async () => {
    render(<FormPage onRegistrationSuccess={mockOnRegistrationSuccess} />);
    
    // Preencher todos os campos com dados válidos
    const nomeInput = screen.getByLabelText(/nome/i);
    const cpfInput = screen.getByLabelText(/cpf/i);
    const emailInput = screen.getByLabelText(/email/i);
    const senhaInput = screen.getByLabelText(/senha/i);
    const submitButton = screen.getByRole('button', { name: /cadastrar/i });
    
    userEvent.type(nomeInput, 'João Silva');
    userEvent.type(cpfInput, '123.456.789-09');
    userEvent.type(emailInput, 'joao@email.com');
    userEvent.type(senhaInput, 'MinhaSenh@123');
    
    userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnRegistrationSuccess).toHaveBeenCalledWith({
        nome: 'João Silva',
        cpf: '123.456.789-09',
        email: 'joao@email.com',
        senha: 'MinhaSenh@123'
      });
    }, { timeout: 2000 });
  });
});