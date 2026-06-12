import { useState } from 'react';
import {
  useGetPerfumesQuery,
  useCreatePerfumeMutation,
  useUpdatePerfumeMutation,
  useDeletePerfumeMutation,
} from '../features/api/apiSlice';
import { Loader, Alert } from '../components/Loader';

const EMPTY = {
  name: '',
  brand: '',
  description: '',
  family: '',
  topNotes: '',
  middleNotes: '',
  baseNotes: '',
  accords: '',
  gender: 'Unisex',
  season: '',
  occasion: '',
  strength: 'Mesatar',
  longevityHours: 8,
  projection: 'Mesatare',
  moods: '',
  price: 0,
};

// Konverton vargun e ndarë me presje në array (për fushat me lista)
const toArr = (s) =>
  String(s || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
const toStr = (a) => (Array.isArray(a) ? a.join(', ') : '');

export default function AdminPerfumesPage() {
  const { data: perfumes, isLoading } = useGetPerfumesQuery();
  const [createPerfume, { isLoading: creating }] = useCreatePerfumeMutation();
  const [updatePerfume, { isLoading: updating }] = useUpdatePerfumeMutation();
  const [deletePerfume] = useDeletePerfumeMutation();

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [err, setErr] = useState('');

  const ch = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const openCreate = () => {
    setEditId(null);
    setForm(EMPTY);
    setErr('');
    setOpen(true);
  };

  const openEdit = (p) => {
    setEditId(p._id);
    setForm({
      ...p,
      family: toStr(p.family),
      topNotes: toStr(p.topNotes),
      middleNotes: toStr(p.middleNotes),
      baseNotes: toStr(p.baseNotes),
      accords: toStr(p.accords),
      season: toStr(p.season),
      occasion: toStr(p.occasion),
      moods: toStr(p.moods),
    });
    setErr('');
    setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setErr('');
    const payload = {
      ...form,
      price: Number(form.price),
      longevityHours: Number(form.longevityHours),
      family: toArr(form.family),
      topNotes: toArr(form.topNotes),
      middleNotes: toArr(form.middleNotes),
      baseNotes: toArr(form.baseNotes),
      accords: toArr(form.accords),
      season: toArr(form.season),
      occasion: toArr(form.occasion),
      moods: toArr(form.moods),
    };
    try {
      if (editId) {
        await updatePerfume({ id: editId, ...payload }).unwrap();
      } else {
        await createPerfume(payload).unwrap();
      }
      setOpen(false);
    } catch (e) {
      setErr(e?.data?.message || 'Gabim gjatë ruajtjes');
    }
  };

  const remove = async (id) => {
    if (window.confirm('Je i sigurt që do ta fshish këtë parfum?')) {
      await deletePerfume(id);
    }
  };

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <h2>Paneli i administrimit</h2>
          <p>Menaxho koleksionin e parfumeve (CRUD)</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          + Shto parfum
        </button>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Emri</th>
              <th>Brandi</th>
              <th>Familja</th>
              <th>Çmimi</th>
              <th>Veprime</th>
            </tr>
          </thead>
          <tbody>
            {(perfumes || []).map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.brand}</td>
                <td>{(p.family || []).join(', ')}</td>
                <td>{p.price} €</td>
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>
                    Redakto
                  </button>{' '}
                  <button className="btn btn-danger btn-sm" onClick={() => remove(p._id)}>
                    Fshi
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editId ? 'Redakto parfumin' : 'Shto parfum të ri'}</h3>
            {err && <Alert>{err}</Alert>}
            <form onSubmit={save}>
              <div className="field">
                <label>Emri</label>
                <input name="name" value={form.name} onChange={ch} required />
              </div>
              <div className="field">
                <label>Brandi</label>
                <input name="brand" value={form.brand} onChange={ch} required />
              </div>
              <div className="field">
                <label>Përshkrimi</label>
                <textarea name="description" rows={2} value={form.description} onChange={ch} />
              </div>
              <div className="field">
                <label>Familja (ndaj me presje)</label>
                <input name="family" value={form.family} onChange={ch} placeholder="Oriental, Woody" />
              </div>
              <div className="field">
                <label>Akordet (ndaj me presje)</label>
                <input name="accords" value={form.accords} onChange={ch} placeholder="Vanilla, Musk" />
              </div>
              <div className="field">
                <label>Notat e sipërme</label>
                <input name="topNotes" value={form.topNotes} onChange={ch} />
              </div>
              <div className="field">
                <label>Notat e mesit</label>
                <input name="middleNotes" value={form.middleNotes} onChange={ch} />
              </div>
              <div className="field">
                <label>Notat bazë</label>
                <input name="baseNotes" value={form.baseNotes} onChange={ch} />
              </div>
              <div className="field">
                <label>Sezoni (ndaj me presje)</label>
                <input name="season" value={form.season} onChange={ch} placeholder="Dimër, Vjeshtë" />
              </div>
              <div className="field">
                <label>Rasti (ndaj me presje)</label>
                <input name="occasion" value={form.occasion} onChange={ch} placeholder="Mbrëmje" />
              </div>
              <div className="field">
                <label>Mood-et (ndaj me presje)</label>
                <input name="moods" value={form.moods} onChange={ch} placeholder="Elegant, Seductive" />
              </div>
              <div className="spec-grid">
                <div className="field">
                  <label>Intensiteti</label>
                  <select name="strength" value={form.strength} onChange={ch}>
                    <option>Leht</option>
                    <option>Mesatar</option>
                    <option>I fortë</option>
                  </select>
                </div>
                <div className="field">
                  <label>Projeksioni</label>
                  <select name="projection" value={form.projection} onChange={ch}>
                    <option>E ulët</option>
                    <option>Mesatare</option>
                    <option>E lartë</option>
                  </select>
                </div>
                <div className="field">
                  <label>Kohëzgjatja (orë)</label>
                  <input type="number" name="longevityHours" value={form.longevityHours} onChange={ch} />
                </div>
                <div className="field">
                  <label>Çmimi (€)</label>
                  <input type="number" name="price" value={form.price} onChange={ch} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                  Anulo
                </button>
                <button className="btn btn-primary" disabled={creating || updating}>
                  {editId ? 'Ruaj ndryshimet' : 'Krijo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
