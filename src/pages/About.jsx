import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// "About us" page (Urdu and English). Also helps with Google AdSense approval.
const CONTENT = {
  ur: {
    title: 'ہمارے بارے میں',
    intro:
      'بندھن میرج کنسلٹنٹ 2016 سے رشتے کروانے کی خدمت انجام دے رہا ہے۔ تقریباً دس سال سے ہم خاندانوں کو ان کے بیٹوں اور بیٹیوں کے لیے مناسب رشتے تلاش کرنے میں مدد دے رہے ہیں۔ ہمارا کام چکوال سے شروع ہوا، اور اب اس ویب سائٹ کے ذریعے ہم پورے پاکستان کے خاندانوں کی خدمت کر رہے ہیں، تاکہ لوگ ملک کے کسی بھی حصے سے گھر بیٹھے رشتہ رجسٹر کر سکیں اور رشتے تلاش کر سکیں۔ بیرونِ ملک مقیم پاکستانیوں کے رشتے بھی ہمارے پاس موجود ہیں، جن میں برطانیہ، امریکہ، کینیڈا، آسٹریلیا اور عرب ممالک میں رہنے والے مرد و خواتین شامل ہیں۔',
    sections: [
      ['ہمارا مقصد', [
        'ہر خاندان کو عزت، اعتماد اور رازداری کے ساتھ مناسب رشتہ تلاش کرنے میں مدد دینا۔',
        'رشتے کا فیصلہ ہمیشہ خاندان کا اپنا ہوتا ہے، ہم صرف درست معلومات اور رابطہ فراہم کرتے ہیں۔',
      ]],
      ['ہم کیسے کام کرتے ہیں', [
        'اس وقت ضلع چکوال میں 90 میچ میکرز ہمارے ساتھ فیلڈ میں کام کر رہے ہیں، اور یہ نیٹ ورک اب پورے پاکستان میں پھیل رہا ہے۔',
        'خاندان اپنا رشتہ خود رجسٹر کر سکتے ہیں، یا ہمارے میچ میکرز کے ذریعے کروا سکتے ہیں۔',
        'ہر رشتہ دیکھ بھال کر منظور کیا جاتا ہے، تاکہ سائٹ پر درست معلومات رہیں۔',
        'لوگ عمر، تعلیم، ذات، شہر اور دوسری باتوں کے مطابق رشتہ تلاش کر سکتے ہیں۔',
        'مناسب رشتہ ملنے پر ہم دونوں خاندانوں کے درمیان رابطہ کرواتے ہیں۔',
      ]],
      ['ہمارا علاقہ: ضلع چکوال', [
        'ضلع چکوال میں تین تحصیلیں ہیں: چکوال (سب سے بڑی)، کلر کہار اور چوآ سیدن شاہ۔',
        'تینوں تحصیلوں کے شہروں اور گاؤں کو ملا کر ضلع کی آبادی تقریباً گیارہ لاکھ تیس ہزار ہے۔',
        'ہم ان تینوں تحصیلوں کے خاندانوں اور بیرونِ ملک رہنے والے چکوال کے پاکستانیوں کے رشتے کرواتے ہیں۔',
      ]],
      ['آپ کی رازداری', [
        'موبائل نمبر، پورا پتہ، والدین کے نام اور گاؤں کا نام دوسرے ممبرز کو نہیں دکھائے جاتے، اور دوسرے ممبرز کو تصویر صرف دھندلی نظر آتی ہے۔',
      ]],
    ],
    founder: 'کنسلٹنٹ: محمد آصف جاوید ملک',
    place: 'چکوال، پنجاب، پاکستان',
    contactText: 'رشتے کے سلسلے میں بات کرنے کے لیے ہمارے',
    contactLink: 'رابطہ صفحے',
    contactEnd: ' پر دیے گئے نمبر پر رابطہ کریں، یا',
    privacyLink: 'پرائیویسی پالیسی',
    privacyEnd: ' پڑھیں۔',
  },
  en: {
    title: 'About Us',
    intro:
      'Bandhan Marriage Consultant has been helping families find rishtas since 2016. For almost ten years we have been helping families find suitable matches for their sons and daughters. Our work began in Chakwal, and through this website we now serve families all over Pakistan, so people anywhere in the country can register a rishta and search for matches from home. We also have rishtas of overseas Pakistanis, men and women living in the UK, USA, Canada, Australia and the Arab countries.',
    sections: [
      ['Our aim', [
        'To help every family find a suitable match with respect, trust and privacy.',
        'The decision about a rishta always belongs to the family. We provide accurate information and arrange contact.',
      ]],
      ['How we work', [
        'Today 90 matchmakers work with us in the field in Chakwal district, and the network is now growing across Pakistan.',
        'Families can register a rishta themselves, or through one of our matchmakers.',
        'Every rishta is checked before it is approved, so the information on the website stays accurate.',
        'People can search by age, education, caste, city and more.',
        'When a suitable match is found, we arrange contact between the two families.',
      ]],
      ['Our area: Chakwal District', [
        'Chakwal district has three tehsils: Chakwal (the largest), Kallar Kahar and Choa Saidan Shah.',
        'Together, the towns and villages of the three tehsils have a population of about 1.13 million.',
        'We arrange rishtas for families in all three tehsils and for overseas Pakistanis from Chakwal.',
      ]],
      ['Your privacy', [
        'Mobile numbers, full addresses, parents\' names and village names are not shown to other members, and other members see photos only blurred.',
      ]],
    ],
    founder: 'Consultant: Muhammad Asif Javed Malik',
    place: 'Chakwal, Punjab, Pakistan',
    contactText: 'To talk to us about a rishta, call the number on our',
    contactLink: 'Contact page',
    contactEnd: ', or read our',
    privacyLink: 'Privacy Policy',
    privacyEnd: '.',
  },
};

export default function About() {
  const { lang } = useLang();
  const c = CONTENT[lang] || CONTENT.en;
  return (
    <div className="page policy-page">
      <h1>{c.title}</h1>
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
        <p><b>{c.founder}</b><br />{c.place}</p>
        <p>{c.contactText} <Link to="/contact">{c.contactLink}</Link>{c.contactEnd} <Link to="/privacy">{c.privacyLink}</Link>{c.privacyEnd}</p>
      </section>
    </div>
  );
}
