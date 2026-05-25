import { useState, useRef } from 'react'
import './App.css'

function App() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("");
  const fullNameRef = useRef();
  const specializationRef = useRef();
  const experienceRef = useRef();

  const validateUsername = (value) => {

    if (value.length < 6) {
      return false;
    }

    const letters =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const numbers = "0123456789";

    for (let char of value) {

      const isLetter = letters.includes(char);
      const isNumber = numbers.includes(char);

      if (!isLetter && !isNumber) {
        return false;
      }
    }

    return true;
  };

  const validatePassword = (value) => {

    if (value.length < 8) {
      return false;
    }

    const letters =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const numbers = "0123456789";

    const symbols =
      "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

    let hasLetter = false;
    let hasNumber = false;
    let hasSymbol = false;

    for (let char of value) {

      if (letters.includes(char)) {
        hasLetter = true;
      }

      if (numbers.includes(char)) {
        hasNumber = true;
      }

      if (symbols.includes(char)) {
        hasSymbol = true;
      }
    }

    return hasLetter && hasNumber && hasSymbol;
  };

  const validateDescription = (value) => {

    const trimmedValue = value.trim();

    return (
      trimmedValue.length >= 100 &&
      trimmedValue.length <= 1000
    );
  };

  const isUsernameValid = validateUsername(username);

  const isPasswordValid = validatePassword(password);

  const isDescriptionValid =
    validateDescription(description);

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullName = fullNameRef.current.value;
    const specialization = specializationRef.current.value;
    const experience = Number(experienceRef.current.value);

    // Validazione campi vuoti
    if (
      !fullName ||
      !username ||
      !password ||
      !specialization ||
      !experience ||
      !description
    ) {
      alert("Compila tutti i campi");
      return;
    }

    // Esperienza positiva
    if (experience <= 0) {
      alert("Gli anni di esperienza devono essere positivi");
      return;
    }

    if (!isPasswordValid) {
      alert("Password non valida");
      return;
    }

    if (!isDescriptionValid) {
      alert("Descrizione non valida");
      return;
    }

    const formData = {
      fullName,
      username,
      password,
      specialization,
      experience,
      description
    };

    console.log(formData);

    alert("Registrazione completata!");
  };

  return (
    <>
      <h1>Registrazione Developer</h1>

      <form onSubmit={handleSubmit}>

        {/* Nome completo */}
        <div>
          <label>Nome completo</label>
          <input
            type="text"
            ref={fullNameRef}
          />
        </div>

        {/* Username */}
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {
            username && (
              isUsernameValid ? (
                <p style={{ color: "green" }}>
                  Username valido
                </p>
              ) : (
                <p style={{ color: "red" }}>
                  Lo username deve contenere almeno 6 caratteri
                  e solo lettere o numeri
                </p>
              )
            )
          }

        </div>

        {/* Password */}
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {
            password && (
              isPasswordValid ? (
                <p style={{ color: "green" }}>
                  Password valida
                </p>
              ) : (
                <p style={{ color: "red" }}>
                  La password deve contenere almeno 8 caratteri,
                  una lettera, un numero e un simbolo
                </p>
              )
            )
          }

        </div>

        {/* Specializzazione */}
        <div>
          <label>Specializzazione</label>

          <select
            ref={specializationRef}
          >
            <option value="">Seleziona</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
        </div>

        {/* Esperienza */}
        <div>
          <label>Anni di esperienza</label>

          <input
            type="number"
            ref={experienceRef}
          />
        </div>

        {/* Descrizione */}
        <div>
          <label>Descrizione</label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {
            description && (
              isDescriptionValid ? (
                <p style={{ color: "green" }}>
                  Descrizione valida
                </p>
              ) : (
                <p style={{ color: "red" }}>
                  La descrizione deve contenere
                  tra 100 e 1000 caratteri
                </p>
              )
            )
          }

        </div>

        <button type="submit">
          Registrati
        </button>

      </form>

    </>
  );
}

export default App
