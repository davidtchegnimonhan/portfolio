import { Document, Image, Link, Page, renderToBuffer, StyleSheet, Text, View } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { hasLocale, LOCALES } from "@/i18n/config";
import { SITE_URL } from "@/lib/env";
import { getCv, getCvContact } from "@/lib/cms";

/** Le CV est généré au build : il suit toujours l'URL du site (NEXT_PUBLIC_SITE_URL) et le contenu. */
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const ink = "#151311";
const mute = "#6d6559";
const accent = "#5a45d4";
const line = "#d3c7b2";

const s = StyleSheet.create({
  page: { paddingTop: 34, paddingBottom: 34, paddingHorizontal: 36, fontFamily: "Helvetica", fontSize: 9.5, color: ink, lineHeight: 1.27 },
  header: { flexDirection: "row", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: ink, paddingBottom: 11 },
  name: { fontFamily: "Helvetica-Bold", fontSize: 20, letterSpacing: 0.25, lineHeight: 1.1 },
  headline: { marginTop: 5, fontSize: 10.3, color: accent },
  contact: { marginTop: 4, color: mute, fontSize: 8.4 },
  link: { color: ink, textDecoration: "none" },
  qrBox: { alignItems: "center", width: 72 },
  qr: { width: 56, height: 56 },
  qrCaption: { marginTop: 3, fontSize: 6.8, color: mute, textAlign: "center" },
  columns: { flexGrow: 1, flexDirection: "row", gap: 20, marginTop: 3 },
  column: { flex: 1, justifyContent: "space-between" },
  section: { marginTop: 10 },
  heading: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8.6,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    color: accent,
    borderBottomWidth: 0.6,
    borderBottomColor: line,
    paddingBottom: 3,
    marginBottom: 5,
  },
  entry: { marginBottom: 5 },
  entryHead: { flexDirection: "row", justifyContent: "space-between" },
  entryTitle: { flex: 1, fontFamily: "Helvetica-Bold" },
  meta: { color: mute, fontSize: 7.8, textAlign: "right", marginLeft: 4 },
  row: { flexDirection: "row", marginBottom: 3 },
  rowLabel: { width: 76, fontFamily: "Helvetica-Bold" },
  rowText: { flex: 1 },
});

type Entry = { title: string; meta?: string; text: string };

function Entries({ items }: { items: Entry[] }) {
  return (
    <>
      {items.map((item) => (
        <View key={item.title} style={s.entry} wrap={false}>
          <View style={s.entryHead}>
            <Text style={s.entryTitle}>{item.title}</Text>
            {item.meta ? <Text style={s.meta}>{item.meta}</Text> : null}
          </View>
          {item.text ? <Text>{item.text}</Text> : null}
        </View>
      ))}
    </>
  );
}

function Rows({ items }: { items: { label: string; text: string }[] }) {
  return (
    <>
      {items.map((item) => (
        <View key={item.label} style={s.row}>
          <Text style={s.rowLabel}>{item.label}</Text>
          <Text style={s.rowText}>{item.text}</Text>
        </View>
      ))}
    </>
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/api/cv/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response("Not found", { status: 404 });

  const [cv, contact] = await Promise.all([getCv(lang), getCvContact()]);
  const portfolioUrl = `${SITE_URL}/${lang}`;
  const qr = await QRCode.toDataURL(portfolioUrl, { margin: 0, width: 360, color: { dark: ink, light: "#ffffff" } });

  const buffer = await renderToBuffer(
    <Document title={`CV ${contact.name}`} author={contact.name} language={lang}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <View style={{ flex: 1, paddingRight: 16 }}>
            <Text style={s.name}>{contact.name}</Text>
            <Text style={s.headline}>{cv.headline}</Text>
            <Text style={s.contact}>
              <Link src={`mailto:${contact.email}`} style={s.link}>
                {contact.email}
              </Link>
              {`  |  ${cv.labels.phone} ${contact.phone}  |  ${cv.location}`}
            </Text>
            <Text style={s.contact}>
              <Link src={`https://${contact.githubHandle}`} style={s.link}>
                {contact.githubHandle}
              </Link>
              {`  |  Hack The Box ${contact.hacktheboxHandle}  |  TryHackMe ${contact.tryhackmeHandle}`}
            </Text>
            <Text style={s.contact}>
              {`${cv.labels.portfolio} : `}
              <Link src={portfolioUrl} style={{ ...s.link, color: accent }}>
                {portfolioUrl.replace("https://", "")}
              </Link>
            </Text>
          </View>
          <View style={s.qrBox}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- composant PDF, pas une balise img HTML */}
            <Image src={qr} style={s.qr} />
            <Text style={s.qrCaption}>{cv.labels.scan}</Text>
          </View>
        </View>

        <View style={s.columns}>
          <View style={s.column}>
            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.profile}</Text>
              <Text>{cv.profile}</Text>
            </View>

            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.experience}</Text>
              <Entries items={cv.experience} />
            </View>

            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.projects}</Text>
              <Entries items={cv.projects} />
            </View>
          </View>

          <View style={s.column}>
            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.skills}</Text>
              <Rows items={cv.skills} />
            </View>

            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.certifications}</Text>
              {cv.certifications.map((certification) => (
                <Text key={certification}>{`•  ${certification}`}</Text>
              ))}
            </View>

            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.education}</Text>
              <Entries items={cv.education} />
            </View>

            <View style={s.section}>
              <Text style={s.heading}>{cv.labels.more}</Text>
              <Rows items={cv.more} />
            </View>
          </View>
        </View>
      </Page>
    </Document>,
  );

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="CV-David-Tchegnimonhan-${lang.toUpperCase()}.pdf"`,
    },
  });
}
