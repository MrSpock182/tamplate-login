'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../../../styles/Login.module.css';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { forgotPassword, confirmNewPassword } from '../../../lib/cognito';

export default function RedefinirSenhaPage() {
  const [erro, setErro] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [etapa, setEtapa] = useState<'start' | 'code'>('start');

  async function handleSolicitarCodigo() {
    setErro('');
    try {
      await forgotPassword(email);
      setEtapa('code');
      setMensagem('Código enviado para seu e-mail.');
    } catch (err: any) {
      setErro(err.message || 'Erro ao solicitar código');
    }
  }

  async function handleConfirmarNovaSenha() {
    setErro('');
    try {
      await confirmNewPassword(email, code, newPassword);
      setMensagem('Senha redefinida com sucesso. Agora você pode fazer login.');
    } catch (err: any) {
      setErro(err.message || 'Erro ao redefinir senha');
    }
  }

  return (
    <main className={styles.container}>
      <Link href="/">
        <img className={styles.logo} src="/globe.svg" alt="Logo" />
      </Link>

      <h2 className={styles.title}>REDIFINIR SENHA</h2>

      <input
        className={styles.input}
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      {etapa === 'code' && (
        <>
          <input
            className={styles.input}
            type="text"
            placeholder="Código recebido"
            value={code}
            onChange={e => setCode(e.target.value)}/>

          <div className={styles.passwordWrapper}>
            <input
              className={styles.input}
              type={showPassword ? 'text' : 'password'}
              placeholder="Nova senha"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)} />
            <span
              className={styles.toggle}
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}> {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
            </span>
          </div>

        </>
      )}

      <button
        className={styles.button}
        onClick={etapa === 'start' ? handleSolicitarCodigo : handleConfirmarNovaSenha}>
        {etapa === 'start' ? 'Enviar código' : 'Redefinir senha'}
      </button>

      {erro && <p className={styles.error}>{erro}</p>}

      {mensagem && <p style={{ color: 'green', textAlign: 'center' }}>{mensagem}</p>}

    </main>
  );
}