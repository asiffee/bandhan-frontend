import { createContext, useContext, useEffect, useState } from 'react';

// All website wording in English and Urdu. Change any Urdu text here.
const text = {
  en: {
    searchNav: 'Search Rishta', searchTitle: 'Search Rishtas', searchNote: 'See which rishtas are on Bandhan. Photos are blurred, and phone numbers, addresses and village names are never shown. Register to send a rishta request.',
    lookingFor: 'Looking for', anyOpt: 'Any', advancedSearch: 'More filters (Advanced search)', basicSearch: 'Fewer filters (Basic search)', resultsFound: 'Profiles found', joinToContact: 'Liked a profile? Register your rishta to send a request.', quickSearch: 'Search now',
    brand1: 'Bandhan', brand2: 'Marriage Consultant', switchLang: 'اردو',
    home: 'Home', contact: 'Contact', login: 'Login', register: 'Register', logout: 'Logout',
    adminPanel: 'Admin Panel', mmPanel: 'Matchmaker Panel', memberPanel: 'My Panel',
    heroTitle: 'Find the Right Match, The Trusted Way',
    heroText: 'Bandhan Marriage Consultant connects families through a trusted network of matchmakers.',
    heroRegister: 'Register Your Rishta', heroLogin: 'Login',
    latest: 'Latest Updates', loading: 'Loading...', noPosts: 'No posts yet. Please check back soon.',
    contactTitle: 'Contact Us', consultant: 'Consultant', phone: 'Phone', address: 'Address',
    consultantName: 'Muhammad Asif Javed Malik', phoneValue: '+92 331 1060946',
    addressValue: 'Mohalla Basti Allah Wali, opposite Misali Pre Cadet School, near 15 Chowk, Chakwal, Punjab, Pakistan',
    contactTab: 'Contact Page', contactSettingsTitle: 'Contact Page Details',
    contactSettingsNote: 'Whatever you save here is shown on the website\'s Contact page.',
    photo: 'Photo', choosePhoto: 'Choose a new photo', removePhoto: 'Remove photo', save: 'Save',
    saved: 'Saved. The Contact page now shows these details.', saving: 'Saving...',
    username: 'Username', password: 'Password', passwordHint: 'Password (at least 6 characters)',
    noAccount: 'Looking for a rishta?', registerHere: 'Register here',
    areMM: 'Are you a matchmaker?', mmRegisterHere: 'Matchmaker registration',
    memberRegTitle: 'Register Your Rishta', memberRegNote: 'Fill in your details. Your profile will be shown to others after the Admin approves it.',
    accountSection: 'Login details', createAccount: 'Create Account',
    mmRegTitle: 'Matchmaker Registration', fullNameShort: 'Full Name',
    cityVillage: 'Village / City', district: 'District', mmGender: 'Male or Female', mmListTab: 'Matchmakers', mmListNote: 'All approved matchmakers. Members cannot see this list.', maleOpt: 'Male', femaleOpt: 'Female', choose: 'Choose...', yourPhoto: 'Your photo', myDetails: 'My Details',
    detailsNeeded: 'Please add your photo, male or female, village or city, and district. Members cannot see these.', detailsSaved: 'Your details are saved.',
    mmPendingMsg: 'Thank you! Your account will be active after the Admin approves it.',
    // profile fields
    profileFor: 'Profile of', groomOpt: 'Groom (Male)', brideOpt: 'Bride (Female)',
    fullName: 'Full Name *', fatherName: "Father's Name", age: 'Age', caste: 'Caste',
    religion: 'Sect', country: 'Country', state: 'State / Province', city: 'City / District', location: 'Location', mapTitle: 'Find us on the map', openMap: 'Open in Google Maps',
    village: 'Village', address: 'Address', education: 'Education', occupation: 'Occupation',
    height: "Height (e.g. 5'8\")", marital: 'Marital Status',
    sisters: 'Number of Sisters', brothers: 'Number of Brothers',
    fatherAlive: 'Father Alive?', motherAlive: 'Mother Alive?', yes: 'Yes', no: 'No',
    household: 'Household Members', about: 'About', partnerPref: 'Partner Preference', photo: 'Photo',
    choose: '— Choose —',
    'opt.Sunni': 'Sunni', 'opt.Shia': 'Shia', 'opt.Ahle Hadith': 'Ahle Hadith', 'opt.Other': 'Other',
    'opt.Never Married': 'Single', 'opt.Divorced': 'Divorced', 'opt.Widowed': 'Widowed', 'opt.Second Marriage': 'Married (wants a second marriage)',
    motherName: "Mother's Name", siblingsNote: 'Brothers and sisters, not counting the bride or groom:',
    sistersMarried: 'Married sisters', sistersSingle: 'Unmarried sisters', brothersMarried: 'Married brothers', brothersSingle: 'Unmarried brothers',
    disability: 'Any permanent disability?', tehsil: 'Tehsil', familySystem: 'Family System', familyJoint: 'Joint family', familySeparate: 'Separate home',
    ownHouse: 'Own house in his/her own name?', employmentType: 'Job type', empGovt: 'Government employee', empPrivate: 'Private company', empBusiness: 'Self-employed / Business', govtScale: 'Government scale (BPS)', monthlyIncome: 'Average monthly income (Rs.)', incomePh: 'e.g. 150,000', villageWord: 'Village', villageHint: 'Village (only the word "Village" is shown to members, not its name)', childrenNote: 'Children from the earlier marriage:', sons: 'Sons', daughters: 'Daughters',
    groom: 'Groom', bride: 'Bride', father: 'Father', hidden: 'Hidden', years: 'years',
    privacyNote: 'Phone number, address, mother\'s name and village name are never shown to other members. Your photo is shown only if you choose "Yes" below.',
    showPhotoQ: 'Can other members see my photo?', showPhotoYes: 'Yes, show my photo', showPhotoNo: 'No, keep my photo hidden',
    // statuses
    'st.pending': 'Pending', 'st.approved': 'Approved', 'st.rejected': 'Rejected',
    'st.accepted': 'Accepted', 'st.married': 'Married',
    approve: 'Approve', reject: 'Reject', del: 'Delete', save: 'Save', cancel: 'Cancel', edit: 'Edit',
    confirmDel: 'Are you sure you want to delete this?', saved: 'Saved.',
    // member
    myProfile: 'My Profile', search: 'Search Rishtas', requests: 'Requests',
    statusPendingMsg: 'Your profile is waiting for Admin approval. You can search once it is approved.',
    statusRejectedMsg: 'Your profile was not approved. Please contact us or edit and resubmit.',
    statusApprovedMsg: 'Your profile is approved and visible to others.',
    editNote: 'After you edit, your profile goes back to the Admin for approval.',
    minAge: 'Min age', maxAge: 'Max age', anyCountry: 'All countries', find: 'Search',
    noResults: 'No profiles found.', sendRequest: 'Send Rishta Request', requestSent: 'Request sent',
    received: 'Requests Received', sent: 'Requests Sent', noRequests: 'None yet.',
    accept: 'Accept', decline: 'Decline', byMatchmaker: 'Suggested by matchmaker',
    // matchmaker
    welcome: 'Welcome', addProfile: 'Add Profile', allProfiles: 'Profiles', suggest: 'Suggest a Match',
    mySuggestions: 'My Suggestions', saveProfile: 'Save Profile', profileSaved: 'Profile saved.',
    pickProfile: 'Choose a profile', bestMatches: 'Best matches', score: 'Match',
    suggestBtn: 'Suggest', notePh: 'Note (optional)', suggested: 'Suggestion saved.',
    hiddenNote: 'You can see every profile in full. Only the phone numbers of members who registered themselves are visible to the Admin alone.',
    // admin
    adminNote: 'Approve, reject or delete any profile or account, and manage Home page posts.',
    stats: 'Overview', profilesTab: 'Profiles', accountsTab: 'Accounts', proposalsTab: 'Rishta Requests', postsTab: 'Posts',
    all: 'All', matchmaker: 'Matchmaker', member: 'Member', role: 'Type', status: 'Status',
    'stat.matchmakers': 'Matchmakers', 'stat.members': 'Members', 'stat.pendingUsers': 'Accounts waiting',
    'stat.profiles': 'Profiles', 'stat.pendingProfiles': 'Profiles waiting', 'stat.grooms': 'Grooms',
    'stat.brides': 'Brides', 'stat.proposals': 'Requests',
    addedBy: 'Added by', ownByMember: 'Registered by member', details: 'Details', from: 'From', to: 'To',
    interest: 'Member request', suggestion: 'Matchmaker suggestion',
    publishTitle: 'Publish a Home Page Post', title: 'Title', content: 'Content',
    imageOpt: 'Image (optional)', publish: 'Publish', postPublished: 'Post published to Home page.',
  },
  ur: {
    searchNav: 'رشتہ تلاش کریں', searchTitle: 'رشتے تلاش کریں', searchNote: 'دیکھیں کہ بندھن پر کون سے رشتے موجود ہیں۔ تصویریں دھندلی ہیں، اور فون نمبر، پتہ اور گاؤں کا نام کبھی نہیں دکھایا جاتا۔ رشتے کی درخواست بھیجنے کے لیے رجسٹر کریں۔',
    lookingFor: 'کس کی تلاش ہے', anyOpt: 'کوئی بھی', advancedSearch: 'مزید فلٹر (ایڈوانس سرچ)', basicSearch: 'کم فلٹر (بیسک سرچ)', resultsFound: 'پروفائلز ملیں', joinToContact: 'کوئی پروفائل پسند آئی؟ درخواست بھیجنے کے لیے اپنا رشتہ رجسٹر کریں۔', quickSearch: 'ابھی تلاش کریں',
    brand1: 'بندھن', brand2: 'میرج کنسلٹنٹ', switchLang: 'English',
    home: 'ہوم', contact: 'رابطہ', login: 'لاگ اِن', register: 'رجسٹر کریں', logout: 'لاگ آؤٹ',
    adminPanel: 'ایڈمن پینل', mmPanel: 'میچ میکر پینل', memberPanel: 'میرا پینل',
    heroTitle: 'صحیح رشتہ، بھروسے کے ساتھ',
    heroText: 'بندھن میرج کنسلٹنٹ قابلِ اعتماد میچ میکرز کے ذریعے خاندانوں کو آپس میں ملاتا ہے۔',
    heroRegister: 'اپنا رشتہ رجسٹر کریں', heroLogin: 'لاگ اِن',
    latest: 'تازہ ترین', loading: 'لوڈ ہو رہا ہے...', noPosts: 'ابھی کوئی پوسٹ نہیں۔ براہِ کرم کچھ دیر بعد دیکھیں۔',
    contactTitle: 'ہم سے رابطہ کریں', consultant: 'کنسلٹنٹ', phone: 'فون', address: 'پتہ',
    consultantName: 'محمد آصف جاوید ملک', phoneValue: '+92 331 1060946',
    addressValue: 'محلہ بستی اللہ والی، مثالی پری کیڈٹ اسکول کے سامنے، نزد 15 چوک، چکوال، پنجاب، پاکستان',
    contactTab: 'رابطہ صفحہ', contactSettingsTitle: 'رابطہ صفحے کی تفصیل',
    contactSettingsNote: 'یہاں جو محفوظ کریں گے وہی ویب سائٹ کے رابطہ صفحے پر نظر آئے گا۔',
    photo: 'تصویر', choosePhoto: 'نئی تصویر منتخب کریں', removePhoto: 'تصویر ہٹائیں', save: 'محفوظ کریں',
    saved: 'محفوظ ہو گیا۔ رابطہ صفحے پر اب یہی تفصیل نظر آئے گی۔', saving: 'محفوظ ہو رہا ہے...',
    username: 'یوزر نیم', password: 'پاس ورڈ', passwordHint: 'پاس ورڈ (کم از کم 6 حروف)',
    noAccount: 'رشتہ تلاش کر رہے ہیں؟', registerHere: 'یہاں رجسٹر کریں',
    areMM: 'کیا آپ میچ میکر ہیں؟', mmRegisterHere: 'میچ میکر رجسٹریشن',
    memberRegTitle: 'اپنا رشتہ رجسٹر کریں', memberRegNote: 'اپنی تفصیل درج کریں۔ ایڈمن کی منظوری کے بعد آپ کی پروفائل دوسروں کو نظر آئے گی۔',
    accountSection: 'لاگ اِن کی تفصیل', createAccount: 'اکاؤنٹ بنائیں',
    mmRegTitle: 'میچ میکر رجسٹریشن', fullNameShort: 'پورا نام',
    cityVillage: 'گاؤں / شہر', district: 'ضلع', mmGender: 'مرد یا عورت', mmListTab: 'میچ میکرز', mmListNote: 'تمام منظور شدہ میچ میکرز۔ ممبرز یہ فہرست نہیں دیکھ سکتے۔', maleOpt: 'مرد', femaleOpt: 'عورت', choose: 'منتخب کریں...', yourPhoto: 'آپ کی تصویر', myDetails: 'میری تفصیل',
    detailsNeeded: 'براہِ کرم اپنی تصویر، مرد یا عورت، گاؤں یا شہر، اور ضلع درج کریں۔ ممبرز یہ نہیں دیکھ سکتے۔', detailsSaved: 'آپ کی تفصیل محفوظ ہو گئی۔',
    mmPendingMsg: 'شکریہ! ایڈمن کی منظوری کے بعد آپ کا اکاؤنٹ چالو ہو جائے گا۔',
    profileFor: 'پروفائل کس کی ہے؟', groomOpt: 'دلہا (لڑکا)', brideOpt: 'دلہن (لڑکی)',
    fullName: 'پورا نام *', fatherName: 'والد کا نام', age: 'عمر', caste: 'ذات',
    religion: 'مسلک', country: 'ملک', state: 'صوبہ / ریاست', city: 'شہر / ضلع', location: 'مقام', mapTitle: 'نقشے پر ہمارا پتہ', openMap: 'گوگل میپ میں کھولیں',
    village: 'گاؤں', address: 'پتہ', education: 'تعلیم', occupation: 'پیشہ',
    height: 'قد (مثلاً 5 فٹ 8 انچ)', marital: 'ازدواجی حیثیت',
    sisters: 'بہنوں کی تعداد', brothers: 'بھائیوں کی تعداد',
    fatherAlive: 'والد حیات ہیں؟', motherAlive: 'والدہ حیات ہیں؟', yes: 'جی ہاں', no: 'نہیں',
    household: 'گھر کے افراد', about: 'اپنے بارے میں', partnerPref: 'کیسا رشتہ چاہیے', photo: 'تصویر',
    choose: '— منتخب کریں —',
    'opt.Sunni': 'سنی', 'opt.Shia': 'شیعہ', 'opt.Ahle Hadith': 'اہلِ حدیث', 'opt.Other': 'دیگر',
    'opt.Never Married': 'کنوارا / کنواری', 'opt.Never Married.male': 'کنوارا', 'opt.Never Married.female': 'کنواری',
    'opt.Divorced': 'طلاق یافتہ', 'opt.Widowed': 'رنڈوا / بیوہ', 'opt.Widowed.male': 'رنڈوا', 'opt.Widowed.female': 'بیوہ',
    'opt.Second Marriage': 'شادی شدہ (دوسری شادی کا خواہشمند)', 'opt.Second Marriage.female': 'شادی شدہ (دوسری شادی کی خواہشمند)',
    motherName: 'والدہ کا نام', siblingsNote: 'بہن بھائی (دلہا یا دلہن کو چھوڑ کر):',
    sistersMarried: 'شادی شدہ بہنیں', sistersSingle: 'غیر شادی شدہ بہنیں', brothersMarried: 'شادی شدہ بھائی', brothersSingle: 'غیر شادی شدہ بھائی',
    disability: 'کوئی مستقل معذوری ہے؟', tehsil: 'تحصیل', familySystem: 'خاندانی نظام', familyJoint: 'مشترکہ خاندان (جوائنٹ فیملی)', familySeparate: 'الگ گھر',
    ownHouse: 'کیا اپنے نام پر ذاتی گھر ہے؟', employmentType: 'روزگار کی قسم', empGovt: 'سرکاری ملازم', empPrivate: 'پرائیویٹ کمپنی', empBusiness: 'اپنا کاروبار', govtScale: 'سرکاری اسکیل (BPS)', monthlyIncome: 'اوسط ماہانہ آمدن (روپے)', incomePh: 'مثلاً 150,000', villageWord: 'گاؤں', villageHint: 'گاؤں (ممبرز کو صرف لفظ "گاؤں" نظر آئے گا، نام نہیں)', childrenNote: 'پہلی شادی سے بچے:', sons: 'بیٹے', daughters: 'بیٹیاں',
    groom: 'دلہا', bride: 'دلہن', father: 'والد', hidden: 'چھپا ہوا', years: 'سال',
    privacyNote: 'فون نمبر، پتہ، والدہ کا نام اور گاؤں کا نام دوسرے ممبرز کو کبھی نہیں دکھائے جاتے۔ تصویر صرف اسی صورت میں دکھائی جائے گی جب آپ نیچے "ہاں" منتخب کریں۔',
    showPhotoQ: 'کیا دوسرے ممبرز میری تصویر دیکھ سکتے ہیں؟', showPhotoYes: 'ہاں، میری تصویر دکھائیں', showPhotoNo: 'نہیں، میری تصویر چھپی رہے',
    'st.pending': 'منظوری کا انتظار', 'st.approved': 'منظور شدہ', 'st.rejected': 'رد شدہ',
    'st.accepted': 'قبول', 'st.married': 'شادی ہو گئی',
    approve: 'منظور کریں', reject: 'رد کریں', del: 'حذف کریں', save: 'محفوظ کریں', cancel: 'منسوخ', edit: 'ترمیم',
    confirmDel: 'کیا آپ واقعی اسے حذف کرنا چاہتے ہیں؟', saved: 'محفوظ ہو گیا۔',
    myProfile: 'میری پروفائل', search: 'رشتے تلاش کریں', requests: 'درخواستیں',
    statusPendingMsg: 'آپ کی پروفائل ایڈمن کی منظوری کی منتظر ہے۔ منظوری کے بعد آپ تلاش کر سکیں گے۔',
    statusRejectedMsg: 'آپ کی پروفائل منظور نہیں ہوئی۔ ہم سے رابطہ کریں یا ترمیم کر کے دوبارہ بھیجیں۔',
    statusApprovedMsg: 'آپ کی پروفائل منظور ہو چکی ہے اور دوسروں کو نظر آتی ہے۔',
    editNote: 'ترمیم کے بعد آپ کی پروفائل دوبارہ ایڈمن کی منظوری کے لیے جائے گی۔',
    minAge: 'کم از کم عمر', maxAge: 'زیادہ سے زیادہ عمر', anyCountry: 'تمام ممالک', find: 'تلاش کریں',
    noResults: 'کوئی پروفائل نہیں ملی۔', sendRequest: 'رشتے کی درخواست بھیجیں', requestSent: 'درخواست بھیج دی گئی',
    received: 'موصول شدہ درخواستیں', sent: 'بھیجی گئی درخواستیں', noRequests: 'ابھی کوئی نہیں۔',
    accept: 'قبول کریں', decline: 'انکار کریں', byMatchmaker: 'میچ میکر کی تجویز',
    welcome: 'خوش آمدید', addProfile: 'پروفائل شامل کریں', allProfiles: 'پروفائلز', suggest: 'رشتہ تجویز کریں',
    mySuggestions: 'میری تجاویز', saveProfile: 'پروفائل محفوظ کریں', profileSaved: 'پروفائل محفوظ ہو گئی۔',
    pickProfile: 'پروفائل منتخب کریں', bestMatches: 'بہترین جوڑ', score: 'مطابقت',
    suggestBtn: 'تجویز کریں', notePh: 'نوٹ (اختیاری)', suggested: 'تجویز محفوظ ہو گئی۔',
    hiddenNote: 'آپ ہر پروفائل مکمل دیکھ سکتے ہیں۔ صرف خود رجسٹر ہونے والے ممبرز کا فون نمبر ایڈمن کے سوا کسی کو نظر نہیں آتا۔',
    adminNote: 'کسی بھی پروفائل یا اکاؤنٹ کو منظور، رد یا حذف کریں، اور ہوم پیج کی پوسٹس سنبھالیں۔',
    stats: 'خلاصہ', profilesTab: 'پروفائلز', accountsTab: 'اکاؤنٹس', proposalsTab: 'رشتے کی درخواستیں', postsTab: 'پوسٹس',
    all: 'سب', matchmaker: 'میچ میکر', member: 'ممبر', role: 'قسم', status: 'حیثیت',
    'stat.matchmakers': 'میچ میکرز', 'stat.members': 'ممبرز', 'stat.pendingUsers': 'منتظر اکاؤنٹس',
    'stat.profiles': 'پروفائلز', 'stat.pendingProfiles': 'منتظر پروفائلز', 'stat.grooms': 'دلہا',
    'stat.brides': 'دلہن', 'stat.proposals': 'درخواستیں',
    addedBy: 'شامل کنندہ', ownByMember: 'ممبر نے خود رجسٹر کی', details: 'تفصیل', from: 'از', to: 'بنام',
    interest: 'ممبر کی درخواست', suggestion: 'میچ میکر کی تجویز',
    publishTitle: 'ہوم پیج پر پوسٹ شائع کریں', title: 'عنوان', content: 'تفصیل',
    imageOpt: 'تصویر (اختیاری)', publish: 'شائع کریں', postPublished: 'پوسٹ ہوم پیج پر شائع ہو گئی۔',
  },
};

