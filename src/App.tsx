import Navbar from './components/Navbar.tsx'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-primary">
            Charles Freeman
          </h1>

          <p className="mt-4 text-xl text-muted">
            Under Construction 
          </p>
        </div>
      </main>
    </div>
  )
}

export default App