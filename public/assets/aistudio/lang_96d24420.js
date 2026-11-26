/* ADMIN GLOSSARY — every admin label as key:[Khmer, English]. t('key') returns the active language. */
const L={
dash:['ផ្ទាំងទូទៅ','Dashboard'],prod:['ទំនិញ','Products'],ord:['ការបញ្ជាទិញ','Orders'],cus:['អតិថិជន','Customers'],usr:['អ្នកប្រើប្រាស់','Users'],set:['ការកំណត់','Settings'],log:['កំណត់ត្រាសកម្មភាព','Activity log'],
owner:['ម្ចាស់ហាង','Owner'],manager:['អ្នកគ្រប់គ្រង','Manager'],staff:['បុគ្គលិក','Staff'],
setupT:['បង្កើតគណនីម្ចាស់ហាង','Create owner account'],setupP:['គណនីដំបូងនេះមានសិទ្ធិពេញលេញ។ សូមរក្សាលេខសម្ងាត់ឲ្យមានសុវត្ថិភាព។','This first account has full access. Keep its password safe.'],
adminarea:['ផ្ទាំងគ្រប់គ្រង','Admin panel'],signinP:['សូមចូលដោយគណនីរបស់អ្នក។','Sign in with your account.'],fullname:['ឈ្មោះពេញ','Full name'],user:['ឈ្មោះគណនី','Username'],
pw:['លេខសម្ងាត់','Password'],pw2:['បញ្ជាក់លេខសម្ងាត់','Confirm password'],create:['បង្កើត','Create'],signin:['ចូល','Sign in'],out:['ចាកចេញ','Sign out'],
badlogin:['ឈ្មោះគណនី ឬលេខសម្ងាត់មិនត្រឹមត្រូវ','Wrong username or password'],locked:['ព្យាយាមច្រើនពេក។ សូមរង់ចាំ','Too many attempts. Try again in'],min:['នាទី','min'],
pwrule:['លេខសម្ងាត់ត្រូវមានយ៉ាងតិច ៨ តួ មានអក្សរ និងលេខ','Password needs 8+ characters with letters and numbers'],pwmatch:['លេខសម្ងាត់មិនដូចគ្នា','Passwords do not match'],
expired:['សម័យចូលបានផុតកំណត់ សូមចូលម្តងទៀត','Session expired, please sign in again'],backstore:['← ត្រឡប់ទៅហាង','← Back to store'],nocrypto:['ត្រូវការ HTTPS ឬ localhost ដើម្បីចូល','HTTPS or localhost is required to sign in'],
save:['រក្សាទុក','Save'],cancel:['បោះបង់','Cancel'],edit:['កែ','Edit'],del:['លុប','Delete'],search:['ស្វែងរក...','Search...'],all:['ទាំងអស់','All'],view:['មើល','View'],close:['បិទ','Close'],
saved:['បានរក្សាទុក','Saved'],deleted:['បានលុប','Deleted'],confirmDel:['លុបមែនទេ?','Delete this item?'],empty:['មិនមានទិន្នន័យ','No data'],prev:['មុន','Prev'],next:['បន្ទាប់','Next'],fillall:['សូមបំពេញព័ត៌មានឲ្យគ្រប់','Please fill in all fields'],
rev:['ចំណូល','Revenue'],ords:['ការបញ្ជាទិញ','Orders'],newo:['ថ្មី (រង់ចាំ)','New (pending)'],custs:['អតិថិជន','Customers'],low:['ស្តុកជិតអស់','Low stock'],last7:['ចំណូល ៧ ថ្ងៃចុងក្រោយ','Revenue, last 7 days'],top:['ទំនិញលក់ដាច់បំផុត','Best sellers'],recent:['ការបញ្ជាទិញថ្មីៗ','Recent orders'],units:['ឯកតា','units'],
addp:['បន្ថែមទំនិញ','Add product'],editp:['កែប្រែទំនិញ','Edit product'],name:['ឈ្មោះ','Name'],sku:['កូដ SKU','SKU'],cat:['ប្រភេទ','Category'],price:['តម្លៃ ($)','Price ($)'],stock:['ស្តុក','Stock'],color:['ពណ៌','Color'],status:['ស្ថានភាព','Status'],
active:['បង្ហាញ','Active'],draft:['ព្រាង (លាក់ពីហាង)','Draft (hidden)'],image:['រូបភាព','Image'],isnew:['ដាក់ស្លាក "ថ្មី"','Mark as New'],
ordno:['លេខ','No.'],date:['កាលបរិច្ឆេទ','Date'],customer:['អតិថិជន','Customer'],total:['សរុប','Total'],phone:['ទូរស័ព្ទ','Phone'],addr:['អាសយដ្ឋាន','Address'],print:['បោះពុម្ព','Print'],odetail:['ព័ត៌មានលម្អិតការបញ្ជាទិញ','Order details'],size:['ទំហំ','Size'],qty:['ចំនួន','Qty'],
nOrders:['ចំនួនបញ្ជាទិញ','Orders'],spent:['ចំណាយសរុប','Total spent'],lastOrder:['បញ្ជាទិញចុងក្រោយ','Last order'],exportcsv:['ទាញយក CSV','Export CSV'],
adduser:['បន្ថែមអ្នកប្រើប្រាស់','Add user'],edituser:['កែប្រែអ្នកប្រើប្រាស់','Edit user'],role:['តួនាទី','Role'],disabled:['បិទ','Disabled'],newpwOpt:['លេខសម្ងាត់ថ្មី (ទុកទទេបើមិនប្តូរ)','New password (leave blank to keep)'],you:['អ្នក','you'],lastlogin:['ចូលចុងក្រោយ','Last sign-in'],
cantself:['មិនអាចធ្វើដូច្នេះលើខ្លួនឯង ឬម្ចាស់ហាងចុងក្រោយបានទេ','Not allowed for yourself or the last owner'],exists:['ឈ្មោះគណនីមានរួចហើយ','Username already exists'],
shipping:['កម្រិតដឹកជញ្ជូនឥតគិតថ្លៃ ($)','Free shipping threshold ($)'],rates:['អត្រាប្តូររូបិយប័ណ្ណ (ធៀបនឹង USD)','Exchange rates (vs USD)'],changepw:['ប្តូរលេខសម្ងាត់','Change password'],curpw:['លេខសម្ងាត់បច្ចុប្បន្ន','Current password'],newpw:['លេខសម្ងាត់ថ្មី','New password'],
data:['ទិន្នន័យ','Data'],exportj:['ទាញយក (JSON)','Export (JSON)'],importj:['នាំចូល (JSON)','Import (JSON)'],exportp:['ទំនិញ (CSV)','Products (CSV)'],exporto:['ការបញ្ជាទិញ (CSV)','Orders (CSV)'],reset:['កំណត់ទិន្នន័យឡើងវិញ','Reset demo data'],
resetq:['កំណត់ទំនិញ និងការបញ្ជាទិញឡើងវិញ? (គណនីនៅដដែល)','Reset products and orders to the demo? (Accounts are kept)'],imported:['បាននាំចូល','Imported'],badfile:['ឯកសារមិនត្រឹមត្រូវ','Invalid file'],wrongcur:['លេខសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវ','Current password is incorrect'],pwchanged:['បានប្តូរលេខសម្ងាត់','Password changed'],
time:['ពេលវេលា','Time'],who:['អ្នកប្រើ','User'],what:['សកម្មភាព','Action'],detail:['ព័ត៌មាន','Detail'],clearlog:['សម្អាតកំណត់ត្រា','Clear log']
};
const t=k=>(L[k]||[k,k])[lang=='km'?0:1];
const ST={'ថ្មី':'New','កំពុងរៀបចំ':'Processing','កំពុងដឹក':'Shipping','បានដល់':'Delivered','បានលុបចោល':'Cancelled'};
const sl=s=>lang=='km'?s:(ST[s]||s);   // order-status label
const BADGE={'ថ្មី':'info','កំពុងរៀបចំ':'warn','កំពុងដឹក':'warn','បានដល់':'ok','បានលុបចោល':'bad'};
