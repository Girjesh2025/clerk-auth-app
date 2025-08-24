import React from 'react';
import {
  SignedIn,
  SignedOut,
  SignIn,
  SignUp,
  UserButton,
} from '@clerk/clerk-react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';

function Header() {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: 20,
        borderBottom: '1px solid #eee',
      }}
    >
      <h1>Clerk Auth</h1>
      <SignedIn>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
      <SignedOut>
        <Link to="/sign-in">Sign In</Link>
      </SignedOut>
    </header>
  );
}

function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/sign-in/*"
            element={<SignIn routing="path" path="/sign-in" />}
          />
          <Route
            path="/sign-up/*"
            element={<SignUp routing="path" path="/sign-up" />}
          />
          <Route
            path="/dashboard"
            element={
              <>
                <SignedIn>
                  <Dashboard />
                </SignedIn>
                <SignedOut>
                  <RedirectToSignIn />
                </SignedOut>
              </>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function Home() {
  return (
    <div>
      <h2>Welcome to the Clerk Auth App!</h2>
      <p>This is a public page, accessible to everyone.</p>
      <SignedIn>
        <p>You are signed in. <Link to="/dashboard">View your protected dashboard.</Link></p>
      </SignedIn>
      <SignedOut>
        <p>Sign up or sign in to see the protected dashboard.</p>
      </SignedOut>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>This is a protected page. You can only see this if you are signed in.</p>
    </div>
  );
}

function RedirectToSignIn() {
  const navigate = useNavigate();
  React.useEffect(() => {
    navigate('/sign-in');
  });
  return null;
}

export default App;
