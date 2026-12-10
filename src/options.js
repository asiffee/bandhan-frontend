// Dropdown choices. The stored value is the English word; the label is translated.
export const RELIGIONS = ['Sunni', 'Shia', 'Ahle Hadith', 'Other'];
// 'Never Married' is shown as "Single" (کنوارا / کنواری); the stored value stays the same.
export const MARITAL = ['Never Married', 'Divorced', 'Widowed', 'Second Marriage'];
// Education levels (stored in English; the label is translated).
// A person has one degree, so each is its own choice.
export const EDUCATION = ['Under Matric', 'Matric', 'FA', 'FSc', 'BA', 'BSc', 'BS', 'MA', 'MSc', 'MS', 'MPhil', 'PhD', 'Post Doctorate', 'MBBS', 'Engineer', 'LLB', 'Hafiz/Alim', 'Other'];
// Older profiles may still carry the joined values; they are shown as they are.
export const OLD_EDUCATION = ['FA/FSc', 'BA/BSc/BS', 'MA/MSc', 'MPhil/PhD'];
export const isKnownEducation = (v) => EDUCATION.includes(v) || OLD_EDUCATION.includes(v);
// The search and "Kaisa rishta chahiye" keep the joined levels: BA, BSc or BS are all one level there.
export const EDUCATION_LEVELS = ['Under Matric', 'Matric', 'FA/FSc', 'BA/BSc/BS', 'MA/MSc', 'MPhil/PhD', 'MBBS', 'Engineer', 'LLB', 'Hafiz/Alim', 'Other'];
export const CASTE_GROUPS = ['zamindar', 'dastkar'];
// Castes in their two groups (same English names as the server's config/castes.js).
export const CASTES = {
  zamindar: ['Mair Minhas', 'Gondal', 'Awan', 'Rajput', 'Janjua', 'Jatt', 'Bhatti', 'Ghuman', 'Khokhar'],
  dastkar: ['Mistri', 'Teli', 'Kumhar', 'Mochi', 'Nai', 'Mirasi', 'Musalli', 'Pauli', 'Darzi', 'Maliyar'],
};
export const casteGroupOf = (c) => CASTE_GROUPS.find((g) => CASTES[g].includes(c)) || '';
// Age groups for the search, five years each.
export const AGE_BANDS = ['18-22', '23-27', '28-32', '33-37', '38-42', '43-47', '48-52', '53+'];
export const hasChildrenQuestion = (status) => !!status && status !== 'Never Married';
export const PROPOSAL_STATUSES = ['pending', 'accepted', 'rejected', 'married'];

