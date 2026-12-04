import { useState } from 'react';

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <input
        {...props}
        type={show ? 'text' : 'password'}
        style={{ ...props.style, width: '100%', paddingInlineEnd: '2.5rem' }}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? 'Hide password' : 'Show password'}
        style={{
          position: 'absolute', insetInlineEnd: '0.5rem', top: '50%',
          transform: 'translateY(-50%)', background: 'none',
          border: 'none', cursor: 'pointer', fontSize: '1.1rem',
        }}
      >
        {show ? '🙈' : '👁️'}
      </button>
    </div>
  );
}