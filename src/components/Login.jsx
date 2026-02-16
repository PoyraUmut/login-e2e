import "../App.css";

export default function Login() {
  return (
    <div className="container">
      <form className="form">
        <h1>Login</h1>

        <input
          type="text"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <label className="checkbox">
          <input type="checkbox" />
          Şartları kabul ediyorum
        </label>

        <button type="submit" disabled>
          Login
        </button>
      </form>
    </div>
  );
}
