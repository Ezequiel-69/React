import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [usuario, setUsuario] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Simulación: guardado exitoso
    alert('Registro exitoso');
    navigate('/login'); // redirige al login
  };

  return (
    <div className="container mt-5 text-center">
      <h2>Registro</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Usuario"
          className="form-control mb-3"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <input
          type="email"
          placeholder="Correo"
          className="form-control mb-3"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          className="form-control mb-3"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
        <button type="submit" className="btn btn-success">Registrarse</button>
      </form>
    </div>
  );
};

export default Register;
