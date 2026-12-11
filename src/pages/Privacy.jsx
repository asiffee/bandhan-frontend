import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// Privacy Policy page (Urdu and English). Also needed for Google AdSense approval.
const UPDATED = '8 December 2026';

const CONTENT = {
  ur: {
    title: 'پرائیویسی پالیسی',
    updated: 'آخری تبدیلی',
    intro:
      'بندھن میرج کنسلٹنٹ (bandhanmc.com) آپ کی معلومات کی حفاظت کو بہت اہم سمجھتا ہے۔ اس صفحے پر بتایا گیا ہے کہ ہم کون سی معلومات لیتے ہیں، انہیں کس کام میں لاتے ہیں، اور آپ کے کیا اختیارات ہیں۔ یہ سائٹ استعمال کر کے آپ اس پالیسی سے اتفاق کرتے ہیں۔',
    sections: [
      ['ہم کون سی معلومات لیتے ہیں', [
        'رشتہ رجسٹر کرنے پر: نام، والد اور والدہ کا نام، عمر، جنس، قد، تعلیم، پیشہ، آمدن، ذات، مذہب، ازدواجی حیثیت، خاندان کی تفصیل، شہر اور پتہ، موبائل نمبر، تصاویر، اور جیسا رشتہ آپ چاہتے ہیں اس کی تفصیل۔',
        'اکاؤنٹ بنانے پر: صارف کا نام اور پاس ورڈ۔ پاس ورڈ ہم خفیہ (انکرپٹ) شکل میں رکھتے ہیں، اسے کوئی پڑھ نہیں سکتا، ہم بھی نہیں۔',
        'میچ میکر کی رجسٹریشن پر: نام، موبائل نمبر، تصویر، شہر یا گاؤں اور ضلع۔',
        'سبسکرائب کرنے پر: صرف نام اور موبائل نمبر۔',
      ]],
      ['یہ معلومات کس کام آتی ہیں', [
        'مناسب رشتے تلاش کرنے اور تجویز کرنے کے لیے۔',
        'آپ سے رابطہ کرنے اور رشتے کی درخواستوں کے بارے میں بتانے کے لیے۔',
        'سبسکرائبرز کو بندھن کی خبریں اور نئی معلومات بھیجنے کے لیے۔',
        'سائٹ کو محفوظ رکھنے اور غلط استعمال روکنے کے لیے۔',
      ]],
      ['آپ کی معلومات کون دیکھ سکتا ہے', [
        'رشتہ تلاش کرنے والوں کو صرف ضروری تفصیل دکھائی جاتی ہے۔ موبائل نمبر، پورا پتہ، والد اور والدہ کا نام اور گاؤں کا نام عام لوگوں اور ممبرز کو نہیں دکھایا جاتا۔',
        'تصویریں صرف ایڈمن اور میچ میکرز دیکھ سکتے ہیں، ممبرز اور عام لوگ نہیں۔',
        'ایڈمن اور متعلقہ میچ میکر رشتہ کروانے کے لیے پوری تفصیل دیکھ سکتے ہیں۔',
        'ہم آپ کی معلومات کسی کو بیچتے نہیں۔ قانون کے تقاضے کے سوا کسی تیسرے فریق کو نہیں دیتے۔',
      ]],
      ['اشتہارات اور کوکیز', [
        'اس سائٹ پر Google کے اشتہارات دکھائے جا سکتے ہیں۔ Google اور اس کے ساتھی آپ کے اس اور دوسری ویب سائٹس پر آنے کی بنیاد پر اشتہارات دکھانے کے لیے کوکیز استعمال کرتے ہیں۔',
        'آپ Google کی اشتہاری ترتیبات (adssettings.google.com) میں جا کر ذاتی نوعیت کے اشتہارات بند کر سکتے ہیں۔',
        'ہم Google Analytics استعمال کرتے ہیں تاکہ معلوم ہو کہ کتنے لوگ سائٹ پر آتے ہیں اور کس شہر یا ملک سے۔ اس میں آپ کا نام، فون نمبر یا رشتے کی تفصیل نہیں بھیجی جاتی۔',
        'سائٹ آپ کی پسند (جیسے اردو یا انگریزی) اور لاگ اِن یاد رکھنے کے لیے آپ کے براؤزر میں تھوڑی سی معلومات رکھتی ہے۔',
      ]],
      ['معلومات کی حفاظت', [
        'معلومات محفوظ سرورز پر رکھی جاتی ہیں اور سائٹ سے رابطہ محفوظ (HTTPS) کنکشن سے ہوتا ہے۔ پھر بھی انٹرنیٹ پر کوئی طریقہ سو فیصد محفوظ نہیں، اس لیے اپنا پاس ورڈ کسی کو نہ بتائیں۔',
      ]],
      ['آپ کے اختیارات', [
        'آپ اپنی تفصیل جب چاہیں درست یا تبدیل کر سکتے ہیں۔',
        'اگر آپ اپنا رشتہ، اکاؤنٹ یا سبسکرپشن ختم کروانا چاہیں تو ہم سے رابطہ کریں، ہم آپ کی معلومات ہٹا دیں گے۔',
      ]],
      ['عمر کی شرط', [
        'رشتہ رجسٹر کرنے کے لیے عمر کم از کم 18 سال ہونی چاہیے۔ کم عمر افراد کی معلومات ہم جان بوجھ کر نہیں رکھتے۔',
      ]],
      ['پالیسی میں تبدیلی', [
        'ہم وقتاً فوقتاً اس پالیسی میں تبدیلی کر سکتے ہیں۔ نئی پالیسی اسی صفحے پر تاریخ کے ساتھ لگائی جائے گی۔',
      ]],
    ],
    contactTitle: 'رابطہ',
    contactText: 'اس پالیسی کے بارے میں کوئی سوال ہو تو ہمارے',
    contactLink: 'رابطہ صفحے',
    contactEnd: ' پر دیے گئے نمبر پر رابطہ کریں۔',
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated',
    intro:
      'Bandhan Marriage Consultant (bandhanmc.com) takes the protection of your information seriously. This page explains what information we collect, how we use it, and what choices you have. By using this website you agree to this policy.',
    sections: [
      ['Information we collect', [
        'When you register a rishta: name, father\'s and mother\'s name, age, gender, height, education, occupation, income, caste, religion, marital status, family details, city and address, mobile number, photos, and the kind of match you are looking for.',
        'When you create an account: username and password. Passwords are stored in encrypted form; nobody can read them, including us.',
        'When a matchmaker registers: name, mobile number, photo, city or village, and district.',
        'When you subscribe: only your name and mobile number.',
      ]],
      ['How we use it', [
        'To find and suggest suitable matches.',
        'To contact you and tell you about rishta requests.',
        'To send subscribers news and updates about Bandhan.',
        'To keep the website safe and prevent misuse.',
      ]],
      ['Who can see your information', [
        'People searching for a match see only the necessary details. Mobile number, full address, father\'s and mother\'s names and village name are not shown to the public or to members.',
        'Photos can be seen only by the Admin and matchmakers, not by members or the public.',
        'The Admin and the relevant matchmaker can see full details in order to arrange matches.',
        'We do not sell your information, and we do not give it to third parties except where the law requires it.',
      ]],
      ['Advertising and cookies', [
        'This website may show Google ads. Google and its partners use cookies to show ads based on your visits to this and other websites.',
        'You can turn off personalised ads in Google\'s Ad Settings (adssettings.google.com).',
        'We use Google Analytics to learn how many people visit the website and from which city or country. Your name, phone number and rishta details are not sent to it.',
        'The website stores a small amount of information in your browser to remember your choices (such as Urdu or English) and keep you logged in.',
      ]],
      ['Keeping information safe', [
        'Information is kept on secure servers and the website uses a secure (HTTPS) connection. Still, no method on the internet is 100% safe, so never share your password with anyone.',
      ]],
      ['Your choices', [
        'You can correct or change your details at any time.',
        'If you want your rishta, account or subscription removed, contact us and we will delete your information.',
      ]],
      ['Age requirement', [
        'You must be at least 18 years old to register a rishta. We do not knowingly keep information about minors.',
      ]],
      ['Changes to this policy', [
        'We may update this policy from time to time. The new version will be posted on this page with its date.',
      ]],
    ],
    contactTitle: 'Contact',
    contactText: 'If you have any questions about this policy, please call the number on our',
    contactLink: 'Contact page',
    contactEnd: '.',
  },
};

export default function Privacy() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.en;
  return (
    <div className="page policy-page">
      <h1>{c.title}</h1>
      <p className="muted">{c.updated}: <span dir="ltr">{UPDATED}</span></p>
      <p>{c.intro}</p>
      {c.sections.map(([heading, points]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <ul>
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      ))}
      <section>
        <h2>{c.contactTitle}</h2>
        <p>{c.contactText} <Link to="/contact">{c.contactLink}</Link>{c.contactEnd}</p>
      </section>
    </div>
  );
}
