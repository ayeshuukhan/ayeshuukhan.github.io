const PacmanStrip = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="border-4 border-foreground bg-card p-4 hover:shadow-[8px_8px_0px_0px_hsl(var(--brand)/0.45)] transition-all duration-300">
        <h3 className="font-mono text-xl font-bold mb-4 border-b-2 border-foreground pb-2 uppercase tracking-tighter">
          Game Over?_
        </h3>
        <img
          src="/pacman.svg"
          alt="Pac-Man eating dots while four ghosts chase around the maze"
          className="w-full h-auto"
          loading="lazy"
        />
        <div className="mt-2 text-right font-mono text-xs text-gray-600">
          // still hungry for new projects
        </div>
      </div>
    </section>
  );
};

export default PacmanStrip;