// Countries most people will pick come first, then all others A–Z.
const TOP = ['Pakistan', 'Saudi Arabia', 'United Arab Emirates', 'United Kingdom', 'United States', 'Canada', 'Qatar', 'Oman', 'Kuwait', 'Bahrain', 'Australia', 'Germany', 'Italy', 'Spain', 'France', 'Norway', 'Denmark', 'Malaysia'];
const ALL = ['Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Guatemala', 'Guinea', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Italy', 'Ivory Coast', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Libya', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Mauritania', 'Mauritius', 'Mexico', 'Moldova', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saudi Arabia', 'Senegal', 'Serbia', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Somalia', 'South Africa', 'South Korea', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Togo', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'];
export const COUNTRIES = [...TOP, ...ALL.filter((c) => !TOP.includes(c))];

// Pakistan: provinces, and district suggestions for each (you can still type any name).
export const PK_PROVINCES = {
  'Punjab': ['Attock', 'Bahawalnagar', 'Bahawalpur', 'Bhakkar', 'Chakwal', 'Chiniot', 'Dera Ghazi Khan', 'Faisalabad', 'Gujranwala', 'Gujrat', 'Hafizabad', 'Jhang', 'Jhelum', 'Kasur', 'Khanewal', 'Khushab', 'Lahore', 'Layyah', 'Lodhran', 'Mandi Bahauddin', 'Mianwali', 'Multan', 'Muzaffargarh', 'Nankana Sahib', 'Narowal', 'Okara', 'Pakpattan', 'Rahim Yar Khan', 'Rajanpur', 'Rawalpindi', 'Sahiwal', 'Sargodha', 'Sheikhupura', 'Sialkot', 'Talagang', 'Toba Tek Singh', 'Vehari', 'Murree', 'Taunsa', 'Kot Addu', 'Wazirabad'],
  'Sindh': ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Mirpur Khas', 'Nawabshah (Shaheed Benazirabad)', 'Dadu', 'Jacobabad', 'Khairpur', 'Ghotki', 'Shikarpur', 'Thatta', 'Badin', 'Sanghar', 'Tharparkar', 'Umerkot', 'Naushahro Feroze', 'Kashmore', 'Jamshoro', 'Matiari', 'Tando Allahyar', 'Tando Muhammad Khan', 'Sujawal', 'Qambar Shahdadkot'],
  'Khyber Pakhtunkhwa': ['Peshawar', 'Mardan', 'Swabi', 'Nowshera', 'Charsadda', 'Kohat', 'Karak', 'Bannu', 'Lakki Marwat', 'Dera Ismail Khan', 'Tank', 'Abbottabad', 'Haripur', 'Mansehra', 'Battagram', 'Kohistan', 'Swat', 'Shangla', 'Buner', 'Malakand', 'Lower Dir', 'Upper Dir', 'Chitral', 'Hangu', 'Torghar', 'Bajaur', 'Khyber', 'Kurram', 'Mohmand', 'Orakzai', 'North Waziristan', 'South Waziristan'],
  'Balochistan': ['Quetta', 'Gwadar', 'Turbat (Kech)', 'Khuzdar', 'Sibi', 'Zhob', 'Loralai', 'Chaman', 'Pishin', 'Mastung', 'Kalat', 'Nushki', 'Chagai', 'Kharan', 'Panjgur', 'Lasbela', 'Jaffarabad', 'Naseerabad', 'Dera Bugti', 'Kohlu', 'Barkhan', 'Musakhel', 'Killa Saifullah', 'Ziarat', 'Awaran', 'Washuk'],
  'Islamabad Capital Territory': ['Islamabad'],
  'Azad Jammu & Kashmir': ['Muzaffarabad', 'Mirpur', 'Kotli', 'Bhimber', 'Bagh', 'Poonch (Rawalakot)', 'Sudhnoti', 'Neelum', 'Hattian Bala', 'Haveli'],
  'Gilgit-Baltistan': ['Gilgit', 'Skardu', 'Hunza', 'Nagar', 'Ghizer', 'Ghanche', 'Diamer', 'Astore', 'Shigar', 'Kharmang'],
};

// Urdu names of common districts, so "Chakwal" and "چکوال" count as the same place.
export const PLACE_UR = { 'Attock': 'اٹک', 'Bahawalnagar': 'بہاولنگر', 'Bahawalpur': 'بہاولپور', 'Bhakkar': 'بھکر', 'Chakwal': 'چکوال', 'Chiniot': 'چنیوٹ', 'Dera Ghazi Khan': 'ڈیرہ غازی خان', 'Faisalabad': 'فیصل آباد', 'Gujranwala': 'گوجرانوالہ', 'Gujrat': 'گجرات', 'Hafizabad': 'حافظ آباد', 'Jhang': 'جھنگ', 'Jhelum': 'جہلم', 'Kasur': 'قصور', 'Khanewal': 'خانیوال', 'Khushab': 'خوشاب', 'Lahore': 'لاہور', 'Layyah': 'لیہ', 'Lodhran': 'لودھراں', 'Mandi Bahauddin': 'منڈی بہاؤالدین', 'Mianwali': 'میانوالی', 'Multan': 'ملتان', 'Muzaffargarh': 'مظفر گڑھ', 'Nankana Sahib': 'ننکانہ صاحب', 'Narowal': 'نارووال', 'Okara': 'اوکاڑہ', 'Pakpattan': 'پاکپتن', 'Rahim Yar Khan': 'رحیم یار خان', 'Rajanpur': 'راجن پور', 'Rawalpindi': 'راولپنڈی', 'Sahiwal': 'ساہیوال', 'Sargodha': 'سرگودھا', 'Sheikhupura': 'شیخوپورہ', 'Sialkot': 'سیالکوٹ', 'Talagang': 'تلہ گنگ', 'Toba Tek Singh': 'ٹوبہ ٹیک سنگھ', 'Vehari': 'وہاڑی', 'Murree': 'مری', 'Taunsa': 'تونسہ', 'Kot Addu': 'کوٹ ادو', 'Wazirabad': 'وزیر آباد', 'Karachi': 'کراچی', 'Hyderabad': 'حیدرآباد', 'Sukkur': 'سکھر', 'Larkana': 'لاڑکانہ', 'Khairpur': 'خیرپور', 'Peshawar': 'پشاور', 'Mardan': 'مردان', 'Abbottabad': 'ایبٹ آباد', 'Quetta': 'کوئٹہ', 'Islamabad': 'اسلام آباد', 'Mirpur': 'میرپور', 'Muzaffarabad': 'مظفرآباد', 'Kotli': 'کوٹلی', 'Pindi': 'راولپنڈی' };
export const placeKey = (v) => {
  const s = String(v || '').trim();
  const hit = Object.keys(PLACE_UR).find((k) => k.toLowerCase() === s.toLowerCase());
  return (hit ? PLACE_UR[hit] : s).replace(/\s+/g, '').toLowerCase();
};

// "Kaisa rishta chahiye" choices. 'any' means the family has no condition.
export const PREF_EDUCATION = ['any', 'Matric', 'FA/FSc', 'BA/BSc/BS', 'MA/MSc', 'MPhil/PhD', 'MBBS', 'Engineer', 'LLB', 'Hafiz/Alim'];
export const COMPLEXIONS = ['fair', 'wheatish', 'dusky'];
export const EMPLOYMENTS = ['government', 'private', 'business'];
// Heights 4'6" to 6'6", stored like "5-4" (5 feet 4 inches).
export const HEIGHTS = Array.from({ length: 25 }, (_, i) => { const n = 54 + i; return `${Math.floor(n / 12)}-${n % 12}`; });
export const PREF_AGES = Array.from({ length: 53 }, (_, i) => String(18 + i));
