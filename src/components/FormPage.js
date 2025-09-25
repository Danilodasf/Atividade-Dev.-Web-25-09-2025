import React, { useState } from 'react';

const FormPage = ({ onRegistrationSuccess }) => {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    senha: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estilos CSS inline
  const styles = {
    registrationContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    },
    registrationForm: {
      background: 'white',
      padding: '40px',
      borderRadius: '12px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '450px'
    },
    title: {
      textAlign: 'center',
      marginBottom: '30px',
      color: '#333',
      fontSize: '28px',
      fontWeight: '600'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#555',
      fontWeight: '500',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      boxSizing: 'border-box'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
    },
    inputError: {
      borderColor: '#e74c3c',
      boxShadow: '0 0 0 3px rgba(231, 76, 60, 0.1)'
    },
    errorMessage: {
      display: 'block',
      color: '#e74c3c',
      fontSize: '12px',
      marginTop: '5px',
      fontWeight: '500'
    },
    submitBtn: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '10px'
    },
    submitBtnDisabled: {
      opacity: '0.7',
      cursor: 'not-allowed'
    }
  };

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
    // Pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 caractere especial
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return senhaRegex.test(senha);
  };

  const formatCPF = (value) => {
    // Remove tudo que não é dígito
    const cleanValue = value.replace(/\D/g, '');
    
    // Aplica a máscara
    if (cleanValue.length <= 11) {
      return cleanValue
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    
    return value;
  };

  const handleCPFChange = (e) => {
    const formattedValue = formatCPF(e.target.value);
    setFormData(prev => ({
      ...prev,
      cpf: formattedValue
    }));
    
    // Limpar erro do campo quando o usuário começar a digitar
    if (errors.cpf) {
      setErrors(prev => ({
        ...prev,
        cpf: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validar todos os campos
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

    // Se não há erros, prosseguir
    if (Object.keys(newErrors).length === 0) {
      // Simular delay de envio
      setTimeout(() => {
        onRegistrationSuccess(formData);
        setIsSubmitting(false);
      }, 1000);
    } else {
      setIsSubmitting(false);
    }
  };

  const getInputStyle = (fieldName) => {
    return {
      ...styles.input,
      ...(errors[fieldName] ? styles.inputError : {})
    };
  };

  return (
    <div style={styles.registrationContainer}>
      <form style={styles.registrationForm} onSubmit={handleSubmit}>
        <h1 style={styles.title}>Cadastro de Usuário</h1>
        
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="nome">Nome:</label>
          <input
            style={getInputStyle('nome')}
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleInputChange}
            placeholder="Digite seu nome completo"
          />
          {errors.nome && <span style={styles.errorMessage}>{errors.nome}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="cpf">CPF:</label>
          <input
            style={getInputStyle('cpf')}
            type="text"
            id="cpf"
            name="cpf"
            value={formData.cpf}
            onChange={handleCPFChange}
            placeholder="000.000.000-00"
            maxLength="14"
          />
          {errors.cpf && <span style={styles.errorMessage}>{errors.cpf}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="email">Email:</label>
          <input
            style={getInputStyle('email')}
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="seu@email.com"
          />
          {errors.email && <span style={styles.errorMessage}>{errors.email}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="senha">Senha:</label>
          <input
            style={getInputStyle('senha')}
            type="password"
            id="senha"
            name="senha"
            value={formData.senha}
            onChange={handleInputChange}
            placeholder="Digite sua senha"
          />
          {errors.senha && <span style={styles.errorMessage}>{errors.senha}</span>}
        </div>

        <button
          style={{
            ...styles.submitBtn,
            ...(isSubmitting ? styles.submitBtnDisabled : {})
          }}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
    </div>
  );
};

export default FormPage;