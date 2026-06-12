import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../features/api/apiSlice';
import { setCredentials } from '../features/auth/authSlice';
import { Alert } from '../components/Loader';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [login, { isLoading }] = useLoginMutation();
  const [err, setErr] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setCredentials(res));
      navigate('/');
    } catch (e) {
      setErr(e?.data?.message || 'Hyrja dështoi');
    }
  };

  return (
    <div className="container">
      <div className="auth-wrap">
        <div className="card-form">
          <h2>Mirë se erdhe sërish</h2>
          <p className="sub">Hyr për të aksesuar rekomandimet e tua të personalizuara.</p>
          {err && <Alert>{err}</Alert>}
          <form onSubmit={submit}>
            <div className="field">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@parfumai.com"
                required
              />
            </div>
            <div className="field">
              <label>Fjalëkalimi</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
              {isLoading ? 'Duke hyrë...' : 'Hyr'}
            </button>
          </form>
          <p className="form-foot">
            Nuk ke llogari? <Link to="/register">Regjistrohu</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
