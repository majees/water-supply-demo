'use strict';
/* الإنجليزية طبقة ترجمة فوق الواجهة العربية: العربية هي الأصل، ونص العقد يبقى بالعربية.
   أي نص جديد في index.html يحتاج سطراً هنا. */
window.LANG = (()=>{ try{ return localStorage.getItem('water-lang')==='en' ? 'en' : 'ar' }catch(e){ return 'ar' } })();

(()=>{
const T = {
/* عام ودخول */
'نموذج أولي تجريبي، وليس نظاماً رسمياً معتمداً. كل البيانات افتراضية.':'Prototype only, not an approved official system. All data is fictitious.',
'خيارات العرض':'Display options','تصغير الخط':'Smaller text','الحجم الافتراضي للخط':'Default text size','تكبير الخط':'Larger text','تباين عالٍ':'High contrast','بحث':'Search',
'وزارة التعليم':'Ministry of Education','منصة توريد المياه للمدارس':'School Water Supply Platform','منصة إدارة توريد المياه للمدارس':'School Water Supply Management Platform',
'متابعة المدارس والموردين والعقود والبلاغات من مكان واحد.':'Follow schools, suppliers, contracts and reports in one place.',
'ملف إلكتروني لكل مدرسة':'An electronic file for every school','عروض أسعار وعقود وتنبيهات تجديد':'Price offers, contracts and renewal alerts','بلاغات بمسار صحي للتلوث':'Reports with a health track for contamination',
'تسجيل الدخول':'Sign in','أدخل رقم الدخول الخاص بك. تحصل عليه من مدير النظام.':'Enter your access code. You get it from the system administrator.','رقم الدخول':'Access code',
'إظهار الرقم أو إخفاؤه':'Show or hide the code','دخول':'Sign in','مورد جديد؟ قدّم عرض سعر بدون رقم دخول':'New supplier? Submit a price offer without a code',
'تتبع عرض سعر':'Track a price offer','نسخة تجريبية: كل الأسماء والأرقام افتراضية.':'Demo version: all names and numbers are fictitious.',
'محاولات كثيرة. انتظر':'Too many attempts. Please wait','رقم الدخول غير صحيح. تأكد منه أو اطلبه من مدير النظام.':'Wrong access code. Check it or ask the system administrator.',
'رقم الدخول غير صحيح.':'Wrong access code.','محاولات كثيرة. حاول بعد 15 دقيقة.':'Too many attempts. Try again in 15 minutes.','محاولات كثيرة. حاول لاحقاً.':'Too many attempts. Try again later.',
'تعذّر الاتصال بالخادم. حاول لاحقاً.':'Could not reach the server. Try again later.','انتهت الجلسة. ادخل من جديد.':'Your session ended. Please sign in again.',
'سُجّل خروجك لعدم الاستخدام. ادخل من جديد.':'You were signed out for inactivity. Please sign in again.','سيُسجّل خروجك بعد دقيقة لعدم الاستخدام':'You will be signed out in one minute for inactivity',
/* التذييل */
'دليل الخدمة والأسئلة الشائعة':'Service guide and FAQ','الخصوصية':'Privacy','شروط الاستخدام':'Terms of use','النفاذ الرقمي':'Accessibility','توافق المتصفحات':'Browser compatibility','إشعار الخصوصية':'Privacy notice',
/* الهيكل */
'القائمة الرئيسية':'Main menu','تسجيل الخروج':'Sign out','توريد المياه':'Water supply','إظهار القائمة أو إخفاؤها':'Show or hide the menu','تبديل المظهر الفاتح والداكن':'Toggle light and dark theme','إضافة سريعة':'Quick add','التنبيهات':'Alerts','حسابي':'My account','إغلاق':'Close',
'الرئيسية':'Home','إدارة المدارس':'Schools','الموردون والصهاريج':'Suppliers and tankers','عروض الأسعار':'Price offers','العقود والتجديدات':'Contracts and renewals','البلاغات والشكاوى':'Reports and complaints','التقارير والإحصائيات':'Reports and statistics','المستخدمون وأرقام الدخول':'Users and access codes','الأرشيف':'Archive','الإعدادات':'Settings','ملفي ومستنداتي':'My file and documents','ملف المدرسة':'School file',
'مدير النظام':'System administrator','المشرف':'Supervisor','مورد':'Supplier','إدارة مدرسة':'School administration',
'تقديم بلاغ':'Report a problem','طلب عرض سعر':'Request price offers','البلاغات':'Reports','كل المحافظات':'All governorates','المنطقة':'Region','الفترة':'Period',
/* الرئيسية */
'العقود السارية':'Active contracts','المورد الحالي':'Current supplier','أيام متبقية للعقد':'Days left on contract','بلاغات مغلقة':'Closed reports','بلاغات مفتوحة':'Open reports','عقودي السارية':'My active contracts','طلبات أسعار مفتوحة':'Open price requests','عقود تنتهي قريباً':'Contracts ending soon','تقييم الأداء':'Performance rating','المدارس':'Schools','الموردون':'Suppliers','الآن':'Now','لا يوجد':'None',
'الأداء':'Performance','بلاغات أُغلقت':'Reports closed','أحدث البلاغات':'Latest reports','المدرسة':'School','النوع':'Type','الحالة':'Status','لا توجد بلاغات':'No reports','لا توجد تنبيهات.':'No alerts.','عرض':'View','عرض جديد':'New offer','طارئ':'Emergency','عاجل':'Urgent','عادي':'Normal','عقد':'Contract','مستند':'Document','منتهي':'Expired',
'كل البلاغات':'All reports','رسم البلاغات اليومية':'Chart of daily reports','عرض كجدول':'Show as table','التاريخ':'Date','لا توجد بلاغات في الفترة':'No reports in this period','لا توجد سجلات':'No records',
/* المدارس */
'+ إضافة مدرسة':'+ Add school','الرقم':'Number','الولاية':'Wilayat','الاحتياج اليومي':'Daily need','بلا عقد ساري':'No active contract','الملف':'File','تعديل':'Edit','إنشاء رقم دخول':'Create access code','أرشفة':'Archive',
'إضافة مدرسة':'Add school','تعديل مدرسة':'Edit school','اسم المدرسة':'School name','رقم المدرسة':'School number','المحافظة / المنطقة':'Governorate / region','مدير المدرسة':'Principal','رقم التواصل':'Contact number','الاحتياج اليومي (لتر)':'Daily need (litres)','عدد الطلاب':'Number of students','عدد الفصول':'Number of classes','سعة الخزانات (لتر)':'Tank capacity (litres)','خط العرض':'Latitude','خط الطول':'Longitude','حفظ':'Save',
'اسم المدرسة وحده مطلوب، ويمكن إكمال الباقي لاحقاً.':'Only the school name is required; the rest can be added later.','اكتب اسم المدرسة':'Enter the school name','تم حفظ المدرسة':'School saved','أُضيفت المدرسة: أنشئ لها رقم دخول':'School added: create its access code',
'الموقع على الخريطة':'Location on map','العقود':'Contracts','العقد':'Contract','المورد':'Supplier','إلى':'To','الملاحظات':'Notes','لا توجد ملاحظات':'No notes','إضافة ملاحظة':'Add note','ملاحظة':'Note','الملاحظة':'Note','اكتب الملاحظة':'Write the note','تمت الإضافة':'Added','حقل مطلوب':'Required field',
/* الموردون */
'+ إضافة مورد':'+ Add supplier','المستند':'Document','ينتهي في':'Expires on','ساري':'Valid','يقترب':'Due soon','بيانات العقد ناقصة':'Contract details incomplete','تحديث مستند':'Update document','لا توجد':'None',
'ترخيص النقل':'Transport licence','فحص الصهريج':'Tanker inspection','فحص المياه':'Water test','السجل التجاري':'Commercial register',
'إضافة مورد':'Add supplier','تعديل مورد':'Edit supplier','إضافة المورد الجديد':'Add the new supplier',
'اطّلع المورد على إشعار الخصوصية ووافق (مطلوب عند إدخال رقم البطاقة أو بيانات البنك)':'The supplier has read the privacy notice and agreed (required when entering civil ID or bank details)',
'اسم المورد (كما في البطاقة الشخصية)':'Supplier name (as on the civil ID)','رقم البطاقة الشخصية':'Civil ID number','العنوان (الولاية / القرية)':'Address (wilayat / village)','رقم الهاتف':'Phone number','البنك':'Bank','الفرع':'Branch','رقم الحساب البنكي':'Bank account number','رقم المستفيد':'Beneficiary number','السجل التجاري (إن وجد)':'Commercial register (if any)','رقم تسجيل الصهريج':'Tanker plate number','سعة الصهريج (لتر)':'Tanker capacity (litres)',
'اسم المورد وحده مطلوب، ويمكن إكمال الباقي لاحقاً.':'Only the supplier name is required; the rest can be added later.','اكتب اسم المورد':'Enter the supplier name',
'رقم البطاقة الشخصية أرقام فقط (5 إلى 12)':'Civil ID must be digits only (5 to 12)','رقم الهاتف 8 أرقام':'Phone number must be 8 digits','رقم الحساب البنكي أرقام فقط':'Bank account must be digits only','رقم المستفيد أرقام فقط':'Beneficiary number must be digits only',
'لا تُحفظ بيانات البطاقة أو البنك دون موافقة المورد':'Civil ID or bank details cannot be saved without the supplier\'s consent','تم حفظ المورد':'Supplier saved','أُضيف المورد: أنشئ له رقم دخول':'Supplier added: create an access code',
'نوع المستند':'Document type','تاريخ الانتهاء':'Expiry date','الملف (PDF أو صورة)':'File (PDF or image)','تم تحديث المستند':'Document updated','الملف أكبر من 900KB: سيُحفظ اسمه فقط في النسخة التجريبية':'File is over 900KB: only its name will be saved in this demo',
/* عروض الأسعار */
'+ طلب عرض سعر':'+ Request price offers','لا توجد طلبات.':'No requests.','انتهى الموعد':'Deadline passed','مفتوح':'Open','تم الاعتماد':'Awarded','المبلغ الشهري':'Monthly amount','سعة الصهريج':'Tanker capacity','ملاحظات':'Notes','مورد جديد':'New supplier','الأقل سعراً':'Lowest price','المعتمد':'Awarded','لم يصل أي عرض بعد':'No offers yet','إضافة كمورد':'Add as supplier','اعتماد':'Approve','تعديل عرضي':'Edit my offer','تقديم عرض':'Submit offer','إشعار عبر واتساب':'Notify via WhatsApp',
'عروض الأسعار — مورد جديد':'Price offers — new supplier','نموذج تجريبي: لا تُدخل بيانات حقيقية. اختر طلباً وقدّم عرضك.':'Prototype: do not enter real data. Choose a request and submit your offer.','قدّم عرضك':'Submit your offer','لا توجد طلبات أسعار مفتوحة حالياً.':'There are no open price requests right now.',
'أوافق على جمع بياناتي ومعالجتها كما في إشعار الخصوصية':'I agree to my data being collected and processed as described in the privacy notice','يلزم الموافقة على إشعار الخصوصية':'You need to agree to the privacy notice',
'الاسم (كما في البطاقة الشخصية)':'Name (as on the civil ID)','المبلغ الشهري المطلوب (ر.ع)':'Requested monthly amount (OMR)','إرسال العرض':'Send offer','نموذج تجريبي: لا تُدخل بيانات حقيقية.':'Prototype: do not enter real data.',
'اكتب الاسم':'Enter your name','أدخل مبلغاً أكبر من صفر':'Enter an amount greater than zero','أدخل مبلغاً أكبر من صفر.':'Enter an amount greater than zero.','تأكد من البيانات المدخلة.':'Please check the details you entered.','انتهى استقبال العروض لهذا الطلب':'Offers for this request are closed','انتهى استقبال العروض لهذا الطلب.':'Offers for this request are closed.','سبق تقديم عرض بهذه البطاقة على هذا الطلب':'An offer with this civil ID was already submitted for this request','سبق تقديم عرض بهذه البطاقة على هذا الطلب.':'An offer with this civil ID was already submitted for this request.','تعذّر الإرسال. حاول لاحقاً.':'Could not send. Try again later.','يلزم الموافقة على إشعار الخصوصية.':'You need to agree to the privacy notice.',
'تم استلام عرضك':'Your offer was received','احتفظ به لتتابع عرضك من «تتبع عرض سعر». وسيتواصل معك مدير النظام على رقم هاتفك.':'Keep it to follow your offer under "Track a price offer". The system administrator will contact you on your phone.',
'رقم المرجع':'Reference number','تتبع':'Track','لا يوجد عرض بهذا الرقم المرجعي والهاتف':'No offer matches this reference number and phone','حالة العرض':'Offer status',
'قيد الدراسة، واستقبال العروض مستمر':'Under review; offers are still being received','قيد الدراسة بعد إغلاق استقبال العروض':'Under review; offers are closed','تم اعتماد عرضك':'Your offer was accepted','اعتُمد عرض آخر':'Another offer was accepted','أُلغي الطلب':'The request was cancelled',
'الكمية لكل توريد (لتر)':'Quantity per delivery (litres)','مدة التعاقد (شهر)':'Contract length (months)','آخر موعد للعروض':'Offer deadline','الموردون المؤهلون':'Invited suppliers','إرسال الطلب':'Send request','اختر مورداً واحداً على الأقل':'Choose at least one supplier','أُرسل الطلب إلى حسابات الموردين':'Request sent to supplier accounts','أدخل سعراً أكبر من صفر':'Enter a price greater than zero','تم إرسال عرضك':'Your offer was sent','اعتماد العرض':'Approve offer','تأكيد الاعتماد':'Confirm approval','أُنشئ مشروع العقد':'Draft contract created',
/* العقود */
'+ عقد جديد':'+ New contract','أنشئ العقد هنا، أو ارفع نسخة PDF موقعة مسبقاً.':'Create the contract here, or upload an already signed PDF.','رقم العقد':'Contract number','من':'From','مسودة':'Draft','منتهٍ':'Ended','عرض / طباعة':'View / print','تجديد':'Renew',
'عقد جديد':'New contract','المبلغ الشهري (ر.ع)':'Monthly amount (OMR)','تاريخ التوقيع':'Signing date','تاريخ البداية':'Start date','تاريخ النهاية':'End date','نسخة العقد الموقع (PDF)':'Signed contract copy (PDF)','تاريخ النهاية يجب أن يكون بعد البداية':'The end date must be after the start date','تم حفظ العقد':'Contract saved',
'عقد مؤرشف':'Archived contract','بيانات المورد ناقصة: أكملها من صفحة الموردين':'Supplier details are incomplete: complete them on the suppliers page','صيغة معدّلة يدوياً':'Manually edited wording','تغيّرت بيانات العقد بعد تعديل الصيغة: راجع النص أو استعد الأصلية':'Contract data changed after the wording was edited: review it or restore the original',
'النسخة الموقعة:':'Signed copy:','تنزيل':'Download','لم تُرفع نسخة موقعة بعد.':'No signed copy uploaded yet.','السجل':'History','طباعة / PDF':'Print / PDF','تعديل الصيغة':'Edit wording',
'اضغط داخل النص وعدّله. يُحفظ التعديل لهذا العقد وحده.':'Click inside the text to edit it. Changes are saved for this contract only.','نص العقد':'Contract text','حفظ التعديل':'Save changes','إلغاء':'Cancel','استعادة الصيغة الأصلية':'Restore original wording','لا يمكن حفظ عقد فارغ':'An empty contract cannot be saved','حُفظت الصيغة المعدّلة':'Edited wording saved','ستُحذف تعديلاتك على نص هذا العقد، ويعود النص المولّد من بياناته.':'Your edits to this contract will be removed and the generated text restored.','نعم، استعد الأصلية':'Yes, restore the original','رجوع':'Back','استُعيدت الصيغة الأصلية':'Original wording restored','تعذّر تنزيل الملف':'Could not download the file',
'تم اعتماد العقد':'Contract approved','أُنشئت مسودة التجديد: راجعها ثم اعتمدها':'Renewal draft created: review it, then approve it',
'إنشاء العقد':'Contract created','من عرض سعر معتمد':'From an accepted price offer','تعديل بيانات العقد':'Contract details edited','رفع النسخة الموقعة':'Signed copy uploaded','تعديل صيغة العقد':'Contract wording edited','اعتماد العقد':'Contract approved','بدء إجراءات التجديد':'Renewal started',
/* البلاغات */
'+ بلاغ جديد':'+ New report','المرجع':'Reference','الأولوية':'Priority','المعالجة':'Handle','جديد':'New','تم التواصل':'Contacted','إجراء تصحيحي':'Corrective action','مغلق':'Closed','حالة البلاغ':'Report status',
'بلاغ جديد':'New report','نوع البلاغ':'Report type','تأخر المورد عن التوريد':'Supplier delivery delay','عدم وصول المياه':'Water did not arrive','اشتباه بتلوث المياه':'Suspected water contamination','مشكلة في جودة المياه':'Water quality problem','مشكلة أخرى':'Other problem','درجة الأولوية':'Priority level','تفاصيل البلاغ (اختياري)':'Report details (optional)','إرسال البلاغ':'Send report','أضف مدرسة أولاً':'Add a school first','سُجّل كحالة طارئة':'Logged as an emergency','تم إرسال البلاغ':'Report sent','استُلم بلاغك':'Your report was received','تابع حالته من صفحة «البلاغات والشكاوى».':'Follow its status on the "Reports and complaints" page.','عرض البلاغ':'View report',
'رد المورد:':'Supplier reply:','الإجراء التصحيحي:':'Corrective action:','المسار الصحي':'Health track','بانتظار النتيجة':'Awaiting result','مطابقة':'Compliant','غير مطابقة':'Non-compliant',
'تسجيل رد المورد':'Record supplier reply','الإجراء التصحيحي':'Corrective action','العينات والفحص':'Samples and testing','التحقق وإغلاق البلاغ':'Verify and close report','واتساب':'WhatsApp','رد المورد':'Supplier reply','الرد':'Reply','اكتب الرد':'Write the reply','تم تسجيل الرد':'Reply recorded','الإجراء المتخذ':'Action taken','اكتب الإجراء':'Write the action','تم تسجيل الإجراء':'Action recorded',
'العينات والفحص المخبري':'Samples and laboratory testing','مصدر المياه':'Water source','رقم الصهريج المعني':'Tanker concerned','تاريخ أخذ العينة':'Sampling date','نتيجة المختبر':'Laboratory result','نتيجة الفحص':'Test result','الإجراءات الاحترازية':'Precautions','تم حفظ بيانات الفحص':'Test data saved',
'لا يمكن إغلاق البلاغ':'The report cannot be closed yet','المطلوب أولاً:':'Required first:','تسجيل الإجراء التصحيحي':'Record the corrective action','توثيق العينة ومصدر المياه':'Document the sample and water source','نتيجة فحص مخبري «مطابقة»':'A "compliant" laboratory result','تسجيل الإجراءات الاحترازية':'Record the precautions','رجوع للبلاغ':'Back to report','التحقق والإغلاق':'Verify and close','كيف تم التحقق من معالجة المشكلة؟':'How was the fix verified?','اكتب طريقة التحقق':'Describe how it was verified','أُغلق البلاغ':'Report closed','إغلاق البلاغ':'Close report','تقديم البلاغ':'Report submitted','تم التواصل مع المورد':'Supplier contacted','إغلاق بعد التحقق':'Closed after verification',
/* التقارير */
'التقرير':'Report','تصدير Excel (CSV)':'Export Excel (CSV)','PDF / طباعة':'PDF / print','المدارس ذات العقود السارية':'Schools with active contracts','العقود التي ستنتهي قريباً':'Contracts ending soon','المدارس بلا عقد ساري':'Schools without an active contract','أسعار الموردين':'Supplier prices','بلاغات التلوث وجودة المياه':'Contamination and water quality reports','تقييم أداء الموردين':'Supplier performance','التقرير الشامل (شهري / سنوي)':'Summary report (monthly / yearly)',
'المبلغ الشهري (ر.ع)':'Monthly amount (OMR)','البداية':'Start','النهاية':'End','الأيام المتبقية':'Days left','السعة (لتر)':'Capacity (litres)','تاريخ العرض':'Offer date','التقييم من 100':'Rating out of 100','مستندات منتهية':'Expired documents','المؤشر':'Indicator','القيمة':'Value','البلاغات في الفترة':'Reports in period','البلاغات المغلقة':'Closed reports',
/* المستخدمون والإعدادات */
'أرقام الدخول':'Access codes','كل حساب يدخل برقم خاص من 6 خانات تنشئه أنت وترسله لصاحبه.':'Each account signs in with its own 6-digit code that you create and send to its owner.','الحساب':'Account','لم يُنشأ':'Not created','تغيير':'Change','إنشاء':'Create','الأقسام المتاحة للمشرف':'Sections available to the supervisor','سجل الإجراءات':'Activity log','الوقت':'Time','المستخدم':'User','الإجراء':'Action','لم تُسجَّل إجراءات بعد':'No activity recorded yet',
'لم يُنشأ رقم لهذا الحساب بعد.':'No code has been created for this account yet.','الرقم الحالي:':'Current code:','توليد رقم جديد':'Generate a new code','توليد رقم':'Generate code','كتابة رقم بنفسي':'Type a code myself','الرقم يجب أن يكون':'The code must be','هذا الرقم غير متاح، اختر غيره':'This code is not available, choose another','تم حفظ رقم الدخول':'Access code saved',
'صيغة العقد':'Contract wording','تعديل رقم القرار':'Edit decision number','قرار الصلاحية المالية':'Financial authority decision','رقم القرار':'Decision number','تم الحفظ':'Saved','تنبيهات انتهاء العقود':'Contract expiry alerts','تعديل الأيام':'Edit days','أيام التنبيه':'Alert days','الأيام (مفصولة بفواصل)':'Days (comma separated)','أدخل أرقاماً صحيحة':'Enter valid numbers',
'البيانات':'Data','البيانات محفوظة على Supabase.':'Data is stored on Supabase.','إعادة الضبط تحذف كل ما أدخلته في هذا المتصفح وتعيد البيانات وأرقام الدخول التجريبية.':'Reset removes everything you entered in this browser and restores the demo data and codes.','نسخة احتياطية':'Backup','إعادة ضبط البيانات':'Reset data','سيُحذف كل ما أدخلته في هذا المتصفح، وتعود أرقام الدخول التجريبية. لا يمكن التراجع.':'Everything you entered in this browser will be removed and the demo codes restored. This cannot be undone.','نعم، أعد الضبط':'Yes, reset','أُعيدت البيانات التجريبية':'Demo data restored',
'التنزيل غير متاح في رابط التجربة':'Downloads are not available in the trial link','لم يكتمل التنزيل':'The download did not finish','تعذّر الحفظ: مساحة المتصفح ممتلئة أو محظورة':'Could not save: browser storage is full or blocked','تغيّرت البيانات من جهاز آخر ولم يُحفظ تعديلك. أعد المحاولة.':'Data changed on another device and your edit was not saved. Please try again.','تعذّر الحفظ على الخادم. تحقق من الاتصال.':'Could not save to the server. Check your connection.',
/* الأرشيف */
'أرشفة مدرسة':'Archive school','أرشفة مورد':'Archive supplier','سيُنقل إلى الأرشيف:':'This will be moved to the archive:','. ويمكنك استعادته لاحقاً، ويُلغى رقم دخوله.':'. You can restore it later; its access code is cancelled.','ويُؤرشف معه:':'Archived with it:','لا توجد عقود أو عروض مرتبطة.':'No linked contracts or offers.','منها عقود سارية':'of which active contracts','بلاغات':'Reports','عقود':'Contracts','طلبات عروض أسعار':'Price requests','عروض أسعار مفتوحة':'Open price offers',
'المدارس المؤرشفة':'Archived schools','الموردون المؤرشفون':'Archived suppliers','العقود المؤرشفة':'Archived contracts','البلاغات المؤرشفة':'Archived reports','تاريخ الأرشفة':'Archived on','استعادة':'Restore','لا توجد مدارس مؤرشفة':'No archived schools','لا يوجد موردون مؤرشفون':'No archived suppliers','لا توجد عقود مؤرشفة':'No archived contracts','لا توجد بلاغات مؤرشفة':'No archived reports',
'أُرشفت المدرسة':'School archived','أُرشف المورد':'Supplier archived','استُعيدت المدرسة: أنشئ لها رقم دخول جديداً':'School restored: create a new access code','استُعيد المورد: أنشئ له رقم دخول جديداً':'Supplier restored: create a new access code',
/* البحث */
'ابحث في هذا الموقع':'Search this site','كلمة البحث':'Search term','كلمة أو رقم مرجعي':'Word or reference number','البحث في':'Search in','الكل':'All','اكتب كلمة أو رقماً مرجعياً.':'Type a word or a reference number.','صفحة':'Page','مدرسة':'School','بلاغ':'Report','دليل ومعلومات':'Guide and information'
};
/* النصوص التي فيها أرقام أو أسماء: ما بين القوسين يُترجم أيضاً إن وُجد له مقابل */
const R = [
  [/^مرحباً، (.*) · (.*)$/, 'Welcome, $1 · $2'],
  [/^محاولات كثيرة\. انتظر (\d+) ثانية\.$/, 'Too many attempts. Wait $1 seconds.'],
  [/^التنبيهات \((\d+)\)$/, 'Alerts ($1)'],
  [/^البلاغات في آخر (\d+) يوماً$/, 'Reports in the last $1 days'],
  [/^تصفية: آخر (\d+) يوماً$/, 'Filter: last $1 days'],
  [/^(\d+) يوماً$/, '$1 days'],
  [/^ينتهي خلال يوم واحد$/, 'Ends in 1 day'], [/^ينتهي خلال يومين$/, 'Ends in 2 days'], [/^ينتهي خلال (\d+) (?:أيام|يوماً)$/, 'Ends in $1 days'],
  [/^([\d,.]+) لتر$/, '$1 L'],
  [/^([\d.]+) ر\.ع$/, 'OMR $1'],
  [/^صهريج (.*) · سعة (.*) لتر$/, 'Tanker $1 · capacity $2 L'],
  [/^بطاقة (.*) · سجل (.*)$/, 'Civil ID $1 · register $2'],
  [/^(.*) · حساب (.*) · مستفيد (.*)$/, '$1 · account $2 · beneficiary $3'],
  [/^تقييم الأداء:$/, 'Performance rating:'],
  [/^المدارس المسندة: (.*)$/, 'Assigned schools: $1'],
  [/^(.*) \(مرفق\)$/, '$1 (attached)'],
  [/^(.*) \(مؤرشف\)$/, '$1 (archived)'],
  [/^([\d,.—]+) لتر لكل توريد · مدة (\d+) شهراً · آخر موعد (\S+)$/, '$1 L per delivery · $2 months · deadline $3'],
  [/^ولاية (.*) · ([\d,.]+) لتر لكل توريد · مدة (\d+) شهراً · آخر موعد (\S+)$/, 'Wilayat $1 · $2 L per delivery · $3 months · deadline $4'],
  [/^هاتف (.*) · بطاقة (.*) · (.*)$/, 'Phone $1 · civil ID $2 · $3'],
  [/^رقم (.*) · (.*) · المدير (.*)$/, 'No. $1 · $2 · principal $3'],
  [/^([\d,—]+) طالباً · ([\d,—]+) فصلاً · الاحتياج ([\d,—]+) لتر يومياً · سعة الخزانات ([\d,—]+) لتر$/, '$1 students · $2 classes · need $3 L a day · tanks $4 L'],
  [/^الفترة (\S+) إلى (\S+) \(تُطبّق على البلاغات\)$/, 'Period $1 to $2 (applies to reports)'],
  [/^الفترة: (\S+) إلى (\S+)$/, 'Period: $1 to $2'],
  [/^قرار الصلاحية المالية المذكور في العقد: (.*)$/, 'Financial authority decision cited in the contract: $1'],
  [/^التنبيه قبل انتهاء العقد بـ: (.*) يوماً\.$/, (a)=>'Alert before a contract ends: '+a.replace(/،/g,',')+' days.'],
  [/^رقم الدخول — (.*)$/, 'Access code — $1'],
  [/^رقم من (\d+) خانات$/, '$1-digit code'],
  [/^الرقم يجب أن يكون (\d+) أرقام$/, 'The code must be $1 digits'],
  [/^تعديل العقد (.*)$/, 'Edit contract $1'],
  [/^العقد (\S+)$/, 'Contract $1'],
  [/^تعديل صيغة العقد (\S+)$/, 'Edit wording of contract $1'],
  [/^استعادة صيغة العقد (\S+)$/, 'Original wording restored for contract $1'],
  [/^اعتماد العقد (\S+)$/, 'Contract $1 approved'],
  [/^حفظ العقد (\S+)$/, 'Contract $1 saved'],
  [/^تجديد العقد (\S+)$/, 'Contract $1 renewed'],
  [/^تجديد للعقد (\S+)$/, 'Renewal of contract $1'],
  [/^عرض السعر — (.*)$/, 'Price offer — $1'],
  [/^اعتماد (.*) لمدرسة (.*) بسعر (.*)؟ سيُنشأ عقد بحالة «مسودة»\.$/, 'Approve $1 for $2 at $3? A draft contract will be created.'],
  [/^المبلغ الشهري: (.*)$/, 'Monthly amount: $1'],
  [/^تاريخ التقديم: (.*)$/, 'Submitted on: $1'],
  [/^رقم المرجع:$/, 'Reference number:'],
  [/^النتائج: (\d+)$/, 'Results: $1'],
  [/^(.*) · المورد: (.*)$/, '$1 · supplier: $2'],
  [/^مصدر المياه: (.*)$/, 'Water source: $1'], [/^الصهريج: (.*)$/, 'Tanker: $1'], [/^أخذ العينة: (.*)$/, 'Sample taken: $1'], [/^نتيجة المختبر:$/, 'Laboratory result:'], [/^الإجراءات الاحترازية: (.*)$/, 'Precautions: $1'],
  [/^رد المورد: (.*)$/, 'Supplier reply: $1'], [/^إجراء تصحيحي: (.*)$/, 'Corrective action: $1'], [/^تحديث الفحص: (.*)$/, 'Test updated: $1'], [/^إغلاق بعد التحقق: (.*)$/, 'Closed after verification: $1'],
  /* سجل الإجراءات */
  [/^(إضافة|تعديل|أرشفة|استعادة|حذف) مدرسة — (.*)$/, (v,n)=>({'إضافة':'School added','تعديل':'School edited','أرشفة':'School archived','استعادة':'School restored','حذف':'School deleted'}[v])+' — '+tr(n)],
  [/^(إضافة|تعديل|أرشفة|استعادة|حذف) مورد — (.*)$/, (v,n)=>({'إضافة':'Supplier added','تعديل':'Supplier edited','أرشفة':'Supplier archived','استعادة':'Supplier restored','حذف':'Supplier deleted'}[v])+' — '+tr(n)],
  [/^إنشاء رقم دخول — (.*)$/, 'Access code created — $1'], [/^تغيير رقم دخول — (.*)$/, 'Access code changed — $1'],
  [/^ملاحظة على (.*)$/, 'Note on $1'], [/^طلب عرض سعر — (.*)$/, 'Price request — $1'], [/^تقديم عرض سعر — (.*)$/, 'Price offer submitted — $1'],
  [/^تقديم عرض سعر$/, 'Price offer submitted'], [/^إضافة مورد من عرض سعر — (.*)$/, 'Supplier added from an offer — $1'],
  [/^اعتماد عرض (.*) — (.*)$/, 'Offer approved: $1 — $2'], [/^تحديث (.*) — (.*)$/, '$1 updated — $2'],
  [/^تعديل رقم قرار العقد$/, 'Contract decision number edited'], [/^تعديل أيام التنبيه$/, 'Alert days edited'], [/^تعديل صلاحيات المشرف$/, 'Supervisor permissions edited'], [/^تعديل (.*)$/, 'Edited $1'], [/^إضافة (.*)$/, 'Added $1'],
  [/^بلاغ جديد — (.*)$/, 'New report — $1'], [/^رد على بلاغ — (.*)$/, 'Reply to report — $1'], [/^إجراء على بلاغ — (.*)$/, 'Action on report — $1'], [/^فحص مياه — (.*)$/, 'Water test — $1'], [/^إغلاق بلاغ — (.*)$/, 'Report closed — $1'],
  /* تنبيهات ونتائج: "النوع — المدرسة" */
  [/^(C-\d+) (.*): منتهي$/, '$1 $2: expired'], [/^(C-\d+) (.*): ينتهي خلال (.*)$/, (no,s,n)=>no+' '+tr(s)+': ends in '+tr('ينتهي خلال '+n).replace(/^Ends in /,'')],
  [/^(.*) — (.*): منتهي$/, '$1 — $2: expired'], [/^(.*) — (.*): ينتهي خلال (.*)$/, (a,b,n)=>tr(a)+' — '+tr(b)+': ends in '+tr('ينتهي خلال '+n).replace(/^Ends in /,'')],
  [/^(.*) — (.*)$/, '$1 — $2'],
  [/^(.*) · (.*)$/, '$1 · $2'],
  [/^(.*)، (.*)$/, '$1, $2']
];
const AR = /[\u0600-\u06FF]/;
function en(text){
  const k = text.trim();
  if(!k || !AR.test(k)) return text;
  let out = T[k];
  if(out===undefined) for(const [re,to] of R){
    const m = k.match(re); if(!m) continue;
    out = typeof to==='function' ? to(...m.slice(1)) : to.replace(/\$(\d)/g, (_,i)=>en(m[+i]));
    break;
  }
  return out===undefined ? text : text.replace(k, ()=>out);
}
window.tr = s => LANG==='en' ? en(String(s)) : String(s);

const ATTRS = ['aria-label','title','placeholder','alt','data-l'];
const SKIP = 'script,style,.doc,#docEdit,[translate=no]';
function walk(n){
  if(n.nodeType===3){
    const p = n.parentElement; if(!p || p.tagName==='TEXTAREA' || p.closest(SKIP)) return;
    const v = en(n.nodeValue); if(v!==n.nodeValue) n.nodeValue = v;
    return;
  }
  if(n.nodeType!==1 || n.closest(SKIP)) return;
  for(const a of ATTRS){ const old=n.getAttribute(a); if(old){ const v=en(old); if(v!==old) n.setAttribute(a, v) } }
  n.childNodes.forEach(walk);
}
window.translateTree = root => { if(LANG==='en') walk(root) };
window.startLang = ()=>{
  if(LANG!=='en') return;
  document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr';
  document.getElementById('langBtn').textContent = 'العربية';
  walk(document.body);
  new MutationObserver(list=>list.forEach(m=>{
    if(m.type==='childList') m.addedNodes.forEach(walk);
    else if(m.type==='characterData') walk(m.target);
    else walk(m.target);
  })).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS});
};
})();
