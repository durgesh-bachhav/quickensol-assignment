import Products from './pages/Products';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-bold text-gray-900">E-Commerce Store</h1>
        </div>
      </header>
      <main>
        <Products />
      </main>
    </div>
  );
}

export default App;
