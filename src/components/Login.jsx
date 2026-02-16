import { useState } from "react";
import { useHistory } from "react-router-dom";
import "../App.css";

export default function Login() {
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState([]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

  function validate(currentEmail, currentPassword, currentTerms) {
    const newErrors = [];

    if (!emailRegex.test(currentEmail)) {
      newErrors.push("Geçerli bir email giriniz");
    }

    if (!passwordRegex.test(currentPassword)) {
      newErrors.push(
        "Şifre en az 8 karakterli, 1 büyük harf ve 1 rakam içermelidir"
      );
    }

    if (!currentTerms) {
      newErrors.push("Şartları kabul etmelisiniz");
    }

    setErrors(newErrors);
  }

  function handleEmail(e) {
    const value = e.target.value;
    setEmail(value);
    validate(value, password, terms);
  }

  function handlePassword(e) {
    const value = e.target.value;
    setPassword(value);
    validate(email, value, terms);
  }

  function handleTerms(e) {
    const checked = e.target.checked;
    setTerms(checked);
    validate(email, password, checked);
  }

  const isFormValid =
    emailRegex.test(email) &&
    passwordRegex.test(password) &&
    terms;

  function handleSubmit(e) {
    e.preventDefault();
    validate(email, password, terms);

    if (isFormValid) {
      history.push("/success");
    }
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h1>Login</h1>

        <input
          data-cy="email-input"
          type="text"
          placeholder="Email"
          value={email}
          onChange={handleEmail}
        />

        <input
          data-cy="password-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={handlePassword}
        />

        <label className="checkbox">
          <input
            data-cy="terms-checkbox"
            type="checkbox"
            checked={terms}
            onChange={handleTerms}
          />
          Şartları kabul ediyorum
        </label>

        <div data-cy="error-messages" style={{ color: "red", fontSize: "14px" }}>
          {errors.map((err, index) => (
            <p key={index}>{err}</p>
          ))}
        </div>

        <button
          data-cy="login-button"
          type="submit"
          disabled={!isFormValid}
        >
          Login
        </button>
      </form>
    </div>
  );
}
