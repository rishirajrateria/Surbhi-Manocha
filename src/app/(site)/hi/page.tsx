import { People } from "@/components/people";
import Link from "next/link";
import { CopyPhone } from "@/components/client";
import { Phone, WhatsApp } from "@/components/icons";
import { Banner, Faq, JsonLd, waLink } from "@/components/ui";
import { HINDI_CONCERNS } from "@/content/concerns";
import { clinicSchema, faqSchema, meta } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = meta({
  title: "मेरठ में मनोवैज्ञानिक और काउंसलर | सुरभि मनोचा",
  absolute: true,
  description: "मेरठ में मनोवैज्ञानिक सुरभि मनोचा से चिंता, अवसाद, बच्चों की परेशानी, परीक्षा का तनाव और रिश्तों पर बात करें। क्लिनिक में या पूरे उत्तर प्रदेश में ऑनलाइन।",
  path: "/hi",
  languages: { "en-IN": "/", "hi-IN": "/hi" },
});
const SERVICES = [
  ["individual-counselling", "व्यक्तिगत काउंसलिंग", "चिंता, उदासी, घबराहट, ओसीडी, काम का तनाव"],
  ["couple-counselling", "पति-पत्नी की काउंसलिंग", "झगड़े, दूरी, भरोसा, शादी से पहले की बात"],
  ["family-counselling", "पारिवारिक काउंसलिंग", "संयुक्त परिवार, बँटवारा, बड़ों और बच्चों के बीच तनाव"],
  ["child-counselling", "बच्चों की काउंसलिंग", "ज़िद, डर, स्कूल न जाना, पढ़ाई में मन न लगना"],
  ["adolescent-counselling", "किशोरों की काउंसलिंग", "परीक्षा का दबाव, मोबाइल की लत, नशा, आत्मविश्वास"],
  ["career-counselling", "करियर मार्गदर्शन", "दसवीं और बारहवीं के बाद सही विषय और कोर्स"],
  ["iq-testing", "आईक्यू टेस्ट", "बच्चे की सोचने और सीखने की क्षमता को समझना"],
  ["personality-testing", "व्यक्तित्व परीक्षण", "अपने स्वभाव और व्यवहार को पहचानना"],
  ["neurodevelopmental-assessment", "ऑटिज़्म, एडीएचडी और सीखने की कठिनाई की जाँच", "बच्चों और किशोरों का विस्तृत आकलन"],
  ["chronic-health-counselling", "पीसीओएस, आईबीएस और लंबी बीमारी", "बीमारी के साथ आने वाले तनाव में सहारा"],
  ["pregnancy-postpartum-counselling", "गर्भावस्था और प्रसव के बाद", "माँ बनने से पहले और बाद का मानसिक स्वास्थ्य"],
];
const FAQS = [
  { q: "क्या काउंसलिंग हिंदी में होती है?", a: "हाँ। आप हिंदी, अंग्रेज़ी या दोनों में बात कर सकते हैं।" },
  { q: "क्या मेरी बात गोपनीय रहेगी?", a: "हाँ। आपकी बात गोपनीय रहती है। केवल तब अपवाद होता है जब किसी की जान को गंभीर ख़तरा हो या क़ानून की ज़रूरत हो।" },
  { q: "मनोवैज्ञानिक और मनोचिकित्सक में क्या अंतर है?", a: "मनोचिकित्सक (साइकियाट्रिस्ट) डॉक्टर होते हैं और दवा लिखते हैं। मनोवैज्ञानिक बातचीत से थेरेपी और मानसिक आकलन करते हैं। ज़रूरत होने पर दोनों की मदद ली जा सकती है।" },
  { q: "मैं मेरठ से बाहर रहता हूँ। क्या ऑनलाइन बात हो सकती है?", a: "हाँ। उत्तर प्रदेश के किसी भी ज़िले से वीडियो या फ़ोन पर सत्र हो सकता है। आईक्यू और विकास संबंधी जाँच के लिए एक बार मेरठ आना होगा।" },
  { q: "फ़ीस कितनी है?", a: "फ़ीस इस पर निर्भर करती है कि आपको काउंसलिंग चाहिए या जाँच। कृपया फ़ोन या व्हाट्सऐप पर पूछ लें। बुकिंग से पहले आपको पूरी जानकारी दी जाएगी।" },
];

export default async function Hindi() {
  const s = await getSettings();
  return (
    <div lang="hi">
      <JsonLd data={[clinicSchema(s), { ...faqSchema(FAQS), inLanguage: "hi" }]} />
      <div className="wrap page-top" data-zone="page top">
        <h1 style={{ lineHeight: 1.25, letterSpacing: 0 }}>मेरठ में मनोवैज्ञानिक, सुरभि मनोचा</h1>
        <p className="lede">मन भारी हो तो किसी से बात करना कमज़ोरी नहीं है। बच्चों, किशोरों, बड़ों, पति-पत्नी और परिवारों के लिए काउंसलिंग, मेरठ के क्लिनिक में या घर बैठे ऑनलाइन।</p>
        <div className="btns">
          <Link href="/book" className="btn">समय चुनें</Link>
          <a href={waLink(s)} className="btn wa" target="_blank" rel="noopener"><WhatsApp />व्हाट्सऐप</a>
          <a href={`tel:${s.phone}`} className="btn ghost"><Phone />कॉल करें</a>
        </div>
      </div>
      <People />
      <section className="section tint">
        <div className="wrap">
          <div className="head"><h2 style={{ lineHeight: 1.35 }}>हम किन बातों में मदद करते हैं</h2></div>
          <dl className="helps">{SERVICES.map(([k, t, d]) => <div key={k}><dt><Link className="link" href={`/services/${k}`}>{t}</Link></dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap two">
          <h2 style={{ lineHeight: 1.35 }}>हिंदी में पढ़ें</h2>
          <ul className="chips">{HINDI_CONCERNS.map((c) => <li key={c.slug}><Link href={`/hi/${c.slug}`}>{c.title}</Link></li>)}</ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap two">
          <h2 style={{ lineHeight: 1.35 }}>सुरभि मनोचा के बारे में</h2>
          <div className="prose-lines">
            <p>सुरभि ने दिल्ली विश्वविद्यालय से एप्लाइड साइकोलॉजी (क्लिनिकल) में मास्टर्स किया है, और महिला एवं बाल विकास मंत्रालय के संस्थान एनआईपीसीसीडी से बाल मार्गदर्शन और काउंसलिंग में विशेष प्रशिक्षण लिया है।</p>
            <p>क्लिनिक का पता: पहली मंज़िल, 310, वेस्टर्न कचहरी रोड, बॉम्बे पेंट हाउस के पास, चौबे कंपाउंड, बेगमबाग, मेरठ।</p>
            <p>फ़ोन: <CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></p>
            <p>आपात स्थिति में 112 पर कॉल करें। मुफ़्त मानसिक स्वास्थ्य सहायता के लिए टेली मानस 14416 दिन-रात उपलब्ध है।</p>
          </div>
        </div>
      </section>
      <section className="section tint"><div className="wrap"><Faq items={FAQS} title="अक्सर पूछे जाने वाले सवाल" /></div></section>
      <Banner hindi title="एक फ़ोन से शुरुआत कीजिए।" text="कॉल कीजिए, व्हाट्सऐप भेजिए, या अपना नंबर छोड़ दीजिए। हम आपको फ़ोन करेंगे।" />
    </div>
  );
}
