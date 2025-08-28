import Link from 'next/link';
import { Film, Trophy } from 'lucide-react'; // provisório

export default function HomePage() {
  return (
    <div className="w-full text-center">
      
      <header className="py-12">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4 animate-fade-in-down">
          Connect the Stars!
        </h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Puzzles e notícias sobre cinema.
        </p>
      </header>


      <div className="mt-12 grid gap-8 w-full max-w-4xl mx-auto">
        

        <Link 
          href="/" 
          className="bg-gray-800 p-8 rounded-lg border border-transparent hover:border-yellow-400 transition-colors duration-300 flex flex-col items-center"
        >
          <Film className="h-12 w-12 text-yellow-400 mb-4 transition-transform duration-300" />
          <h1 className="text-2xl font-semibold mb-2 text-white">Jogar</h1>
          <p className="text-gray-400">
            Acesse nossa coleção de puzzles e teste seus conhecimentos.
          </p>
        </Link>

        <Link 
          href="/" 
          className="bg-gray-800 p-8 rounded-lg border border-transparent hover:border-yellow-400 transition-colors duration-300 flex flex-col items-center"
        >
          <Trophy className="h-12 w-12 text-yellow-400 mb-4 transition-transform duration-300" />
          <h1 className="text-2xl font-semibold mb-2 text-white">Ranking</h1>
          <p className="text-gray-400">
            Cheque quem são os maiores especialistas em cinema e dispute com eles.
          </p>
        </Link>
      </div>
    </div>
  );
}