// Server messages in Urdu (the backend answers in English).
const serverUrdu = {
  'Invalid username or password.': 'یوزر نیم یا پاس ورڈ غلط ہے۔',
  'Your account is waiting for Admin approval.': 'آپ کا اکاؤنٹ ایڈمن کی منظوری کا منتظر ہے۔',
  'Your account has been rejected. Please contact us.': 'آپ کا اکاؤنٹ منظور نہیں ہوا۔ براہِ کرم ہم سے رابطہ کریں۔',
  'This username is already taken.': 'یہ یوزر نیم پہلے سے لیا جا چکا ہے۔',
  'Password must be at least 6 characters.': 'پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے۔',
  'Your profile must be approved by the Admin first.': 'پہلے ایڈمن کی طرف سے آپ کی پروفائل کی منظوری ضروری ہے۔',
  'A request already exists between these profiles.': 'ان پروفائلز کے درمیان درخواست پہلے سے موجود ہے۔',
  'Your account is not active. Please log in again.': 'آپ کا اکاؤنٹ فعال نہیں۔ دوبارہ لاگ اِن کریں۔',
  'Choose one groom and one bride.': 'ایک دلہا اور ایک دلہن منتخب کریں۔',
  'Photo is too big or not a picture.': 'تصویر بہت بڑی ہے یا درست تصویر نہیں۔',
  'Could not save contact details.': 'رابطے کی تفصیل محفوظ نہیں ہو سکی۔',
  'Too many tries. Please wait 15 minutes and try again.': 'بہت زیادہ کوششیں ہو گئیں۔ 15 منٹ بعد دوبارہ کوشش کریں۔',
  'Could not save the photo.': 'تصویر محفوظ نہیں ہو سکی۔',
  'Male/female, photo, village/city and district are required.': 'مرد یا عورت، تصویر، گاؤں / شہر اور ضلع لازمی ہیں۔',
  'Could not save your details.': 'آپ کی تفصیل محفوظ نہیں ہو سکی۔',
};

const LangContext = createContext(null);

function savedLang() {
  try { return localStorage.getItem('bandhan_lang') || 'ur'; } catch { return 'ur'; }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(savedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    try { localStorage.setItem('bandhan_lang', lang); } catch { /* ignore */ }
  }, [lang]);

  const t = (key) => text[lang][key] ?? text.en[key] ?? key;
  const tErr = (msg) => (lang === 'ur' && serverUrdu[msg]) || msg;
  const toggle = () => setLang((l) => (l === 'ur' ? 'en' : 'ur'));
  return <LangContext.Provider value={{ lang, t, tErr, toggle }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
