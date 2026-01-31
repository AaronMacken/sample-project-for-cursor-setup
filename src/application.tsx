import { Counter } from './counter.tsx';
import moviesData from './data/movies-playing-now.json';

export const Application = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-center py-8">
          <Counter />
        </div>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Movies in Theaters
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[...moviesData.movies]
              .sort((a, b) => {
                const aScore = a.rottenTomatoesScore ?? -1;
                const bScore = b.rottenTomatoesScore ?? -1;
                return bScore - aScore;
              })
              .map((movie) => (
                <article
                  key={movie.title}
                  className="rounded-lg border border-gray-300 bg-white p-4 shadow-md"
                >
                  <h3 className="font-semibold text-gray-900">{movie.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    RT:{' '}
                    {movie.rottenTomatoesScore != null
                      ? `${movie.rottenTomatoesScore}%`
                      : '—'}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">{movie.theme}</p>
                </article>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};
