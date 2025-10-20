'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signUp } from '../../../lib/cognito';
import styles from '../../../styles/Login.module.css';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';

export default function SignUpPage() {
    const router = useRouter();
    const [erro, setErro] = useState('');
    const [email, setEmail] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

    const requisitos = validarRequisitosSenha(password);

    function validarRequisitosSenha(senha: string) {
      return {
        tamanhoMinimo: senha.length >= 8,
        temNumero: /\d/.test(senha),
        temMaiuscula: /[A-Z]/.test(senha),
        temMinuscula: /[a-z]/.test(senha),
        temEspecial: /[^\w\s]/.test(senha),
      };
    }

    async function handleSignup() {
        setErro('');
        setMensagem('');

        if (password !== passwordConfirm) {
          setErro('As senhas não coincidem.');
          return;
        }

        const senhaValida = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;
        if (!senhaValida.test(password)) {
          return;
        }

        try {
          await signUp(email, password);
          setMensagem('Usuário criado. Verifique seu e-mail para confirmar.');
        } catch (err: any) {
          setErro(err.message || 'Erro ao criar usuário');
        }
    }

    return (
      <main className={styles.container}>
        <Link href="/">
          <img className={styles.logo} src="/globe.svg" alt="Logo" />
        </Link>

        <h2 className={styles.title}>CRIAR CONTA</h2>

      <input 
        className={styles.input} 
        type="email" 
        placeholder="E-mail" 
        value={email} 
        onChange={e => setEmail(e.target.value)} />

      <div className={styles.passwordWrapper}>
        <input
          className={styles.input}
          type={showPassword ? 'text' : 'password'}
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)} />
        <span
          className={styles.toggle}
          onClick={() => setShowPassword(!showPassword)}
          title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}> {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
        </span>
      </div>

      <div className={styles.passwordWrapper}>
        <input
          className={styles.input}
          type={showPasswordConfirm ? 'text' : 'password'}
          placeholder="Confirmar Senha"
          value={passwordConfirm}
          onChange={e => setPasswordConfirm(e.target.value)} />
        <span
          className={styles.toggle}
          onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
          title={showPasswordConfirm ? 'Ocultar senha' : 'Mostrar senha'}> {showPasswordConfirm ? <HiOutlineEyeOff /> : <HiOutlineEye />}
        </span>
      </div>

      <button className={styles.button} onClick={handleSignup}>Criar Conta</button>

      <ul className={styles.requisitos}>
        <li style={{ color: requisitos.tamanhoMinimo ? 'green' : 'red' }}>
          {requisitos.tamanhoMinimo ? '✓' : '✗'} Pelo menos 8 caracteres
        </li>
        <li style={{ color: requisitos.temNumero ? 'green' : 'red' }}>
          {requisitos.temNumero ? '✓' : '✗'} Pelo menos 1 número
        </li>
        <li style={{ color: requisitos.temMaiuscula ? 'green' : 'red' }}>
          {requisitos.temMaiuscula ? '✓' : '✗'} Pelo menos 1 letra maiúscula
        </li>
        <li style={{ color: requisitos.temMinuscula ? 'green' : 'red' }}>
          {requisitos.temMinuscula ? '✓' : '✗'} Pelo menos 1 letra minúscula
        </li>
        <li style={{ color: requisitos.temEspecial ? 'green' : 'red' }}>
          {requisitos.temEspecial ? '✓' : '✗'} Pelo menos 1 caractere especial
        </li>
      </ul>

      {erro && <p className={styles.error}>{erro}</p>}

      {mensagem && <p style={{ color: 'green', textAlign: 'center' }}>{mensagem}</p>}
    </main>
  );

}