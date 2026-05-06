import { useState } from 'react'
import Signup from './signup'
import Login from './login'

function App() {
  const [page, setPage] = useState('signup')

  return (
    <>
      {page === 'signup' ? (
        <Signup onShowLogin={() => setPage('login')} />
      ) : (
        <Login onShowSignup={() => setPage('signup')} />
      )}
    </>
  )
}

export default App
