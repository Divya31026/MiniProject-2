import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-2xl">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6 animate-in fade-in slide-in-from-left-8">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-green-400 rounded-lg blur-lg opacity-50 animate-pulse"></div>
                <img
                  src="/logo.jpg"
                  alt="Kongu Engineering College Logo"
                  className="relative h-14 w-auto rounded-lg shadow-lg bg-white p-1"
                />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-4xl font-black text-white tracking-tight">KEC</h1>
                  <Sparkles className="h-6 w-6 text-yellow-300 animate-bounce" />
                </div>
                <p className="text-sm text-blue-100 font-semibold tracking-widest">KONGU ENGINEERING COLLEGE</p>
                <p className="text-xs text-blue-200">M.Sc. Software Systems Department</p>
              </div>
            </div>

            <div className="hidden lg:block border-l-2 border-blue-300 pl-6 ml-6">
              <p className="text-lg font-bold bg-gradient-to-r from-yellow-300 to-green-300 bg-clip-text text-transparent">TRANSFORM YOURSELF</p>
              <p className="text-sm text-blue-100 mt-1">Excellence in Education & Innovation</p>
            </div>
          </div>

          <div className="hidden md:block animate-in fade-in slide-in-from-right-8" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center space-x-3 bg-white bg-opacity-10 backdrop-blur-md px-6 py-3 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-green-300">AI-Powered Assistant</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-green-400 to-blue-400"></div>
    </header>
  );
}
