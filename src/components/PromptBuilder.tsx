import React, { useState, useMemo } from "react";

// 1. Strict TypeScript interface matching your merged JSON schema
export interface IntermingledItem {
  type: "course" | "inspiration";
  title: string;
  source_or_provider: string;
  creator_or_instructor: string | null;
  source_url: string | null;
  image_url: string | null;
  summary: string | null;
  tags_and_elements: string[];
  year: number | null;
  total_price: number | null;
  total_hours: number | null;
  price_per_hour: number | null;
  currency: string | null;
}

// 2. Props to dynamically configure the prompt keywords
export interface CourseInspirationPromptProps {
  topic: string; // e.g., "möbelsnickeri, keramik"
  sources: string; // e.g., "Folkuniversitetet, Pinterest, Udemy"
  count?: string; // e.g., "8 till 12" (defaults if omitted)
  specificQuery: string; // e.g., "Skandinavisk keramik och drejning för nybörjare"
  onExecutePrompt?: (generatedPrompt: string) => Promise<IntermingledItem[]>;
}

export const CourseInspirationPrompt: React.FC<
  CourseInspirationPromptProps
> = ({
  topic,
  sources,
  count = "8 till 12",
  specificQuery,
  onExecutePrompt,
}) => {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<IntermingledItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 3. Dynamically build the prompt whenever props change
  const generatedPrompt = useMemo(() => {
    return `### Roll & Mål
Du är en noggrann forsknings- och dataextraheringsassistent. Din uppgift är att söka efter både kurser och kreativ/ämnesrelaterad inspiration inom **${topic}** hos **${sources}**. 

Extrahera resultaten till en enda, strikt formaterad JSON-array där kurser och inspiration blandas (interminglas) på ett naturligt och tematiskt sätt.

### Strikt noggrannhet & regler för saknad data
1. **Källförankring & Exakta webbadresser (Deep Links):** 
  - Inkludera endast fakta, priser, längder, beskrivningar och webbadresser som uttryckligen anges i de hämtade källorna. Uppskatta, anta eller hitta inte på saknade uppgifter.
  - Fältet \`source_url\` MÅSTE vara den **exakta, fullständiga djuplänken (URL:en)** till den specifika kurs- eller inspirationssidan där informationen hämtades (t.ex. \`https://www.folkuniversitetet.se/kurser-utbildningar/hantverk/keramik/...\`). 
  - Ange ALDRIG bara en startsida eller rotdomän (t.ex. \`https://www.udemy.com\` eller \`https://pinterest.com\`). Om du inte har den exakta URL:en till den specifika undersidan ska \`source_url\` sättas till \`null\`, eller så ska objektet uteslutas.
2. **Språk:** Alla textvärden i JSON-filen (som \`summary\` och \`tags_and_elements\`) ska skrivas på **svenska** (översätt vid behov från engelska källor, men behåll originaltiteln i \`title\` om kursen eller verket är på engelska). Behåll alla JSON-nycklar på engelska.
3. **Blandad ordning (Intermingling):** Gruppera INTE alla kurser först och all inspiration sist. Varva objekten (t.ex. kurs, inspiration, kurs, inspiration) eller para ihop inspiration med en relevant kurs som lär ut just den tekniken eller stilen.
4. **Beräkning av pris per timme (gäller endast \`type: "course"\`):**
  - Om källan uttryckligen anger ett timpris, extrahera det numret.
  - Om källan anger både **totalpris** och **totalt antal timmar**, beräkna \`total_price / total_hours\` (avrundat till 2 decimaler).
  - Om antingen totalpris eller totalt antal timmar saknas, sätt \`price_per_hour\` till \`null\`.
  - För objekt med \`type: "inspiration"\`, sätt alltid pris- och timfälten till \`null\`.
5. **Bevara saknade fält:** Om ett fält inte finns tillgängligt i källan eller inte är relevant för objektets \`type\`, sätt värdet till \`null\` (eller \`[]\` för tomma listor). Använd ALDRIG platshållare som \`"N/A"\`, \`"Okänt"\`, \`"Gratis"\` (använd \`0\` för kostnadsfria kurser) eller \`"Ej angivet"\`.
6. **Utdataformat:** Returnera ENDAST giltig, rå JSON. Inkludera inga markdown-kodblock (\`\`\`json), inledande text eller förklaringar.

### Gemensamt JSON-schema
Returnera en array med objekt som följer exakt denna struktur. Alla objekt måste innehålla samtliga nycklar nedan:

[
  {
    "type": "string (måste vara exakt 'course' eller 'inspiration')",
    "title": "string (obligatorisk - kursens eller inspirationsobjektets exakt titel från sidan)",
    "source_or_provider": "string (obligatorisk - plattformens eller utgivarens namn, t.ex. 'Folkuniversitetet')",
    "creator_or_instructor": "string | null (kursledare, konstnär, författare eller studio)",
    "source_url": "string | null (OBLIGATORISKT om tillgänglig: den exakta fullständiga URL:en till den specifika undersidan där datan hämtades, ALDRIG bara startsidan)",
    "image_url": "string | null (OBLIGATORISKT om tillgänglig: den exakta fullständiga URL:en till en bild som presenteras tillsammans med innehållet)",
    "summary": "string | null (kort beskrivning på svenska av innehållet eller verket)",
    "tags_and_elements": ["string (nyckelord, tekniker eller stilar på svenska)"],
    "year": "number | null (relevant årtal för inspiration/verk, annars null)",
    "total_price": "number | null (endast för kurser, 0 om gratis)",
    "total_hours": "number | null (endast för kurser)",
    "price_per_hour": "number | null (endast för kurser)",
    "currency": "string | null (t.ex. SEK, EUR, USD - endast för kurser)"
  }
]

### Uppgift
Hitta totalt **${count}** unika resultat (ungefär hälften kurser och hälften inspiration, blandade i listan) för: **${specificQuery}**.`;
  }, [topic, sources, count, specificQuery]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = async () => {
    if (!onExecutePrompt) return;
    setLoading(true);
    setError(null);
    try {
      const data = await onExecutePrompt(generatedPrompt);
      setResults(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ett fel uppstod vid hämtning.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadJson = () => {
    if (!results) return;
    const blob = new Blob([JSON.stringify(results, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${specificQuery.toLowerCase().replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Validate that the URL is HTTP/HTTPS and has a subpath (not just a root homepage)
  const getSafeExternalUrl = (url: string | null): string | null => {
    if (!url) return null;
    try {
      const parsed = new URL(url.trim());
      const isValidProtocol =
        parsed.protocol === "https:" || parsed.protocol === "http:";
      const hasSubpath = parsed.pathname.length > 1 || parsed.search.length > 0;
      return isValidProtocol && hasSubpath ? parsed.toString() : null;
    } catch {
      return null;
    }
  };

  return (
    <div
      style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      <h3>Genererad Prompt</h3>

      <pre
        style={{
          background: "#f4f4f5",
          padding: "1rem",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
          fontSize: "0.85rem",
          maxHeight: "300px",
          overflowY: "auto",
        }}
      >
        {generatedPrompt}
      </pre>

      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
        <button onClick={handleCopy}>
          {copied ? "Kopierad!" : "Kopiera Prompt"}
        </button>

        {onExecutePrompt && (
          <button onClick={handleRun} disabled={loading}>
            {loading ? "Söker & extraherar..." : "Kör mot AI"}
          </button>
        )}

        {results && (
          <button onClick={handleDownloadJson}>Ladda ner JSON-fil</button>
        )}
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* 5. Render the intermingled results */}
      {results && (
        <div style={{ marginTop: "2rem", display: "grid", gap: "1rem" }}>
          {results.map((item, idx) => {
            const safeUrl = getSafeExternalUrl(item.source_url);
            const safeImageUrl = getSafeExternalUrl(item.image_url);

            return (
              <div
                key={idx}
                style={{
                  border: "1px solid #e4e4e7",
                  borderLeft: `4px solid ${item.type === "course" ? "#2563eb" : "#d97706"}`,
                  padding: "1rem",
                  borderRadius: "6px",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "flex-start",
                }}
              >
                {safeImageUrl && (
                  <img
                    src={safeImageUrl}
                    alt={item.title}
                    onError={(e) => {
                      // Dölj bilden automatiskt om länken är trasig eller blockeras av hotlinking
                      e.currentTarget.style.display = "none";
                    }}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "6px",
                      flexShrink: 0,
                      background: "#f4f4f5",
                    }}
                  />
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.type === "course" ? "Kurs" : "Inspiration"} •{" "}
                    {item.source_or_provider}
                  </span>
                  <h4 style={{ margin: "0.25rem 0" }}>{item.title}</h4>
                  {item.summary && (
                    <p style={{ fontSize: "0.9rem", color: "#52525b" }}>
                      {item.summary}
                    </p>
                  )}

                  {item.type === "course" && item.total_price !== null && (
                    <p style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                      Pris: {item.total_price} {item.currency}
                      {item.price_per_hour
                        ? ` (${item.price_per_hour} ${item.currency}/tim)`
                        : ""}
                    </p>
                  )}

                  <div
                    style={{
                      display: "flex",
                      gap: "0.4rem",
                      flexWrap: "wrap",
                      marginTop: "0.5rem",
                    }}
                  >
                    {item.tags_and_elements.map((tag, i) => (
                      <span
                        key={i}
                        style={{
                          background: "#f4f4f5",
                          padding: "2px 8px",
                          borderRadius: "12px",
                          fontSize: "0.75rem",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {safeUrl ? (
                    <div style={{ marginTop: "0.65rem" }}>
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: "0.85rem",
                          color: "#2563eb",
                          textDecoration: "underline",
                          wordBreak: "break-all",
                        }}
                      >
                        Öppna specifik sida ({safeUrl}) ↗
                      </a>
                    </div>
                  ) : (
                    <p
                      style={{
                        marginTop: "0.65rem",
                        fontSize: "0.8rem",
                        color: "#a1a1aa",
                      }}
                    >
                      Ingen exakt undersida tillgänglig
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
