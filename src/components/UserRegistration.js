import React, { useState } from 'react';
import './UserRegistration.css';

const UserRegistration = ({ onRegistrationSuccess }) => {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    senha: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro do campo quando o usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateNome = (nome) => {
    return nome.trim().length > 0;
  };

  const validateCPF = (cpf) => {
    // Remove caracteres não numéricos
    const cleanCPF = cpf.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos
    if (cleanCPF.length !== 11) return false;
    
    // Verifica se não são todos os dígitos iguais
    if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
    
    // Validação dos dígitos verificadores
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
    }
    let remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(9))) return false;
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(10))) return false;
    
    return true;
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateSenha = (senha) => {
    // Pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 especial
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return senhaRegex.test(senha);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateNome(formData.nome)) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!validateCPF(formData.cpf)) {
      newErrors.cpf = 'CPF inválido';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!validateSenha(formData.senha)) {
      newErrors.senha = 'Senha deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula e 1 caractere especial';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (validateForm()) {
      // Simula um delay de processamento
      setTimeout(() => {
        setIsSubmitting(false);
        onRegistrationSuccess(formData);
      }, 500);
    } else {
      setIsSubmitting(false);
    }
  };

  const formatCPF = (value) => {
    const cleanValue = value.replace(/\D/g, '');
    return cleanValue
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const handleCPFChange = (e) => {
    const formattedValue = formatCPF(e.target.value);
    setFormData(prev => ({
      ...prev,
      cpf: formattedValue
    }));
    
    if (errors.cpf) {
      setErrors(prev => ({
        ...prev,
        cpf: ''
      }));
    }
  };

  return (
    <div className="registration-container">
      <div className="registration-form">
        <h1>Cadastro de Usuário</h1>
        <form onSubmit={handleSubmit} data-testid="registration-form">
          <div className="form-group">
            <label htmlFor="nome">Nome:</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              data-testid="nome-input"
              className={errors.nome ? 'error' : ''}
            />
            {errors.nome && <span className="error-message" data-testid="nome-error">{errors.nome}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="cpf">CPF:</label>
            <input
              type="text"
              id="cpf"
              name="cpf"
              value={formData.cpf}
              onChange={handleCPFChange}
              data-testid="cpf-input"
              className={errors.cpf ? 'error' : ''}
              maxLength="14"
              placeholder="000.000.000-00"
            />
            {errors.cpf && <span className="error-message" data-testid="cpf-error">{errors.cpf}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              data-testid="email-input"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message" data-testid="email-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="senha"
              name="senha"
              value={formData.senha}
              onChange={handleInputChange}
              data-testid="senha-input"
              className={errors.senha ? 'error' : ''}
            />
            {errors.senha && <span className="error-message" data-testid="senha-error">{errors.senha}</span>}
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            data-testid="cadastrar-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserRegistration;