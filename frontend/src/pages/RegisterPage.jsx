import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useRegisterMutation } from '../features/api/apiSlice';
import { setCredentials } from '../features/auth/authSlice';
import { Alert } from '../components/Loader';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [register, { isLoading }] = useRegisterMutation();
  const [err, setErr] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ch = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (form.password !== form.confirm) {
      setErr('Fjalëkalimet nuk përputhen');
      return;
    }
    try {
      const res = await register({
        name: form.name,
        email: form.email,
        password: form.password,
      }).unwrap();
      dispatch(setCredentials(res));
      navigate('/');
    } catch (e) {
      setErr(e?.data?.message || 'Regjistrimi dështoi');
    }
  };

  return (
    <div className="container">
      <div className="auth-wrap">
        <div className="card-form">
          <h2>Krijo llogarinë tënde</h2>
          <p className="sub">Bashkohu për të zbuluar parfumin tënd ideal.</p>
          {err && <Alert>{err}</Alert>}
          <form onSubmit={submit}>
            <div className="field">
              <label>Emri i plotë</label>
              <input name="name" value={form.name} onChange={ch} placeholder="Emri Mbiemri" required />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={ch} required />
            </div>
            <div className="field">
              <label>Fjalëkalimi</label>
              <input type="password" name="password" value={form.password} onChange={ch} required />
            </div>
            <div className="field">
              <label>Konfirmo fjalëkalimin</label>
              <input type="password" name="confirm" value={form.confirm} onChange={ch} required />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
              {isLoading ? 'Duke u regjistruar...' : 'Regjistrohu'}
            </button>
          </form>
          <p className="form-foot">
            Ke llogari? <Link to="/login">Hyr</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
