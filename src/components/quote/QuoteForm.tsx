"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  location: "",
  projectType: "",
  floorArea: "",
  intendedUse: "",
  readinessLevel: "",
  plotStatus: "",
  authorityStatus: "",
  needsUtilities: "",
  hasPlans: "",
  timeline: "",
  message: "",
};

export default function QuoteForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/send-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        setError("Hiba történt az ajánlatkérés elküldése során. Kérjük, próbálja újra.");
      }
    } catch (err) {
      setError("Hiba történt az ajánlatkérés elküldése során. Kérjük, próbálja újra.");
      console.error("Error submitting form:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 border border-white/10 rounded-lg p-12 text-center"
        data-testid="quote-success-message"
      >
        <CheckCircle className="mx-auto text-green-500 mb-6" size={64} />
        <h2 className="text-2xl font-bold mb-4">Köszönjük az ajánlatkérést!</h2>
        <p className="text-light-gray mb-6">
          Megkaptuk a projekt alapadatait. Hamarosan egyeztetünk a műszaki tartalomról,
          a hatósági útról és a következő lépésekről.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData(initialFormData);
          }}
          className="btn-secondary"
          data-testid="quote-new-request-button"
        >
          Új projektadatlap
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white/5 border border-white/10 rounded-lg p-8 md:p-12 space-y-6"
      data-testid="quote-form"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name">Név *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-input-name"
          />
        </div>
        <div>
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-input-email"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone">Telefonszám *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-input-phone"
          />
        </div>
        <div>
          <label htmlFor="location">Projekt helyszíne *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full"
            placeholder="Település, kerület vagy helyrajzi szám"
            data-testid="quote-input-location"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="projectType">Épület típusa *</label>
          <select
            id="projectType"
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-project-type"
          >
            <option value="">Válasszon típust</option>
            <option value="garazs">Garázs</option>
            <option value="tarolo">Tároló / műhely</option>
            <option value="nyaralo">Nyaraló</option>
            <option value="lakoepulet">Lakóépület</option>
            <option value="felujitas">Felújítás / bővítés</option>
            <option value="sajat-fejlesztes">Saját fejlesztés</option>
            <option value="egyeb">Egyéb</option>
          </select>
        </div>
        <div>
          <label htmlFor="floorArea">Becsült hasznos alapterület (m²) *</label>
          <input
            type="number"
            id="floorArea"
            name="floorArea"
            value={formData.floorArea}
            onChange={handleChange}
            required
            min="1"
            className="w-full"
            data-testid="quote-input-floor-area"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="intendedUse">Tervezett rendeltetés *</label>
          <select
            id="intendedUse"
            name="intendedUse"
            value={formData.intendedUse}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-intended-use"
          >
            <option value="">Válasszon rendeltetést</option>
            <option value="mellekepulet">Melléképület / tárolás</option>
            <option value="udulo">Üdülő</option>
            <option value="lako">Lakó</option>
            <option value="uzleti">Üzleti / műhely</option>
            <option value="nem-tisztazott">Még nem tisztázott</option>
          </select>
        </div>
        <div>
          <label htmlFor="readinessLevel">Elvárt készültségi szint *</label>
          <select
            id="readinessLevel"
            name="readinessLevel"
            value={formData.readinessLevel}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-readiness"
          >
            <option value="">Válasszon szintet</option>
            <option value="szerkezetkesz">Szerkezetkész</option>
            <option value="kulcsrakesz">Kulcsrakész</option>
            <option value="gepeszet-elektromos">Gépészettel és elektromos szereléssel</option>
            <option value="nem-tisztazott">Még nem tisztázott</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="plotStatus">Telek / helyszín állapota *</label>
          <select
            id="plotStatus"
            name="plotStatus"
            value={formData.plotStatus}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-plot-status"
          >
            <option value="">Válasszon állapotot</option>
            <option value="sajat-telek">Saját telek rendelkezésre áll</option>
            <option value="vasarlas-alatt">Telekvásárlás folyamatban</option>
            <option value="rendezendo">Tereprendezés / bontás várható</option>
            <option value="nincs-telek">Még nincs telek</option>
          </select>
        </div>
        <div>
          <label htmlFor="authorityStatus">Hatósági státusz *</label>
          <select
            id="authorityStatus"
            name="authorityStatus"
            value={formData.authorityStatus}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-authority-status"
          >
            <option value="">Válasszon státuszt</option>
            <option value="nem-tisztazott">Még nem tisztázott</option>
            <option value="hesz-ellenorizve">HÉSZ / önkormányzat ellenőrizve</option>
            <option value="egyszeru-bejelentes">Egyszerű bejelentés várható / folyamatban</option>
            <option value="engedely">Építési engedély várható / folyamatban</option>
            <option value="eljarasmentes">Eljárásmentesnek tűnik</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="needsUtilities">Kell gépészet / elektromos? *</label>
          <select
            id="needsUtilities"
            name="needsUtilities"
            value={formData.needsUtilities}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-utilities"
          >
            <option value="">Válasszon</option>
            <option value="igen">Igen</option>
            <option value="nem">Nem</option>
            <option value="nem-tisztazott">Még nem tisztázott</option>
          </select>
        </div>
        <div>
          <label htmlFor="hasPlans">Van terv / vázlat? *</label>
          <select
            id="hasPlans"
            name="hasPlans"
            value={formData.hasPlans}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-plans"
          >
            <option value="">Válasszon</option>
            <option value="igen">Igen</option>
            <option value="nincs">Nincs</option>
            <option value="keszul">Készül</option>
          </select>
        </div>
        <div>
          <label htmlFor="timeline">Tervezett indulás *</label>
          <select
            id="timeline"
            name="timeline"
            value={formData.timeline}
            onChange={handleChange}
            required
            className="w-full"
            data-testid="quote-select-timeline"
          >
            <option value="">Válasszon</option>
            <option value="azonnal">Azonnal / 1 hónapon belül</option>
            <option value="1-3-honap">1-3 hónapon belül</option>
            <option value="3-6-honap">3-6 hónapon belül</option>
            <option value="kesobb">Később</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message">Projektleírás</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full resize-none"
          placeholder="Röviden írja le az elképzelt épületet, különleges igényeket, meglévő terveket vagy helyszíni kötöttségeket..."
          data-testid="quote-input-message"
        />
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-400">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        data-testid="quote-submit-button"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Küldés...
          </>
        ) : (
          <>
            <Send size={18} />
            Projektadatok elküldése
          </>
        )}
      </button>
    </motion.form>
  );
}
