export default function LoginPage() {
  return (
    <div className="w-full text-center">
      <header className="py-12">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4 animate-fade-in-down">
          Connect the Stars!
        </h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Faça login.
        </p>
      </header>

      <div className="mt-12 max-w-md mx-auto bg-gray-800 p-8 rounded-lg border border-transparent hover:border-yellow-400 transition-colors duration-300">
        <form className="space-y-6">

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Placeholder
            </label>
          </div>
        </form>
            </div>
    </div>
  );
}