import MyForm from "./components/JobForm";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Job Scheduler
          </h1>
          <p className="text-lg text-gray-600">
            Create and manage your scheduled tasks efficiently
          </p>
        </header>
        <MyForm />
      </div>
      {/* <footer className="absolute bottom-0 w-full py-4 text-center text-gray-500 text-sm">
        © 2025 Job Scheduler. All rights reserved.
      </footer> */}
    </div>
  );
}

export default App;
