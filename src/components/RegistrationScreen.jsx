import { useState } from 'react';

export default function RegistrationScreen({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Vennligst skriv inn navnet ditt.';
    if (!email.trim()) {
      e.email = 'Vennligst skriv inn e-postadressen din.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = 'Ugyldig e-postadresse.';
    }
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onRegister({ name: name.trim(), email: email.trim() });
  };

  return (
    <div className="card" style={{ maxWidth: 540 }}>
      <div className="org-badge">
        <span>📚</span>
        Aftenskolen i Agder og Rogaland
      </div>
      <h2 className="reg-title">Om deg</h2>
      <p className="reg-subtitle">
        Vi trenger navn og e-post for å sende deg resultatet.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Fullt navn</label>
          <input
            id="name"
            type="text"
            placeholder="Skriv inn navnet ditt"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            autoComplete="name"
            autoFocus
          />
          {errors.name && (
            <p style={{ color: '#dc2626', fontSize: 13, marginTop: 5 }}>{errors.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">E-postadresse</label>
          <input
            id="email"
            type="email"
            placeholder="din@epost.no"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            autoComplete="email"
          />
          {errors.email && (
            <p style={{ color: '#dc2626', fontSize: 13, marginTop: 5 }}>{errors.email}</p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Start prøven →
          </button>
        </div>
      </form>
    </div>
  );
}
