import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container inner">
        <NavLink to="/" className="brand">
          <span className="logo">P</span>
          Parfum<span className="ai">AI</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>
            Kreu
          </NavLink>
          <NavLink to="/perfumes">Parfumet</NavLink>
          <NavLink to="/quiz">Gjej Aromën</NavLink>
          {user && <NavLink to="/favorites">Të Preferuarat</NavLink>}
          {user && user.isAdmin && <NavLink to="/admin/perfumes">Admin</NavLink>}
          {user ? (
            <>
              <NavLink to="/profile">{user.name.split(' ')[0]}</NavLink>
              <button onClick={handleLogout}>Dil</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Hyr</NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm">
                Regjistrohu
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
