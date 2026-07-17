import JournalForm from "../components/JournalForm";
import ChatInterface from "../components/ChatInterface";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute inset-0 max-w-7xl mx-auto h-full pointer-events-none opacity-10 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500 rounded-full blur-[120px]"></div>
      </div>

      {/* Hero Header */}
      <div className="z-10 w-full max-w-5xl mx-auto text-center mb-12">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium text-blue-400 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span>Nexus OS Online</span>
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
          The Sentient Life OS
        </h1>
      </div>

      {/* The Split UI Grid */}
      <div className="z-10 w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: The Input */}
        <div className="w-full">
          <JournalForm />
        </div>

        {/* Right Column: The Brain */}
        <div className="w-full">
          <ChatInterface />
        </div>

      </div>
    </main>
  );
}