/** Klantreview met sterren. Alleen echte reviews van echte kopers plaatsen. */
export function Review({ className = "" }: { className?: string }) {
  return (
    <figure className={`review ${className}`}>
      <div className="stars" role="img" aria-label="5 van 5 sterren">
        ★★★★★
      </div>
      <blockquote>
        “Deze berichten hebben mij zoveel geholpen. Elk gesprek eindigde altijd in een ruzie, maar nu weet ik hoe ik
        rustig moet blijven.”
      </blockquote>
      <figcaption>Annet B.</figcaption>
    </figure>
  );
}
