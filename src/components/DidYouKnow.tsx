import { useEffect, useState } from "react";

export default function DidYouKnow() {
  const [fact, setFact] = useState("");
  const [source, setSource] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchFact() {
    setLoading(true);
    setError("");

    try {
      // 1. Fetch a random English fact
      const response = await fetch(
        "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en",
      );

      if (!response.ok) {
        throw new Error("Could not fetch fact");
      }

      const data = await response.json();

      // 2. Translate the fact using MyMemory
      const translationResponse = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          data.text,
        )}&langpair=en|sv`,
      );

      if (!translationResponse.ok) {
        throw new Error("Could not translate fact");
      }

      const translationData = await translationResponse.json();

      if (translationData.responseStatus !== 200) {
        throw new Error("Translation failed");
      }

      // 3. Save the translated fact and original source
      setFact(translationData.responseData.translatedText);
      setSource(data.source);
      setSourceUrl(data.source_url);
    } catch (err) {
      setError("Kunde inte hämta någon fakta just nu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="absolute flex flex-col gap-2 top-10 right-10 rotate-6 max-w-[20ch] min-w-10 bg-contrast border border-near-white rounded-2xl p-3">
      <h3 className="font-heading-1 text-fluid-lg">Visste du att...?</h3>

      <div className="text-fluid-sm flex flex-col gap-2">
        {loading && <p>Hämtar fakta...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && <p>{fact}</p>}
      </div>
      <div className="flex justify-between  text-fluid-sm">
        {!loading && !error && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:cursor-pointer hover:text-accent self-end"
          >
            {source}
          </a>
        )}
        {loading ? null : (
          <button
            className="bg-pop rounded-full  px-2 border border-near-white "
            onClick={fetchFact}
            disabled={loading}
          >
            Mer
          </button>
        )}
      </div>
    </div>
  );
}
