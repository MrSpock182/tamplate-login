'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { confirmUser } from '../../../lib/cognito';
import styles from '../../../styles/Login.module.css';

export default function SignUpPage() {
  const router = useRouter();
  const [erro, setErro] = useState('');
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');

  async function handleConfirm() {
    setErro('');
    if (!email || !code) {
      setErro('Preencha o e-mail e o código.');
      return;
    }
    try {
      await confirmUser(email, code);
      document.cookie = `sessionStart=${Date.now()}; path=/; max-age=60`;
      router.push('/dashboard');
    } catch (err: any) {
      setErro(err.message || 'Erro ao confirmar usuário');
    }
  }

  return (
    <main className={styles.container}>
      <Link href="/">
        <img className={styles.logo} src="/globe.svg" alt="Logo" />
      </Link>

      <h2 className={styles.title}>VALIDAR CONTA</h2>

      <input 
        className={styles.input} 
        type="email" 
        placeholder="E-mail" 
        value={email} 
        onChange={e => setEmail(e.target.value)} />

      <input 
        className={styles.input} 
        type="text" 
        placeholder="Código de Verificação" 
        value={code} 
        onChange={e => setCode(e.target.value)} />

      <button className={styles.button} onClick={handleConfirm}>Validar Conta</button>

      {erro && <p className={styles.error}>{erro}</p>}
    </main>
  );
}