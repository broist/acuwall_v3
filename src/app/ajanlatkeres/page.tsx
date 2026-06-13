import QuoteForm from "@/components/quote/QuoteForm";

export default function QuotePage() {
  return (
    <section className="min-h-screen bg-primary pt-32 pb-20" data-testid="quote-page">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-4">
              Ajánlatkérés
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="quote-page-title">
              Küldje el a projekt alapadatait
            </h1>
            <p className="text-light-gray text-lg">
              A pontos ajánlat a műszaki tartalom, a hatósági út, a helyszín és az elvárt
              készültségi szint alapján készül. Az adatlap a gyors előszűréshez kell.
            </p>
          </div>

          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
