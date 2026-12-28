'use strict';
/* صفحات المعلومات بالعربية والإنجليزية: [العنوان، المحتوى]. راجعوها قانونياً قبل أي إطلاق رسمي */
window.INFO = {
guide:{
ar:['دليل الخدمة والأسئلة الشائعة', `
<h3>الخدمات</h3>
<h4>تقديم عرض سعر (مورد جديد)</h4>
<p><b>لمن:</b> أصحاب صهاريج المياه.<br><b>القناة:</b> زر «قدّم عرض سعر» في صفحة الدخول، دون رقم دخول.<br><b>المتطلبات:</b> الاسم، ورقم البطاقة الشخصية، والهاتف، والعنوان، ورقم الصهريج وسعته، والمبلغ الشهري.<br><b>النتيجة:</b> رقم مرجعي تتابع به عرضك من «تتبع عرض سعر».</p>
<h4>تقديم بلاغ</h4>
<p><b>لمن:</b> إدارات المدارس والمشرفون.<br><b>المتطلبات:</b> رقم الدخول، ونوع البلاغ، ودرجة الأولوية.<br><b>النتيجة:</b> رقم مرجعي، وحالة تتابعها من صفحة البلاغات: جديد، ثم تم التواصل، ثم إجراء تصحيحي، ثم مغلق.</p>
<h4>متابعة العقود والمستندات</h4>
<p>المدارس والموردون يطّلعون على عقودهم وتواريخ انتهائها، والمورد يحدّث مستنداته.</p>
<p><b>الرسوم:</b> لا رسوم في هذا النموذج التجريبي.<br><b>مدة الإنجاز:</b> تحددها الوزارة عند الإطلاق الرسمي.</p>
<h3>الأسئلة الشائعة</h3>
<details><summary>كيف أحصل على رقم الدخول؟</summary><p>من مدير النظام.</p></details>
<details><summary>نسيت رقمي أو أظن أن غيري يعرفه، ماذا أفعل؟</summary><p>اطلب من مدير النظام تغييره.</p></details>
<details><summary>كيف أتابع عرض السعر الذي قدمته؟</summary><p>من «تتبع عرض سعر» في صفحة الدخول، برقم المرجع ورقم هاتفك.</p></details>
<details><summary>كيف أتابع بلاغي؟</summary><p>من صفحة «البلاغات والشكاوى»، أو ابحث برقم المرجع.</p></details>
<details><summary>لماذا سُجّل خروجي تلقائياً؟</summary><p>يُسجَّل الخروج بعد 10 دقائق دون استخدام، حمايةً لحسابك.</p></details>
<details><summary>هل العقد الصادر من الموقع ملزم؟</summary><p>لا. هذا نموذج تجريبي.</p></details>`],
en:['Service guide and FAQ', `
<h3>Services</h3>
<h4>Submit a price offer (new supplier)</h4>
<p><b>For:</b> water tanker owners.<br><b>Channel:</b> the "Submit a price offer" button on the sign-in page, without an access code.<br><b>You need:</b> name, civil ID number, phone, address, tanker plate and capacity, and monthly amount.<br><b>Result:</b> a reference number you can use under "Track a price offer".</p>
<h4>Report a problem</h4>
<p><b>For:</b> school administrations and supervisors.<br><b>You need:</b> an access code, the report type and its priority.<br><b>Result:</b> a reference number, and a status you can follow on the reports page: new, contacted, corrective action, closed.</p>
<h4>Follow contracts and documents</h4>
<p>Schools and suppliers can see their contracts and end dates, and suppliers update their documents.</p>
<p><b>Fees:</b> none in this prototype.<br><b>Processing time:</b> to be set by the Ministry at official launch.</p>
<h3>Frequently asked questions</h3>
<details><summary>How do I get an access code?</summary><p>From the system administrator.</p></details>
<details><summary>I forgot my code, or someone else may know it. What now?</summary><p>Ask the system administrator to change it.</p></details>
<details><summary>How do I follow the offer I submitted?</summary><p>Use "Track a price offer" on the sign-in page with your reference number and phone number.</p></details>
<details><summary>How do I follow my report?</summary><p>On the "Reports and complaints" page, or search for its reference number.</p></details>
<details><summary>Why was I signed out?</summary><p>You are signed out after 10 minutes without activity, to protect your account.</p></details>
<details><summary>Is a contract issued by this site binding?</summary><p>No. This is a prototype.</p></details>`]},

privacy:{
ar:['إشعار الخصوصية', `
<p>هذا نموذج أولي تجريبي، فلا تُدخل بيانات حقيقية.</p>
<p><b>ما يُجمع:</b> بيانات المدارس؛ وللموردين ومقدمي العروض: الاسم، ورقم البطاقة الشخصية، والعنوان، والهاتف، وبيانات البنك، ورقم الصهريج؛ ونصوص البلاغات.</p>
<p><b>الغرض:</b> استقبال عروض الأسعار، وإعداد العقود، ومتابعة البلاغات فقط.</p>
<p><b>من يطّلع:</b> مدير النظام على كل البيانات. المشرف لا يرى رقم البطاقة ولا بيانات البنك. المورد يرى بياناته وعقوده. المدرسة ترى ملفها وعقودها وبلاغاتها.</p>
<p><b>مكان الحفظ:</b> قاعدة بيانات Supabase في مومباي (الهند)، وصفحات الموقع لدى مزوّد خارج سلطنة عُمان، والخط يُحمَّل من خوادم Google.</p>
<p><b>في متصفحك:</b> اللغة والمظهر وحجم الخط، ورمز الجلسة حتى إغلاق الصفحة. لا توجد ملفات تتبع أو إعلانات.</p>
<p><b>المدة:</b> طوال فترة التجربة، وتبقى السجلات المؤرشفة محفوظة.</p>
<p><b>حقوقك</b> وفق قانون حماية البيانات الشخصية (المرسوم السلطاني 6/2022): الاطلاع على بياناتك، وتصحيحها، وطلب حذفها، وسحب موافقتك. تواصل في ذلك مع مدير النظام.</p>`],
en:['Privacy notice', `
<p>This is a prototype. Do not enter real data.</p>
<p><b>What is collected:</b> school details; for suppliers and offer submitters: name, civil ID number, address, phone, bank details and tanker plate; and the text of reports.</p>
<p><b>Purpose:</b> receiving price offers, preparing contracts and following up reports only.</p>
<p><b>Who can see it:</b> the system administrator sees everything. The supervisor does not see civil ID or bank details. A supplier sees their own details and contracts. A school sees its own file, contracts and reports.</p>
<p><b>Where it is kept:</b> a Supabase database in Mumbai (India); the web pages are hosted by a provider outside Oman, and the font is loaded from Google servers.</p>
<p><b>In your browser:</b> language, theme and text size, and a session token until you close the page. No tracking or advertising files.</p>
<p><b>How long:</b> for the duration of the trial; archived records are kept.</p>
<p><b>Your rights</b> under the Personal Data Protection Law (Royal Decree 6/2022): to see your data, correct it, ask for its deletion and withdraw your consent. Contact the system administrator.</p>`]},

terms:{
ar:['شروط الاستخدام', `
<ul>
<li>هذا نموذج أولي تجريبي، وليس نظاماً رسمياً معتمداً.</li>
<li>لا تُدخل بيانات حقيقية.</li>
<li>العروض والعقود والبلاغات هنا لا يترتب عليها أي التزام قانوني أو مالي.</li>
<li>رقم الدخول خاص بصاحبه، فلا تشاركه.</li>
<li>يُمنع العبث بالموقع أو محاولة الوصول إلى بيانات غيرك.</li>
<li>قد يتوقف الموقع أو تُمسح بياناته في أي وقت أثناء التجربة.</li>
</ul>`],
en:['Terms of use', `
<ul>
<li>This is a prototype, not an approved official system.</li>
<li>Do not enter real data.</li>
<li>Offers, contracts and reports here create no legal or financial obligation.</li>
<li>Your access code is personal. Do not share it.</li>
<li>Do not tamper with the site or try to reach other people's data.</li>
<li>The site may stop, or its data may be erased, at any time during the trial.</li>
</ul>`]},

a11y:{
ar:['بيان النفاذ الرقمي', `
<p>نسعى إلى المستوى AA من إرشادات WCAG 2.1، وفق الدليل الاسترشادي للنفاذ الرقمي.</p>
<p><b>المتوفر:</b> تكبير الخط وتصغيره، وتباين عالٍ، ومظهر داكن، وواجهة عربية وإنجليزية، وحقول ذات عناوين، وعلامة للحقول المطلوبة، وجدول بديل للرسم البياني.</p>
<p><b>القصور المعروف:</b> لم يُختبر الموقع بعد بقارئ الشاشة، ولا يوجد رابط لتخطي القوائم، وصيغة العقد بالعربية فقط.</p>
<p>إن واجهت صعوبة فأبلغ مدير النظام.</p>`],
en:['Accessibility statement', `
<p>We aim for level AA of WCAG 2.1, following the national digital accessibility guide.</p>
<p><b>Available:</b> larger and smaller text, high contrast, dark theme, Arabic and English interface, labelled fields, marked required fields, and a table alternative to the chart.</p>
<p><b>Known gaps:</b> not yet tested with a screen reader, no skip-navigation link, and the contract text is in Arabic only.</p>
<p>If something is hard to use, tell the system administrator.</p>`]},

browsers:{
ar:['توافق المتصفحات', `
<p>صُمّم للإصدارات الحديثة من Chrome وEdge وFirefox وSafari، على الحاسوب وأندرويد وiOS.</p>
<p>اختُبر على المتصفحات المبنية على Chromium (مثل Chrome وEdge). يلزم تفعيل JavaScript.</p>`],
en:['Browser compatibility', `
<p>Designed for current versions of Chrome, Edge, Firefox and Safari, on computers, Android and iOS.</p>
<p>Tested on Chromium-based browsers (such as Chrome and Edge). JavaScript must be enabled.</p>`]}
};
