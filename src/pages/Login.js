import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <main className="auth">
      <h1>Login</h1>
      <form className="auth-form">
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />

        <button type="submit" className="cta-button">Login</button>
      </form>
      <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
    </main>
  );
};

export default Login;