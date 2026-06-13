import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  floorArea: string;
  intendedUse: string;
  readinessLevel: string;
  plotStatus: string;
  authorityStatus: string;
  needsUtilities: string;
  hasPlans: string;
  timeline: string;
  message: string;
}

const optionLabels: Record<string, string> = {
  garazs: "Garázs",
  tarolo: "Tároló / műhely",
  nyaralo: "Nyaraló",
  lakoepulet: "Lakóépület",
  felujitas: "Felújítás / bővítés",
  "sajat-fejlesztes": "Saját fejlesztés",
  egyeb: "Egyéb",
  mellekepulet: "Melléképület / tárolás",
  udulo: "Üdülő",
  lako: "Lakó",
  uzleti: "Üzleti / műhely",
  "nem-tisztazott": "Még nem tisztázott",
  szerkezetkesz: "Szerkezetkész",
  kulcsrakesz: "Kulcsrakész",
  "gepeszet-elektromos": "Gépészettel és elektromos szereléssel",
  "sajat-telek": "Saját telek rendelkezésre áll",
  "vasarlas-alatt": "Telekvásárlás folyamatban",
  rendezendo: "Tereprendezés / bontás várható",
  "nincs-telek": "Még nincs telek",
  "hesz-ellenorizve": "HÉSZ / önkormányzat ellenőrizve",
  "egyszeru-bejelentes": "Egyszerű bejelentés várható / folyamatban",
  engedely: "Építési engedély várható / folyamatban",
  eljarasmentes: "Eljárásmentesnek tűnik",
  igen: "Igen",
  nem: "Nem",
  nincs: "Nincs",
  keszul: "Készül",
  azonnal: "Azonnal / 1 hónapon belül",
  "1-3-honap": "1-3 hónapon belül",
  "3-6-honap": "3-6 hónapon belül",
  kesobb: "Később",
};

function escapeHtml(value: string | undefined) {
  return (value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatValue(value: string | undefined, suffix = "") {
  if (!value) return "-";
  const label = optionLabels[value] || value;
  return `${escapeHtml(label)}${suffix}`;
}

function field(label: string, value: string) {
  return `
    <div class="field">
      <span class="label">${label}:</span>
      <span class="value">${value}</span>
    </div>
  `;
}

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is missing");
  }

  return new Resend(apiKey);
}

export async function POST(request: NextRequest) {
  try {
    const formData: QuoteFormData = await request.json();
    const resend = getResendClient();

    const adminFields = [
      field("Név", formatValue(formData.name)),
      field("Email", formatValue(formData.email)),
      field("Telefonszám", formatValue(formData.phone)),
      field("Projekt helyszíne", formatValue(formData.location)),
      field("Épület típusa", formatValue(formData.projectType)),
      field("Becsült hasznos alapterület", formatValue(formData.floorArea, " m²")),
      field("Tervezett rendeltetés", formatValue(formData.intendedUse)),
      field("Elvárt készültségi szint", formatValue(formData.readinessLevel)),
      field("Telek / helyszín állapota", formatValue(formData.plotStatus)),
      field("Hatósági státusz", formatValue(formData.authorityStatus)),
      field("Kell gépészet / elektromos", formatValue(formData.needsUtilities)),
      field("Van terv / vázlat", formatValue(formData.hasPlans)),
      field("Tervezett indulás", formatValue(formData.timeline)),
    ];

    const messageHtml = formData.message
      ? `
        <div class="field">
          <span class="label">Projektleírás:</span>
          <div class="value">${escapeHtml(formData.message).replace(/\n/g, "<br>")}</div>
        </div>
      `
      : "";

    const adminEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 640px; margin: 0 auto; padding: 20px; }
            .header { background-color: #FF3000; color: white; padding: 22px; text-align: center; }
            .content { background-color: #f9f9f9; padding: 24px; }
            .field { margin-bottom: 14px; }
            .label { font-weight: bold; color: #0F172A; display: inline-block; min-width: 190px; }
            .value { color: #555; }
            .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Új építési ajánlatkérés érkezett</h1>
            </div>
            <div class="content">
              ${adminFields.join("")}
              ${messageHtml}
            </div>
            <div class="footer">
              <p>Ez egy automatikus értesítés az AcuWall projektadatlapról.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 640px; margin: 0 auto; padding: 20px; }
            .header { background-color: #FF3000; color: white; padding: 30px; text-align: center; }
            .content { background-color: #f9f9f9; padding: 30px; }
            .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Köszönjük a projektadatokat!</h1>
            </div>
            <div class="content">
              <p>Kedves ${formatValue(formData.name)}!</p>
              <p>Köszönjük, hogy az AcuWall kulcsrakész szendvicspanel épület kivitelezése iránt érdeklődik.</p>
              <p>Az adatlapot megkaptuk, és munkatársunk <strong>24 órán belül</strong> felveszi Önnel a kapcsolatot a megadott elérhetőségeken.</p>
              <p>A projekt röviden:</p>
              <ul>
                <li>Helyszín: ${formatValue(formData.location)}</li>
                <li>Épülettípus: ${formatValue(formData.projectType)}</li>
                <li>Alapterület: ${formatValue(formData.floorArea, " m²")}</li>
                <li>Készültségi szint: ${formatValue(formData.readinessLevel)}</li>
              </ul>
              <p>A következő egyeztetésen a műszaki tartalmat, a hatósági utat, a telekállapotot és az ütemezést pontosítjuk.</p>
              <p>Ha sürgős kérdése van, hívjon minket a <strong>+36 30 830 5556</strong> telefonszámon.</p>
              <p style="margin-top: 30px;">Üdvözlettel,<br><strong>AcuWall csapata</strong></p>
            </div>
            <div class="footer">
              <p>AcuWall - Egy felelős. Egy szerződés. Egy kész épület.</p>
              <p>Email: acuwall@acuwall.hu | Telefon: +36 30 830 5556</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const adminEmail = await resend.emails.send({
      from: "AcuWall Ajánlatkérés <onboarding@resend.dev>",
      to: ["acuwall@acuwall.hu"],
      subject: `Új építési ajánlatkérés - ${formData.name}`,
      html: adminEmailHtml,
    });

    const customerEmail = await resend.emails.send({
      from: "AcuWall <onboarding@resend.dev>",
      to: [formData.email],
      subject: "Ajánlatkérés visszaigazolás - AcuWall",
      html: customerEmailHtml,
    });

    return NextResponse.json({
      success: true,
      message: "Emails sent successfully",
      adminEmailId: adminEmail.data?.id,
      customerEmailId: customerEmail.data?.id,
    });
  } catch (error) {
    console.error("Error sending emails:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send emails",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
