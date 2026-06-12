import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetProfileQuery } from '../features/api/apiSlice';
import { Loader } from '../components/Loader';

export default function ProfilePage() {
  const { user } = useSelector((s) => s.auth);
  const { data: profile, isLoading } = useGetProfileQuery();

  if (isLoading) return <div className="container"><Loader /></div>;

  return (
    <div className="container section">
      <div className="section-head">
        <h2>Profili im</h2>
      </div>
      <div className="card-form" style={{ maxWidth: 560 }}>
        <div className="spec-grid">
          <div className="spec">
            <small>Emri</small>
            <strong>{profile?.name || user.name}</strong>
          </div>
          <div className="spec">
            <small>Email</small>
            <strong>{profile?.email || user.email}</strong>
          </div>
          <div className="spec">
            <small>Roli</small>
            <strong>{(profile?.isAdmin ?? user.isAdmin) ? 'Administrator' : 'Përdorues'}</strong>
          </div>
          <div className="spec">
            <small>Të preferuara</small>
            <strong>{profile?.favorites?.length || 0} parfume</strong>
          </div>
        </div>

        {profile?.scentProfile?.answers && (
          <div className="pyramid" style={{ marginTop: 18 }}>
            <div className="lvl">
              <small>Profili yt aromatik i fundit</small>
              <div style={{ marginTop: 8, color: 'var(--muted)' }}>
                Tipi: {profile.scentProfile.answers.scentType || '—'} · Mood:{' '}
                {profile.scentProfile.answers.mood || '—'} · Sezoni:{' '}
                {profile.scentProfile.answers.season || '—'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
