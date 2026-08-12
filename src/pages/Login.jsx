function Login({ onLogin }) {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>TaskMatrix</h1>
        <p>Agile Project Management</p>

        <input type="email" placeholder="Enter your email" />
        <input type="password" placeholder="Enter your password" />

        <button onClick={onLogin}>Login</button>

        <small>Demo login — no backend required</small>
      </div>
    </div>
  );
}

export default Login;