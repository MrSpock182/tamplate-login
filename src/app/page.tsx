'use client';

import Link from 'next/link';
import styles from '../styles/Login.module.css';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from '../lib/cognito';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';

export default function LoginPage() {
  const router = useRouter();
  const [erro, setErro] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const clientId = '4aa11512jl5ea2dhm3gp98retm';
  const domain = 'https://us-east-1knwyms7uq.auth.us-east-1.amazoncognito.com';
  const redirectUri = 'http://localhost:3000/';

  const loginComGoogleUrl = `${domain}/oauth2/authorize?` + new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: redirectUri,
    identity_provider: 'Google',
    scope: 'openid email',
  });

  async function handleLogin() {
    setErro('');
    try {
      await signIn(email, password);
      document.cookie = `sessionStart=${Date.now()}; path=/; max-age=60`;
      router.push('/dashboard');
    } catch (err: any) {
      setErro(err.message || 'Erro ao autenticar');
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
      const exchangeCodeForToken = async () => {
        try {
          const res = await fetch(`${domain}/oauth2/token`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              grant_type: 'authorization_code',
              client_id: clientId,
              redirect_uri: redirectUri,
              code: code,
            }),
          });

          const data = await res.json();
          if (data.access_token) {
            document.cookie = `sessionStart=${Date.now()}; path=/; max-age=60`;
            router.push('/dashboard');
          } else {
            console.error('Erro ao trocar código:', data);
            setErro('Erro ao autenticar com o Google');
          }
        } catch (error) {
          console.error('Erro de rede:', error);
          setErro('Falha na troca do código por token');
        }
      };

      exchangeCodeForToken();
    }
  }, []);

  return (
    <main className={styles.container}>
      <Link href="/">
        <img className={styles.logo} src="/globe.svg" alt="Logo" />
      </Link>
      <h2 className={styles.title}>LOGIN</h2>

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

      <button className={styles.button} onClick={handleLogin}>Entrar</button>

      <a href={loginComGoogleUrl} className={styles.googleButton}>
        <img src="/google.svg" style={{ width: 20, marginRight: 8 }} />
        Entrar com Google
      </a>

      <div className={styles.linkRow}>
        <p className={styles.link} onClick={() => router.push('/login/signup')}>
          Não tem uma conta? <strong>Crie agora</strong>
        </p>
        <p className={styles.link} onClick={() => router.push('/login/reset')}>
          <strong>Esqueci minha senha</strong>
        </p>
      </div>

      {erro && <p className={styles.error}>{erro}</p>}
    </main>
  );
}