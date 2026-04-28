import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Header from "./components/Header";
 function App() {
  return (
    <div className="min-h-screen flex">
      <Header />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Hello Sandesh</h1>
          <p className="text-gray-600">Your Content will be appear Soon.</p>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App