/* PharmaPOS — offline-first pharmacy point of sale. All data in localStorage. */
'use strict';
const LS_KEY = 'pharmapos_db_v1';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

/* ---------------- i18n ---------------- */
const I18N = {
  my: {
    authSub:'ဆေးဆိုင် ရောင်းချမှု စီမံခန့်ခွဲရေးစနစ်',
    authNote:'သင့်ဒေတာအားလုံး ဒီစက်ထဲမှာပဲ သိမ်းထားပါတယ်။ အင်တာနက် မလိုပါ။',
    createOwner:'ပိုင်ရှင် အကောင့် ဖွင့်ပါ', login:'ဝင်ပါ', signup:'အကောင့် ဖွင့်ပါ',
    username:'အသုံးပြုသူ အမည်', password:'စကားဝှက်', fullName:'အမည်',
    noAccount:'အကောင့် မရှိသေးဘူးလား? ', haveAccount:'အကောင့် ရှိပြီးသားလား? ',
    firstRun:'ပထမဆုံး အသုံးပြုခြင်း — ပိုင်ရှင် အကောင့်ကို အရင် ဖွင့်ပါ',
    wrongPass:'အမည် သို့မဟုတ် စကားဝှက် မှားနေပါတယ်', userExists:'ဒီအမည်နဲ့ အကောင့် ရှိပြီးသားပါ',
    sale:'ရောင်း', purchase:'ဝယ်', customer:'ဖောက်သည်', expense:'ကုန်ကျစရိတ်', report:'အစီရင်ခံစာ', setting:'ဆက်တင်',
    owner:'ပိုင်ရှင်', staff:'ဝန်ထမ်း',
    searchItem:'ဆေးအမည် ရှာပါ…', searchCust:'ဖောက်သည် အမည် / ဖုန်း ရှာပါ…',
    cart:'ဝယ်ယူမည့်စာရင်း', inCart:'ခြင်းထဲ', emptyCart:'ပစ္စည်း မရွေးရသေးပါ', stock:'လက်ကျန်', price:'ဈေး',
    subtotal:'စုစုပေါင်း', serviceFee:'ဝန်ဆောင်ခ', discount:'လျှော့ဈေး', total:'စုစုပေါင်း ကျသင့်ငွေ',
    cash:'ငွေသား', credit:'အကြွေး', partial:'တစ်စိတ်တစ်ပိုင်း',
    pickCustomer:'ဖောက်သည် ရွေးပါ', amountGiven:'ဖောက်သည်ပေးသောငွေ', changeDue:'ပြန်အမ်းငွေ',
    remainingDebt:'ကြွေးကျန်ငွေ', needCustomerDebt:'အကြွေးကျန်ရှိလို့ ဖောက်သည် ရွေးပေးပါ (သို့မဟုတ် ငွေအပြည့်ပေးပါ)',
    optionalCust:'အကြွေးကျန်မှသာ ဖောက်သည် ရွေးဖို့ လိုအပ်သည်',
    completeSale:'ရောင်းချမှု ပြီးဆုံးပါ', saleDone:'ရောင်းချမှု မှတ်တမ်းတင်ပြီးပါပြီ',
    needCustomer:'အကြွေးဖြင့် ရောင်းရန် ဖောက်သည် ရွေးပေးပါ',
    needItems:'ပစ္စည်း အရင် ရွေးပေးပါ', overStock:'လက်ကျန်ထက် ပိုများနေပါတယ်',
    todaySales:"ဒီနေ့ ရောင်းချမှုများ", void:'ပယ်ဖျက်ပါ', voidConfirm:'ဒီရောင်းချမှုကို ပယ်ဖျက်ပြီး ပစ္စည်း လက်ကျန်ကို ပြန်ထည့်မလား?',
    voided:'ပယ်ဖျက်ပြီး', noSales:'ရောင်းချမှု မရှိသေးပါ',
    addItem:'ပစ္စည်း အသစ် ထည့်ပါ', existingItem:'ရှိပြီးသား ပစ္စည်း',
    itemName:'ပစ္စည်း အမည်', unit:'ယူနစ်', buyPrice:'ဝယ်ဈေး', sellPrice:'ရောင်းဈေး',
    minStock:'အနည်းဆုံး လက်ကျန်', qty:'အရေအတွက်', supplier:'ပေးသွင်းသူ',
    date:'ရက်စွဲ', save:'သိမ်းပါ', cancel:'မလုပ်ပါ', add:'ထည့်ပါ',
    stockList:'ပစ္စည်း လက်ကျန်စာရင်း', purchaseHistory:'ဝယ်ယူမှု မှတ်တမ်း',
    purchased:'ဝယ်ယူမှု မှတ်တမ်းတင်ပြီးပါပြီ', edit:'ပြင်ပါ', del:'ဖျက်ပါ',
    noItems:'ပစ္စည်း မရှိသေးပါ — အထက်ကနေ ထည့်ပါ',
    custName:'အမည်', age:'အသက်', sex:'ကျား/မ', male:'ကျား', female:'မ',
    address:'လိပ်စာ', phone:'ဖုန်း', debt:'ကြွေးကျန်', totalBought:'စုစုပေါင်း ဝယ်ယူမှု',
    sortAlpha:'A-Z စီပါ', sortDebt:'ကြွေးအများဆုံး အရင်',
    payDebt:'ကြွေးဆပ်ပါ', payAmount:'ဆပ်မည့်ငွေ', payDone:'ကြွေးဆပ်ခြင်း မှတ်တမ်းတင်ပြီးပါပြီ',
    fullHistory:'ဝယ်ယူမှုနှင့် ငွေပေးချေမှု မှတ်တမ်းအပြည့်အစုံ',
    noCustomers:'ဖောက်သည် မရှိသေးပါ', addCustomer:'ဖောက်သည် အသစ် ထည့်ပါ',
    saleRecord:'ရောင်းချမှု', paymentRecord:'ကြွေးဆပ်ခြင်း',
    category:'အမျိုးအစား', note:'မှတ်ချက်', amount:'ငွေပမာဏ',
    catSalary:'လစာ', catRent:'အိမ်ငှား', catUtility:'မီး/ရေ', catTransport:'သယ်ယူပို့ဆောင်ရေး', catOther:'အခြား',
    monthTotal:'ဒီလ စုစုပေါင်း ကုန်ကျစရိတ်', addExpense:'ကုန်ကျစရိတ် ထည့်ပါ', expenseAdded:'ကုန်ကျစရိတ် မှတ်တမ်းတင်ပြီးပါပြီ',
    daily:'နေ့စဉ်', weekly:'အပတ်စဉ်', monthly:'လစဉ်', yearly:'နှစ်စဉ်', grand:'စုစုပေါင်း',
    salesTotal:'ပစ္စည်း ရောင်းရငွေ', serviceFeeTotal:'ဝန်ဆောင်ခ စုစုပေါင်း', cogs:'ကုန်ကျစရိတ် (ဝယ်ဈေး)', grossProfit:'အမြတ် (ပစ္စည်း)', expenses:'ကုန်ကျစရိတ်များ',
    netProfit:'အသားတင် အမြတ်', numSales:'ရောင်းချမှု အရေအတွက်', topItems:'အရောင်းရဆုံး ပစ္စည်းများ',
    storeValue:'ဆိုင်ရှိ ပစ္စည်း စုစုပေါင်း တန်ဖိုး', atCost:'ဝယ်ဈေးဖြင့်', atRetail:'ရောင်းဈေးဖြင့်',
    itemCount:'ပစ္စည်း အမျိုးအစား', totalUnits:'စုစုပေါင်း အရေအတွက်',
    reorder:'ပြန်လည်ဝယ်ယူသင့်သော ပစ္စည်းများ', noReorder:'ပြန်ဝယ်ရန် လိုအပ်သော ပစ္စည်း မရှိပါ',
    daysCover:'ရက်အရေအတွက်', suggestQty:'ဝယ်သင့်သော အရေအတွက်', lastSupplier:'နောက်ဆုံး ပေးသွင်းသူ',
    lowStock:'လက်ကျန် နည်းနေသည်',
    expiryDate:'သက်တမ်းကုန်ဆုံးရက်', expSoon:'သက်တမ်းနီးပြီ', expired:'သက်တမ်းကုန်ပြီ',
    theme:'အရောင်', themeLight:'လင်း', themeDark:'မှောင်',
    shopName:'ဆိုင်အမည်', shopPhone:'ဆိုင်ဖုန်း', shopAddr:'ဆိုင်လိပ်စာ',
    defaultFee:'ပုံသေ ဝန်ဆောင်ခ', defaultMin:'ပုံသေ အနည်းဆုံး လက်ကျန်', language:'ဘာသာစကား',
    users:'အသုံးပြုသူများ', addUser:'အသုံးပြုသူ ထည့်ပါ', changePass:'စကားဝှက် ပြောင်းပါ',
    backup:'အရန်သိမ်းခြင်း / ပြန်လည်ထည့်သွင်းခြင်း', exportBackup:'Backup ထုတ်ပါ', importBackup:'Backup ပြန်သွင်းပါ',
    replace:'အဟောင်းကို အစားထိုးပါ', merge:'အဟောင်းနှင့် ပေါင်းပါ', importDone:'Backup ပြန်သွင်းပြီးပါပြီ',
    demoData:'နမူနာ ဒေတာ', loadDemo:'နမူနာ ဒေတာ ထည့်ပါ', clearDemo:'နမူနာ ဒေတာ ဖျက်ပါ',
    demoLoaded:'နမူနာ ဒေတာ ထည့်ပြီးပါပြီ — စမ်းကြည့်ပြီးရင် ဖျက်နိုင်ပါတယ်',
    danger:'အန္တရာယ်ရှိသော ဇုန်', clearAll:'ဒေတာအားလုံး ဖျက်ပါ', clearConfirm:'ဒေတာအားလုံး အပြီးအပိုင် ဖျက်မှာလား? Backup မရှိရင် ပြန်မရတော့ပါ။',
    cleared:'ဒေတာအားလုံး ဖျက်ပြီးပါပြီ', logout:'ထွက်ပါ', version:'ဗားရှင်း',
    about:'PharmaPOS — ဆေးဆိုင်အတွက် offline-first POS။ ဒေတာအားလုံး ဒီစက်ထဲမှာပဲ သိမ်းသည်။',
    saved:'သိမ်းပြီးပါပြီ', deleted:'ဖျက်ပြီးပါပြီ', confirmDel:'ဖျက်မှာလား?',
    copied:'ကူးယူပြီးပါပြီ', copyBackup:'Backup စာသား ကူးယူပါ', exportHint:'APK မှာ ဖိုင်ဒေါင်းလုဒ် မရရင် အောက်က စာသားကို ကူးယူပြီး ဖိုင်အဖြစ် သိမ်းပါ။',
    noData:'ဒေတာ မရှိပါ', prev:'‹ ရှေ့', next:'နောက် ›', today:'ဒီနေ့',
    cashSales:'ငွေသား ရောင်းရငွေ', creditSales:'အကြွေး ရောင်းရငွေ', outstanding:'ဖောက်သည်ကြွေး စုစုပေါင်း',
    paid:'ပေးပြီး', unpaid:'ကျန်', newCustomer:'ဖောက်သည် အသစ်', required:'လိုအပ်သည်',
    invalidQty:'အရေအတွက် မှားနေပါတယ်', invalidAmt:'ငွေပမာဏ မှားနေပါတယ်',
    loginFirst:'အရင် ဝင်ရောက်ပါ', signupStaff:'ဝန်ထမ်း အကောင့် ဖွင့်မည် (ပိုင်ရှင်က စီမံနိုင်သည်)',
    role:'အခန်းကဏ္ဍ', close:'ပိတ်ပါ', ok:'အိုကေ',
  },
  en: {
    authSub:'Pharmacy sales management system',
    authNote:'All your data stays on this device. No internet needed.',
    createOwner:'Create owner account', login:'Log in', signup:'Sign up',
    username:'Username', password:'Password', fullName:'Full name',
    noAccount:"Don't have an account? ", haveAccount:'Already have an account? ',
    firstRun:'First use — create the owner account first',
    wrongPass:'Wrong username or password', userExists:'An account with this name already exists',
    sale:'Sale', purchase:'Purchase', customer:'Customer', expense:'Expense', report:'Report', setting:'Settings',
    owner:'Owner', staff:'Staff',
    searchItem:'Search item name…', searchCust:'Search customer name / phone…',
    cart:'Cart', inCart:'in cart', emptyCart:'No items selected yet', stock:'Stock', price:'Price',
    subtotal:'Subtotal', serviceFee:'Service fee', discount:'Discount', total:'Total due',
    cash:'Cash', credit:'Credit', partial:'Partial',
    pickCustomer:'Pick a customer', amountGiven:'Amount given by customer', changeDue:'Change due',
    remainingDebt:'Remaining debt', needCustomerDebt:'Payment is short — pick a customer for the remaining debt (or pay in full)',
    optionalCust:'Customer only needed if payment is short',
    completeSale:'Complete sale', saleDone:'Sale recorded',
    needCustomer:'Pick a customer to sell on credit',
    needItems:'Pick items first', overStock:'Quantity exceeds stock',
    todaySales:"Today's sales", void:'Void', voidConfirm:'Void this sale and return items to stock?',
    voided:'Voided', noSales:'No sales yet',
    addItem:'Add new item', existingItem:'Existing item',
    itemName:'Item name', unit:'Unit', buyPrice:'Buy price', sellPrice:'Sell price',
    minStock:'Min stock level', qty:'Quantity', supplier:'Supplier',
    date:'Date', save:'Save', cancel:'Cancel', add:'Add',
    stockList:'Stock list', purchaseHistory:'Purchase history',
    purchased:'Purchase recorded', edit:'Edit', del:'Delete',
    noItems:'No items yet — add one above',
    custName:'Name', age:'Age', sex:'Sex', male:'Male', female:'Female',
    address:'Address', phone:'Phone', debt:'Debt balance', totalBought:'Total purchased',
    sortAlpha:'Sort A–Z', sortDebt:'Highest debt first',
    payDebt:'Pay debt', payAmount:'Amount to pay', payDone:'Debt payment recorded',
    fullHistory:'Full purchase & payment history',
    noCustomers:'No customers yet', addCustomer:'Add customer',
    saleRecord:'Sale', paymentRecord:'Debt payment',
    category:'Category', note:'Note', amount:'Amount',
    catSalary:'Salary', catRent:'Rent', catUtility:'Electricity/Water', catTransport:'Transport', catOther:'Other',
    monthTotal:'Total expenses this month', addExpense:'Add expense', expenseAdded:'Expense recorded',
    daily:'Daily', weekly:'Weekly', monthly:'Monthly', yearly:'Yearly', grand:'Grand',
    salesTotal:'Item sales', serviceFeeTotal:'Service fees total', cogs:'Cost of goods (buy price)', grossProfit:'Gross profit (items)', expenses:'Expenses',
    netProfit:'Net profit', numSales:'Number of sales', topItems:'Top-selling items',
    storeValue:'Current store value', atCost:'At cost', atRetail:'At retail',
    itemCount:'Item types', totalUnits:'Total units',
    reorder:'Items to reorder', noReorder:'Nothing needs reordering',
    daysCover:'Days of cover', suggestQty:'Suggested order qty', lastSupplier:'Last supplier',
    lowStock:'Low stock',
    expiryDate:'Expiry date', expSoon:'Expiring soon', expired:'Expired',
    theme:'Theme', themeLight:'Light', themeDark:'Dark',
    shopName:'Shop name', shopPhone:'Shop phone', shopAddr:'Shop address',
    defaultFee:'Default service fee', defaultMin:'Default min stock', language:'Language',
    users:'Users', addUser:'Add user', changePass:'Change password',
    backup:'Backup / Restore', exportBackup:'Export backup', importBackup:'Import backup',
    replace:'Replace existing data', merge:'Merge with existing data', importDone:'Backup imported',
    demoData:'Demo data', loadDemo:'Load demo data', clearDemo:'Clear demo data',
    demoLoaded:'Demo data loaded — clear it when you are done trying',
    danger:'Danger zone', clearAll:'Clear all data', clearConfirm:'Delete ALL data permanently? Without a backup it cannot be recovered.',
    cleared:'All data cleared', logout:'Log out', version:'Version',
    about:'PharmaPOS — offline-first POS for pharmacies. All data stays on this device.',
    saved:'Saved', deleted:'Deleted', confirmDel:'Delete this?',
    copied:'Copied', copyBackup:'Copy backup text', exportHint:'If file download does not work in the APK, copy the text below and save it as a file.',
    noData:'No data', prev:'‹ Prev', next:'Next ›', today:'Today',
    cashSales:'Cash sales', creditSales:'Credit sales', outstanding:'Total customer debt',
    paid:'Paid', unpaid:'Unpaid', newCustomer:'New customer', required:'Required',
    invalidQty:'Invalid quantity', invalidAmt:'Invalid amount',
    loginFirst:'Please log in first', signupStaff:'Create a staff account (owner can manage it)',
    role:'Role', close:'Close', ok:'OK',
  }
};
/* ---------------- cloud sync i18n (v1.3) ---------------- */
Object.assign(I18N.my, {
  syncTitle:'Cloud Sync (အွန်လိုင်း ချိတ်ဆက်မှု)',
  syncDesc:'စက်နှစ်လုံးကြား ဒေတာ အလိုအလျောက် sync ဖြစ်စေပါတယ်။ Firebase သုံးပါတယ် — internet လိုပါတယ်၊ VPN မလိုပါ။ Offline မှာလည်း အရင်အတိုင်း သုံးလို့ရပါတယ်။',
  syncCfgLabel:'Firebase config (JSON)',
  syncCfgHint:'Firebase Console → Project settings → Your apps → Web app က firebaseConfig ကို ဒီမှာ ကူးထည့်ပါ။',
  syncCodeLabel:'ဆိုင်ကုဒ် (Shop code)',
  syncCodeHint:'ကုဒ် လွတ်ထားရင် အသစ် ထုတ်ပေးပါမယ်။ ဒုတိယ စက်မှာ ဒီကုဒ်ကို ရိုက်ထည့်ပြီး ချိတ်ဆက်ပါ။',
  syncEnable:'Sync ဖွင့်ပါ / ချိတ်ဆက်ပါ',
  syncDisconnect:'Sync ပိတ်ပါ',
  syncCopyCode:'ကုဒ် ကူးယူပါ',
  syncRules:'Firestore Rules',
  syncCopyRules:'Rules ကူးယူပါ',
  syncStatus:'အခြေအနေ',
  syncChipOff:'Sync ပိတ်', syncChipOn:'Sync ရ', syncChipSyncing:'Sync လုပ်နေ…', syncChipOffline:'Offline', syncChipErr:'Sync Error',
  syncErrCfg:'Config မှားနေပါတယ် — apiKey, projectId, appId လိုအပ်ပါတယ်',
  syncErrSdk:'Firebase SDK ဖွင့်မရပါ — app ကို ပြန်ဖွင့်ကြည့်ပါ',
  syncErrAuth:'Firebase ဝင်ရောက်မှု မအောင်မြင်ပါ — config ကို စစ်ပါ',
  syncErrRules:'Firestore က ငြင်းပယ်ပါတယ် — Rules ကို စစ်ပါ (test mode သက်တမ်း ကုန်သွားနိုင်ပါတယ်)',
  syncErrNet:'အင်တာနက် ဆက်သွယ်မှု မရပါ — offline အတိုင်း သုံးလို့ရပါတယ်',
  syncEnabled:'Cloud Sync ဖွင့်ပြီးပါပြီ',
  syncDisabled:'Cloud Sync ပိတ်ပြီးပါပြီ',
  syncDemoWarn:'Sync ဖွင့်ထားချိန် နမူနာ ဒေတာ သုံးမရပါ — အရင် Sync ပိတ်ပါ',
  syncDemoLoadedWarn:'နမူနာ ဒေတာ ဖွင့်ထားပါတယ် — ဒီ ဒေတာတွေ တခြား စက်တွေဆီ sync ဖြစ်သွားပါမယ်',
  syncClearWarn:'Sync ဖွင့်ထားပါတယ် — ဒါကို ဖျက်ရင် တခြား ချိတ်ထားတဲ့ စက်တွေက ဒေတာလည်း ပျက်သွားပါမယ်။',
  syncJoinWarn:'ဒီစက်မှာ ဒေတာ ရှိပြီးသားပါ — ချိတ်ဆက်ရင် ဒေတာ ပေါင်းပါမယ်။ ပစ္စည်း လက်ကျန်ကို ပြီးရင် စစ်ပါ။',
  syncJoined:'ချိတ်ဆက်ပြီး — ဒေတာ ပေါင်းပြီးပါပြီ',
  syncCopyHint:'ကုဒ်ကို လျှို့ဝှက်ထားပါ — ကုဒ်သိတဲ့သူ စက်က ဒေတာ ဖတ်/ပြင် နိုင်ပါတယ်။',
  syncDiagBtn:'ချိတ်ဆက်မှု စစ်ဆေးရန်',
  syncDiagRunning:'စစ်ဆေးနေပါတယ်…',
  syncDiagStepCfg:'Config ဖတ်ခြင်း',
  syncDiagStepSdk:'Firebase SDK',
  syncDiagStepNet:'Google သို့ ဆက်သွယ်မှု',
  syncDiagStepAuth:'Anonymous sign-in',
  syncDiagStepRead:'Firestore ဖတ်ခြင်း',
  syncDiagSkipped:'ကျော်သွားသည်',
  syncDiagAlreadyIn:'ဝင်ပြီးသား',
  syncDiagFound:'settings တွေ့ပါတယ်',
  syncDiagNotFound:'settings မတွေ့သေးပါ (ဖတ်လို့ရပါတယ်)',
  syncDiagEmpty:'config အလွတ် ဖြစ်နေပါတယ်',
  syncDiagBadFmt:'config ပုံစံ မမှန်ပါ',
  syncDiagNoKey:'apiKey မပါပါ',
  syncDiagNoProj:'projectId မပါပါ',
  syncDiagNoApp:'appId မပါပါ',
  syncDiagSdkNoFb:'firebase မတွေ့ပါ',
  syncDiagSdkNoAuth:'auth မပါပါ',
  syncDiagSdkNoFs:'firestore မပါပါ',
  syncDiagNoFs:'firestore မရပါ',
});
Object.assign(I18N.en, {
  syncTitle:'Cloud Sync',
  syncDesc:'Syncs data automatically between devices using Firebase. Needs internet, no VPN. Works offline as before when there is no connection.',
  syncCfgLabel:'Firebase config (JSON)',
  syncCfgHint:'Paste your firebaseConfig from Firebase Console → Project settings → Your apps → Web app.',
  syncCodeLabel:'Shop code',
  syncCodeHint:'Leave empty to create a new code. On the second device, enter this code to join.',
  syncEnable:'Enable sync / Join',
  syncDisconnect:'Turn sync off',
  syncCopyCode:'Copy code',
  syncRules:'Firestore Rules',
  syncCopyRules:'Copy rules',
  syncStatus:'Status',
  syncChipOff:'Sync off', syncChipOn:'Synced', syncChipSyncing:'Syncing…', syncChipOffline:'Offline', syncChipErr:'Sync error',
  syncErrCfg:'Invalid config — apiKey, projectId and appId are required',
  syncErrSdk:'Firebase SDK failed to load — please reopen the app',
  syncErrAuth:'Firebase sign-in failed — please check the config',
  syncErrRules:'Firestore rejected the write — please check the Rules (test mode may have expired)',
  syncErrNet:'No internet connection — the app keeps working offline',
  syncEnabled:'Cloud Sync enabled',
  syncDisabled:'Cloud Sync turned off',
  syncDemoWarn:'Demo data cannot be used while sync is on — turn sync off first',
  syncDemoLoadedWarn:'Demo data is loaded — it will sync to other devices',
  syncClearWarn:'Sync is on — clearing here will also clear data on other connected devices.',
  syncJoinWarn:'This device already has data — joining will merge it. Please check item stock afterwards.',
  syncJoined:'Joined — data merged',
  syncCopyHint:'Keep the code secret — anyone with it can read and change the shop data.',
  syncDiagBtn:'Test connection',
  syncDiagRunning:'Testing…',
  syncDiagStepCfg:'Config parse',
  syncDiagStepSdk:'Firebase SDK',
  syncDiagStepNet:'Network to Google',
  syncDiagStepAuth:'Anonymous sign-in',
  syncDiagStepRead:'Firestore read',
  syncDiagSkipped:'Skipped',
  syncDiagAlreadyIn:'Already signed in',
  syncDiagFound:'settings found',
  syncDiagNotFound:'settings not found yet (read OK)',
  syncDiagEmpty:'Config is empty',
  syncDiagBadFmt:'Config format is invalid',
  syncDiagNoKey:'apiKey is missing',
  syncDiagNoProj:'projectId is missing',
  syncDiagNoApp:'appId is missing',
  syncDiagSdkNoFb:'firebase not found',
  syncDiagSdkNoAuth:'auth is missing',
  syncDiagSdkNoFs:'firestore is missing',
  syncDiagNoFs:'firestore unavailable',
});

let LANG = 'my';
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;

/* ---------------- utils ---------------- */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => (Math.round(Number(n) || 0)).toLocaleString('en-US') + ' Ks';
const num = v => { const n = parseFloat(String(v).replace(/,/g, '')); return isNaN(n) ? 0 : n; };
function todayStr(d) { const x = d ? new Date(d) : new Date(); const m = String(x.getMonth()+1).padStart(2,'0'); const dd = String(x.getDate()).padStart(2,'0'); return `${x.getFullYear()}-${m}-${dd}`; }
function dmy(iso) { if (!iso) return ''; const p = iso.split('-'); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso; }
function addDays(iso, n) { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return todayStr(d); }
function mondayOf(iso) { const d = new Date(iso + 'T00:00:00'); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); return todayStr(d); }
function toast(msg, kind) {
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = msg;
  $('#toastRoot').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
async function sha256(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ---------------- store ---------------- */
function emptyDB() {
  return {
    version: 1,
    settings: { shopName: 'PharmaPOS', phone: '', address: '', serviceFee: 0, defaultMin: 5, lang: 'my', theme: 'light' },
    users: [], items: [], customers: [], sales: [], payments: [], purchases: [], expenses: [],
    demo: false
  };
}
let DB = emptyDB();
function loadDB() {
  try { const raw = localStorage.getItem(LS_KEY); if (raw) { const p = JSON.parse(raw); if (p && p.version) DB = Object.assign(emptyDB(), p); } } catch (e) { /* corrupted -> fresh */ }
}
function save() { syncStampDirty(); localStorage.setItem(LS_KEY, JSON.stringify(DB)); syncSchedulePush(); }
loadDB();
/* Backward compat for v1 backups: fields added in v1.1 default sensibly. */
function normalizeDB() {
  for (const p of (DB.purchases || [])) if (!('expiry' in p)) p.expiry = '';
  for (const s of (DB.sales || [])) {
    s.serviceFee = s.serviceFee || 0; s.discount = s.discount || 0;
    if (s.paid == null) s.paid = s.total;
    if (!s.payment) s.payment = s.paid >= s.total ? 'cash' : (s.paid > 0 ? 'partial' : 'credit');
  }
}
normalizeDB();
LANG = (DB.settings && DB.settings.lang) || 'my';

/* ================= CLOUD SYNC — Firebase Firestore (v1.3) =================
   Offline-first stays the default: everything works with sync off or when
   the network is unreachable. When sync is on, local changes are pushed to
   Firestore (last-write-wins by updatedAt) and remote changes arrive via
   onSnapshot listeners. Stock is a stored field: it syncs ONLY through
   transactional deltas (runTransaction), so two devices selling the same
   item at once cannot lose a decrement. Debt is derived from sales and
   payments, so it follows automatically. Local logins (users) are NEVER
   synced. Theme/language are never synced.
   Test hook: window.__POS_FIREBASE_MOCK__ (used by the e2e harness). */
const SYNC_CFG_KEY = 'pharmapos_sync_cfg';
const SYNC_OPS_KEY = 'pharmapos_sync_ops';
const SYNC_DELS_KEY = 'pharmapos_sync_dels';
const SYNC_COLLS = ['items', 'customers', 'sales', 'payments', 'purchases', 'expenses'];
const SYNC_SETTINGS_FIELDS = ['shopName', 'phone', 'address', 'serviceFee', 'defaultMin'];
const FIRESTORE_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /shops/{code}/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}`;
const FB = () => (window.__POS_FIREBASE_MOCK__ || window.firebase || null);
const SYNC_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const Sync = {
  cfg: null, code: null, status: 'off', db: null, uid: null,
  unsubs: [], lastPushed: null, ops: [], dels: {},
  pushTimer: null, retryTimer: null, pullTimer: null,
  applying: false, pulling: false, queueBusy: false, pushing: false,
  settingsUpdatedAt: 0, settingsDirty: false, _pw: false, _timersStarted: false,
  _firstPush: true, _everPushed: false, lastErr: '',
};

function syncLoadPersisted() {
  try { const c = JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || 'null'); if (c && c.config && c.code) { Sync.cfg = c; Sync.code = c.code; Sync.settingsUpdatedAt = c.settingsUpdatedAt || 0; Sync._everPushed = !!c.pushed; } } catch (e) {}
  try { Sync.ops = JSON.parse(localStorage.getItem(SYNC_OPS_KEY) || '[]') || []; } catch (e) { Sync.ops = []; }
  try { Sync.dels = JSON.parse(localStorage.getItem(SYNC_DELS_KEY) || '{}') || {}; } catch (e) { Sync.dels = {}; }
}
function syncSaveCfg() { localStorage.setItem(SYNC_CFG_KEY, JSON.stringify({ config: Sync.cfg.config, code: Sync.code, settingsUpdatedAt: Sync.settingsUpdatedAt, pushed: Sync._everPushed })); }
function syncSaveOps() { localStorage.setItem(SYNC_OPS_KEY, JSON.stringify(Sync.ops)); }
function syncSaveDels() { localStorage.setItem(SYNC_DELS_KEY, JSON.stringify(Sync.dels)); }
function stableStr(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(stableStr).join(',') + ']';
  return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stableStr(v[k])).join(',') + '}';
}
function cleanDoc(d) { return JSON.parse(JSON.stringify(d)); }
function docNoUpdatedAt(d) { const c = Object.assign({}, d); delete c.updatedAt; return c; }
function syncSettingsSubset() { const s = {}; for (const f of SYNC_SETTINGS_FIELDS) s[f] = DB.settings[f]; return s; }
function syncSnapshotState() {
  const s = { settings: Object.assign(syncSettingsSubset(), { updatedAt: Sync.settingsUpdatedAt }) };
  for (const coll of SYNC_COLLS) { s[coll] = {}; for (const d of DB[coll]) s[coll][d.id] = JSON.parse(JSON.stringify(d)); }
  return s;
}
function syncSetStatus(st, msg) {
  Sync.status = st;
  if (st === 'online' || st === 'off') Sync.lastErr = '';
  if (msg) Sync.lastErr = msg;
  const chip = $('#syncChip');
  if (chip) {
    const map = { off: ['blue', 'syncChipOff'], online: ['green', 'syncChipOn'], syncing: ['amber', 'syncChipSyncing'], offline: ['red', 'syncChipOffline'], error: ['red', 'syncChipErr'], connecting: ['amber', 'syncChipSyncing'] };
    const m = map[st] || map.off;
    chip.className = 'pill ' + m[0];
    chip.textContent = '☁️ ' + t(m[1]);
  }
  const showMsg = msg || ((st === 'error' || st === 'offline') && Sync.lastErr ? Sync.lastErr : '');
  const line = $('#syncStatusLine');
  if (line) line.textContent = t('syncStatus') + ': ' + t(( { off: 'syncChipOff', online: 'syncChipOn', syncing: 'syncChipSyncing', offline: 'syncChipOffline', error: 'syncChipErr', connecting: 'syncChipSyncing' })[st] || 'syncChipOff') + (Sync.code ? ' · ' + Sync.code : '') + (showMsg ? ' — ' + showMsg : '');
}
function syncStampDirty() {
  if (!Sync.lastPushed || Sync.applying) return;
  const now = Date.now();
  for (const coll of SYNC_COLLS) {
    const prev = Sync.lastPushed[coll] || {};
    for (const doc of DB[coll]) {
      const p = prev[doc.id];
      if (!p || stableStr(docNoUpdatedAt(doc)) !== stableStr(docNoUpdatedAt(p)) || (doc.updatedAt || 0) !== (p.updatedAt || 0)) doc.updatedAt = now;
    }
  }
  const ps = Sync.lastPushed.settings || {};
  if (SYNC_SETTINGS_FIELDS.some(f => DB.settings[f] !== ps[f])) Sync.settingsDirty = true;
}
function syncSchedulePush() {
  if (!Sync.cfg || Sync.applying || Sync.pulling) return;
  clearTimeout(Sync.pushTimer);
  Sync.pushTimer = setTimeout(() => syncPushNow(), 800);
}
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
async function syncPushNow() {
  if (!Sync.cfg || !Sync.db || Sync.pulling || Sync.pushing) return;
  if (Sync.status === 'off' || Sync.status === 'error') return;
  Sync.pushing = true;
  syncSetStatus('syncing');
  try {
    const includeStock = Sync._firstPush; // first push after enable/join/wipe is absolute, stock included
    const now = Date.now();
    const next = Sync.lastPushed ? JSON.parse(JSON.stringify(Sync.lastPushed)) : syncSnapshotState();
    for (const c of SYNC_COLLS) next[c] = next[c] || {};
    next.settings = next.settings || {};
    const jobs = [];
    for (const coll of SYNC_COLLS) {
      const prev = Sync.lastPushed ? (Sync.lastPushed[coll] || {}) : {};
      for (const doc of DB[coll]) {
        const p = prev[doc.id];
        const changed = includeStock || !p || stableStr(docNoUpdatedAt(doc)) !== stableStr(docNoUpdatedAt(p)) || (doc.updatedAt || 0) !== (p.updatedAt || 0);
        if (!changed) continue;
        const data = cleanDoc(doc);
        if (coll === 'items' && !includeStock) delete data.stock; // stock syncs only via transactions
        const ref = Sync.db.collection('shops').doc(Sync.code).collection(coll).doc(doc.id);
        jobs.push(withTimeout(ref.set(data, { merge: true }), 8000).then(() => { next[coll][doc.id] = JSON.parse(JSON.stringify(doc)); return true; }).catch(() => false));
      }
      for (const id of Object.keys(prev)) {
        if (DB[coll].some(d => d.id === id)) continue;
        const ref = Sync.db.collection('shops').doc(Sync.code).collection(coll).doc(id);
        jobs.push(withTimeout(ref.set({ deleted: true, updatedAt: now }, { merge: true }), 8000).then(() => { delete next[coll][id]; return true; }).catch(() => false));
      }
    }
    for (const coll of Object.keys(Sync.dels)) {
      for (const id of Sync.dels[coll]) {
        if (DB[coll] && DB[coll].some(d => d.id === id)) continue; // doc exists again — skip tombstone
        const ref = Sync.db.collection('shops').doc(Sync.code).collection(coll).doc(id);
        jobs.push(withTimeout(ref.set({ deleted: true, updatedAt: now }, { merge: true }), 8000).then(() => { Sync.dels[coll] = Sync.dels[coll].filter(x => x !== id); return true; }).catch(() => false));
      }
      if (Sync.dels[coll] && !Sync.dels[coll].length) delete Sync.dels[coll];
    }
    syncSaveDels();
    if (Sync.settingsDirty || includeStock) {
      const sub = syncSettingsSubset();
      const ref = Sync.db.collection('shops').doc(Sync.code).collection('meta').doc('settings');
      jobs.push(withTimeout(ref.set(Object.assign({}, sub, { updatedAt: now }), { merge: true }), 8000).then(() => { Sync.settingsUpdatedAt = now; Sync.settingsDirty = false; next.settings = Object.assign({}, sub, { updatedAt: now }); syncSaveCfg(); return true; }).catch(() => false));
    }
    const results = await Promise.all(jobs);
    const ok = results.filter(Boolean).length;
    Sync.lastPushed = next;
    if (jobs.length === 0 || ok > 0) { Sync._firstPush = false; Sync._everPushed = true; syncSaveCfg(); } // all-failed push stays absolute next time
    syncSetStatus(jobs.length > 0 && ok === 0 ? 'offline' : (Sync._pw ? 'syncing' : 'online'));
    syncProcessQueue();
  } catch (e) { syncSetStatus('offline'); }
  finally { Sync.pushing = false; }
}
function syncEnqueueStockOp(itemId, delta) {
  if (!Sync.cfg || !delta) return;
  Sync.ops.push({ itemId, delta, ts: Date.now() });
  syncSaveOps();
  syncProcessQueue();
}
async function syncProcessQueue() {
  if (!Sync.cfg || !Sync.db || Sync.queueBusy || Sync.pulling) return;
  if (Sync.status === 'off' || Sync.status === 'error') return;
  Sync.queueBusy = true;
  try {
    while (Sync.ops.length) {
      const op = Sync.ops[0];
      const it = DB.items.find(x => x.id === op.itemId);
      if (!it) { Sync.ops.shift(); syncSaveOps(); continue; } // item deleted locally — drop the op
      const ref = Sync.db.collection('shops').doc(Sync.code).collection('items').doc(op.itemId);
      try {
        await withTimeout(Sync.db.runTransaction(async (tx) => {
          const snap = await tx.get(ref);
          if (!snap.exists) { tx.set(ref, cleanDoc(it)); return; }
          const remote = snap.data() || {};
          // Missing stock on an existing remote doc means "0 so far" — the
          // local stock already includes this delta, so never seed from it.
          const newStock = Math.max(0, (remote.stock === undefined ? 0 : remote.stock) + op.delta);
          tx.set(ref, { stock: newStock, updatedAt: Math.max(remote.updatedAt || 0, op.ts, it.updatedAt || 0) }, { merge: true });
        }), 10000);
        Sync.ops.shift(); syncSaveOps();
        if (Sync.lastPushed && Sync.lastPushed.items && Sync.lastPushed.items[op.itemId]) {
          Sync.lastPushed.items[op.itemId].stock = it.stock;
          Sync.lastPushed.items[op.itemId].updatedAt = Math.max(Sync.lastPushed.items[op.itemId].updatedAt || 0, op.ts);
        }
      } catch (e) { break; } // offline / failed — keep the op, retry later
    }
  } finally { Sync.queueBusy = false; }
}
function syncApplyRemote(coll, id, data) {
  if (!data) return false;
  if (data.deleted) {
    const idx = DB[coll].findIndex(x => x.id === id);
    if (idx < 0) { if (Sync.lastPushed && Sync.lastPushed[coll]) delete Sync.lastPushed[coll][id]; return false; }
    DB[coll].splice(idx, 1);
    if (Sync.lastPushed && Sync.lastPushed[coll]) delete Sync.lastPushed[coll][id];
    Sync.ops = Sync.ops.filter(o => o.itemId !== id); syncSaveOps();
    return true;
  }
  const incoming = cleanDoc(data);
  const local = DB[coll].find(x => x.id === id);
  if (!local) {
    DB[coll].push(incoming);
    if (Sync.lastPushed) { Sync.lastPushed[coll] = Sync.lastPushed[coll] || {}; Sync.lastPushed[coll][id] = JSON.parse(JSON.stringify(incoming)); }
    return true;
  }
  let changed = false;
  if (coll === 'items') {
    const base = (Sync.lastPushed && Sync.lastPushed[coll] && Sync.lastPushed[coll][id]) || null;
    const hasPending = Sync.ops.some(o => o.itemId === id);
    if ((incoming.updatedAt || 0) > (local.updatedAt || 0)) {
      const keepStock = local.stock;
      Object.assign(local, incoming);
      if (hasPending) local.stock = keepStock;
      changed = true;
    } else if (!hasPending && base && incoming.stock !== undefined && incoming.stock !== base.stock && incoming.stock !== local.stock) {
      local.stock = incoming.stock; changed = true; // foreign stock change with skewed clock
    }
    if (changed) local.updatedAt = Math.max(local.updatedAt || 0, incoming.updatedAt || 0);
  } else {
    if ((incoming.updatedAt || 0) > (local.updatedAt || 0)) { Object.assign(local, incoming); changed = true; }
  }
  if (changed && Sync.lastPushed) {
    Sync.lastPushed[coll] = Sync.lastPushed[coll] || {};
    Sync.lastPushed[coll][id] = JSON.parse(JSON.stringify(local));
  }
  return changed;
}
function syncApplySettings(data) {
  if (!data || data.deleted) return false;
  if ((data.updatedAt || 0) <= Sync.settingsUpdatedAt) return false;
  for (const f of SYNC_SETTINGS_FIELDS) if (data[f] !== undefined) DB.settings[f] = data[f];
  Sync.settingsUpdatedAt = data.updatedAt || 0;
  syncSaveCfg();
  if (Sync.lastPushed) Sync.lastPushed.settings = Object.assign(syncSettingsSubset(), { updatedAt: Sync.settingsUpdatedAt });
  return true;
}
function syncStopListeners() { for (const u of Sync.unsubs) { try { u(); } catch (e) {} } Sync.unsubs = []; }
function syncStartListeners() {
  syncStopListeners();
  const db = Sync.db; if (!db) return;
  Sync.pulling = true;
  // Baseline for the pull: empty. applyRemote fills it in with every doc the
  // remote sends, so local-only docs stay "not yet pushed" and upload next.
  if (!Sync.lastPushed) {
    Sync.lastPushed = { settings: Object.assign(syncSettingsSubset(), { updatedAt: Sync.settingsUpdatedAt }) };
    for (const c of SYNC_COLLS) Sync.lastPushed[c] = {};
  }
  const total = SYNC_COLLS.length + 1;
  let firsts = 0;
  const onFirst = () => {
    firsts++;
    if (firsts >= total) {
      clearTimeout(Sync.pullTimer);
      if (!Sync.pulling) return;
      Sync.pulling = false;
      Sync.settingsDirty = false;
      syncSetStatus('online');
      renderApp();
      syncPushNow();
    }
  };
  Sync.pullTimer = setTimeout(() => {
    if (Sync.pulling) {
      Sync.pulling = false;
      syncSetStatus('offline');
      renderApp();
    }
  }, 12000);
  for (const coll of SYNC_COLLS) {
    try {
      const ref = db.collection('shops').doc(Sync.code).collection(coll);
      let first = true;
      const unsub = ref.onSnapshot(snap => {
        let changed = false;
        Sync.applying = true;
        try {
          (snap.docChanges ? snap.docChanges() : []).forEach(ch => {
            if (ch.type === 'removed') changed = syncApplyRemote(coll, ch.doc.id, { deleted: true, updatedAt: Date.now() }) || changed;
            else changed = syncApplyRemote(coll, ch.doc.id, ch.doc.data()) || changed;
          });
        } finally { Sync.applying = false; }
        if (changed) { save(); renderApp(); }
        if (snap.metadata && snap.metadata.hasPendingWrites) { Sync._pw = true; syncSetStatus('syncing'); }
        else { Sync._pw = false; if (Sync.status === 'syncing' || Sync.status === 'online') syncSetStatus('online'); }
        if (first) { first = false; onFirst(); }
      }, err => { syncSetStatus('offline'); if (first) { first = false; onFirst(); } });
      Sync.unsubs.push(unsub);
    } catch (e) { onFirst(); }
  }
  try {
    const ref = db.collection('shops').doc(Sync.code).collection('meta').doc('settings');
    let first = true;
    const unsub = ref.onSnapshot(snap => {
      let changed = false;
      Sync.applying = true;
      try { if (snap.exists && snap.data()) changed = syncApplySettings(snap.data()); } finally { Sync.applying = false; }
      if (changed) { save(); renderApp(); }
      if (first) { first = false; onFirst(); }
    }, err => { if (first) { first = false; onFirst(); } });
    Sync.unsubs.push(unsub);
  } catch (e) { onFirst(); }
}
function genShopCode() {
  let s = 'POS-';
  for (let i = 0; i < 8; i++) s += SYNC_CODE_ALPHABET[Math.floor(Math.random() * SYNC_CODE_ALPHABET.length)];
  return s;
}
function parseFirebaseConfig(text) {
  if (!text) return null;
  let t = text.trim().replace(/^\s*(const|let|var)\s+firebaseConfig\s*=\s*/, '').replace(/;\s*$/, '');
  const pick = o => {
    const c = (o && o.firebaseConfig) || o;
    if (!c || !c.apiKey || !c.projectId || !c.appId) return null;
    return { apiKey: c.apiKey, authDomain: c.authDomain || '', projectId: c.projectId, storageBucket: c.storageBucket || '', messagingSenderId: c.messagingSenderId || '', appId: c.appId };
  };
  try { const o = JSON.parse(t); const r = pick(o); if (r) return r; } catch (e) {}
  const c = {};
  for (const line of t.split('\n')) { const m = line.match(/^\s*([A-Za-z]+)\s*[:=]\s*["']?([^"'\s,;]+)["']?\s*,?\s*$/); if (m) c[m[1]] = m[2]; }
  return pick(c);
}
function syncStartTimers() {
  if (Sync._timersStarted) return;
  Sync._timersStarted = true;
  window.addEventListener('online', () => { if (Sync.cfg && Sync.status !== 'off') syncConnect(); });
  setInterval(() => { if (Sync.cfg && Sync.status !== 'off' && Sync.status !== 'error') { syncPushNow(); syncProcessQueue(); } }, 20000);
}
async function syncEnable() {
  const raw = ($('#syncCfg').value || '').trim();
  const codeInput = ($('#syncCode').value || '').trim();
  const cfg = parseFirebaseConfig(raw);
  if (!cfg) { toast(t('syncErrCfg'), 'err'); return; }
  const fb = FB();
  if (!fb) { toast(t('syncErrSdk'), 'err'); return; }
  Sync.pulling = true;
  syncSetStatus('connecting');
  try {
    syncStopListeners();
    if (fb.apps && fb.apps.length) {
      const app0 = fb.apps[0];
      if (app0.options && app0.options.projectId && app0.options.projectId !== cfg.projectId) {
        try { await app0.delete(); } catch (e) {}
        fb.initializeApp(cfg);
      }
    } else fb.initializeApp(cfg);
    const cred = await fb.auth().signInAnonymously();
    Sync.uid = cred.user.uid;
    const db = fb.firestore();
    // v1.8: NO IndexedDB persistence — Firestore 10.12.2's persistence layer
    // throws "internal assertion failed: Unexpected state" on Android WebView
    // after process restarts / app delete+re-init. All local records live in
    // localStorage; Firestore is only the sync transport, so memory cache is enough.
    Sync.db = db;
    let code = codeInput;
    const settingsRef = () => db.collection('shops').doc(code).collection('meta').doc('settings');
    if (code) {
      const snap = await settingsRef().get();
      if (!snap.exists) { Sync.pulling = false; syncSetStatus('error'); toast(t('syncErrCode'), 'err'); return; }
      const hasLocalData = DB.items.length || DB.sales.length || DB.customers.length;
      if (hasLocalData) toast(t('syncJoinWarn'));
    } else {
      code = genShopCode();
      const existing = await settingsRef().get();
      if (existing.exists) code = genShopCode();
      const sub = syncSettingsSubset();
      const now = Date.now();
      await settingsRef().set(Object.assign({}, sub, { updatedAt: now }), { merge: true });
      const back = await settingsRef().get();
      if (!back.exists) throw new Error('handshake failed');
      Sync.settingsUpdatedAt = now;
    }
    Sync.cfg = { config: cfg }; Sync.code = code;
    Sync.lastPushed = null; Sync._firstPush = true; Sync._everPushed = false;
    syncSaveCfg();
    syncStartTimers();
    if (DB.demo) toast(t('syncDemoLoadedWarn'));
    toast(codeInput ? t('syncJoined') : t('syncEnabled'), 'ok');
    syncStartListeners();
    renderApp();
  } catch (e) {
    Sync.pulling = false;
    console.warn('sync enable failed', e);
    const msg = String((e && e.code) || (e && e.message) || e);
    const code = (e && e.code) ? String(e.code) : 'unknown';
    if (/permission|denied/i.test(msg)) { syncSetStatus('error', code); toast(t('syncErrRules'), 'err'); }
    else if (/auth|api-key|api key|invalid/i.test(msg)) { syncSetStatus('error', code); toast(t('syncErrAuth'), 'err'); }
    else if (/network|unavailable|failed to fetch|timeout/i.test(msg)) { syncSetStatus('offline', code); toast(t('syncErrNet'), 'err'); }
    else { syncSetStatus('error', code); toast(t('syncErrAuth'), 'err'); }
  }
}
async function syncConnect() {
  const fb = FB();
  if (!fb || !Sync.cfg) { syncSetStatus('error'); return; }
  Sync.pulling = true;
  syncSetStatus('connecting');
  try {
    syncStopListeners();
    if (fb.apps && fb.apps.length) {
      const app0 = fb.apps[0];
      if (app0.options && app0.options.projectId && app0.options.projectId !== Sync.cfg.config.projectId) {
        try { await app0.delete(); } catch (e) {}
        fb.initializeApp(Sync.cfg.config);
      }
    } else fb.initializeApp(Sync.cfg.config);
    const cred = await fb.auth().signInAnonymously();
    Sync.uid = cred.user.uid;
    const db = fb.firestore();
    // v1.8: no IndexedDB persistence — see syncEnable (memory cache only).
    Sync.db = db;
    Sync.lastPushed = null; Sync._firstPush = !Sync._everPushed; // reconnect: diff-push only (stock via queue ops)
    syncStartTimers();
    syncStartListeners();
  } catch (e) {
    Sync.pulling = false;
    syncSetStatus('offline');
    clearTimeout(Sync.retryTimer);
    Sync.retryTimer = setTimeout(() => syncConnect(), 30000);
  }
}
/* ---------------- connection diagnostics (v1.3.1) ----------------
   "Test connection" checks each sync step separately and shows ✓/✗ per
   step, so a failing device can tell us exactly where it stops.
   It never changes sync state, never creates a shop code, never saves a
   config, and never displays api keys, tokens or uids. If the test itself
   signed in (and sync was not configured), it signs out again. */
async function syncTestConnection() {
  const btn = $('#syncDiagBtn');
  const btnLabel = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '🔍 ' + t('syncDiagRunning'); }
  const names = [t('syncDiagStepCfg'), t('syncDiagStepSdk'), t('syncDiagStepNet'), t('syncDiagStepAuth'), t('syncDiagStepRead')];
  const results = names.map(n => ({ name: n, state: 'run', detail: '' }));
  const render = () => {
    const el = $('#syncDiagResults');
    if (!el) return;
    el.innerHTML = results.map(r => {
      const cls = r.state === 'ok' ? 'diag-ok' : r.state === 'fail' ? 'diag-fail' : r.state === 'skip' ? 'diag-skip' : 'diag-run';
      const mark = r.state === 'ok' ? '✓' : r.state === 'fail' ? '✗' : r.state === 'skip' ? '–' : '…';
      return `<div class="diag-row ${cls}"><span class="diag-mark">${mark}</span><span class="diag-name">${esc(r.name)}</span><span class="diag-detail">${esc(r.detail || '')}</span></div>`;
    }).join('');
  };
  const set = (i, state, detail) => { results[i] = { name: results[i].name, state, detail: detail || '' }; render(); };
  const skipRest = (from) => { for (let i = from; i < 5; i++) set(i, 'skip', t('syncDiagSkipped')); };
  const errInfo = e => {
    const c = e && e.code ? String(e.code) : '';
    const m = String((e && e.message) || e || '').replace(/\s+/g, ' ');
    const s = c ? (m && m !== c ? c + ': ' + m : c) : m;
    return s.slice(0, 120);
  };
  const done = () => { if (btn) { btn.disabled = false; btn.textContent = btnLabel; } };
  render();

  // (a) config parse
  const field = $('#syncCfg');
  const raw = field ? field.value : (Sync.cfg ? JSON.stringify(Sync.cfg.config) : '');
  const cfg = parseFirebaseConfig(raw);
  if (!cfg) {
    let why = t('syncDiagBadFmt');
    if (!raw.trim()) why = t('syncDiagEmpty');
    else if (!/apiKey/i.test(raw)) why = t('syncDiagNoKey');
    else if (!/projectId/i.test(raw)) why = t('syncDiagNoProj');
    else if (!/appId/i.test(raw)) why = t('syncDiagNoApp');
    set(0, 'fail', why); skipRest(1); done(); return;
  }
  set(0, 'ok', cfg.projectId);

  // (b) Firebase SDK loaded
  const fb = FB();
  if (!fb) { set(1, 'fail', t('syncDiagSdkNoFb')); skipRest(2); done(); return; }
  const missing = [];
  if (typeof fb.auth !== 'function') missing.push(t('syncDiagSdkNoAuth'));
  if (typeof fb.firestore !== 'function') missing.push(t('syncDiagSdkNoFs'));
  if (missing.length) { set(1, 'fail', missing.join(', ')); skipRest(2); done(); return; }
  set(1, 'ok', '');

  // (c) network to Google — plain fetch; any HTTP response means reached
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    let resp;
    try {
      resp = await fetch('https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(cfg.projectId) + '/databases/(default)/documents/shops?pageSize=1&key=' + encodeURIComponent(cfg.apiKey), { method: 'GET', signal: ctrl.signal });
    } finally { clearTimeout(timer); }
    set(2, 'ok', 'HTTP ' + resp.status);
  } catch (e) {
    set(2, 'fail', String((e && e.name === 'AbortError') ? 'timeout (10s)' : ((e && e.message) || e || '')).replace(/\s+/g, ' ').slice(0, 120));
    skipRest(3); done(); return;
  }

  // (d) anonymous sign-in (skipped if already signed in)
  let signedInByTest = false;
  let db = null;
  const alreadyIn = !!(Sync.cfg && Sync.uid);
  if (alreadyIn) {
    set(3, 'skip', t('syncDiagAlreadyIn'));
    db = Sync.db;
    if (!db) { try { db = fb.firestore(); } catch (e) { db = null; } }
  } else {
    try {
      if (fb.apps && fb.apps.length) {
        const app0 = fb.apps[0];
        if (app0.options && app0.options.projectId && app0.options.projectId !== cfg.projectId) {
          try { await app0.delete(); } catch (e) {}
          fb.initializeApp(cfg);
        }
      } else fb.initializeApp(cfg);
      const cred = await fb.auth().signInAnonymously();
      if (cred && cred.user && cred.user.uid) signedInByTest = true;
      set(3, 'ok', '');
      db = fb.firestore();
      Sync.db = db; // v1.8: fresh instance after a possible app0.delete()+re-init — never let step (e) or later code use a stale one
    } catch (e) {
      set(3, 'fail', errInfo(e)); skipRest(4); done(); return;
    }
  }

  // (e) Firestore read — shop settings if a code is given, else a list probe
  try {
    if (!db) throw { code: '', message: t('syncDiagNoFs') };
    const codeField = $('#syncCode');
    const code = (codeField ? codeField.value.trim() : '') || Sync.code || '';
    if (code) {
      const snap = await db.collection('shops').doc(code).collection('meta').doc('settings').get();
      set(4, 'ok', snap && snap.exists ? t('syncDiagFound') : t('syncDiagNotFound'));
    } else {
      await db.collection('shops').limit(1).get();
      set(4, 'ok', '');
    }
  } catch (e) {
    set(4, 'fail', errInfo(e));
  }

  // leave no session behind when the test signed in on an unconfigured device
  if (signedInByTest && !Sync.cfg) {
    try { await fb.auth().signOut(); } catch (e) {}
  }
  done();
}
function syncDisconnect() {
  syncStopListeners();
  clearTimeout(Sync.pullTimer);
  try { const fb = FB(); if (fb && fb.auth) fb.auth().signOut().catch(() => {}); } catch (e) {}
  Sync.cfg = null; Sync.code = null; Sync.db = null; Sync.uid = null;
  Sync.lastPushed = null; Sync._firstPush = true; Sync.ops = []; syncSaveOps();
  localStorage.removeItem(SYNC_CFG_KEY);
  localStorage.removeItem(SYNC_DELS_KEY); Sync.dels = {};
  syncSetStatus('off');
  toast(t('syncDisabled'), 'ok');
  renderApp();
}
function syncOnLocalWipe() {
  if (!Sync.cfg) return;
  // Remember every synced doc id so the next push writes tombstones for them.
  Sync.dels = {};
  for (const coll of SYNC_COLLS) Sync.dels[coll] = DB[coll].map(d => d.id);
  syncSaveDels();
  Sync.lastPushed = null; Sync._firstPush = true;
  Sync.ops = []; syncSaveOps();
}
function copyText(str) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(str).then(() => toast(t('copied'), 'ok')).catch(() => fallbackCopy(str));
  } else fallbackCopy(str);
}
function fallbackCopy(str) {
  const ta = document.createElement('textarea'); ta.value = str; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast(t('copied'), 'ok'); } catch (e) { toast(t('syncErrCfg'), 'err'); }
  ta.remove();
}
function syncInit() {
  syncLoadPersisted();
  if (!Sync.cfg) { syncSetStatus('off'); return; }
  syncConnect();
}

function customerDebt(cid) {
  let d = 0;
  for (const s of DB.sales) if (!s.voided && s.customerId === cid) d += (s.total - s.paid);
  for (const p of DB.payments) if (p.customerId === cid) d -= p.amount;
  return Math.max(0, Math.round(d));
}
function customerTotalBought(cid) {
  let s = 0; for (const x of DB.sales) if (!x.voided && x.customerId === cid) s += x.total; return s;
}
function totalCustomerDebt() { return DB.customers.reduce((a, c) => a + customerDebt(c.id), 0); }

/* ---------------- modal ---------------- */
function openModal(html) {
  const r = $('#modalRoot');
  r.innerHTML = `<div class="modal">${html}</div>`;
  r.classList.add('open');
  r.onclick = e => { if (e.target === r) closeModal(); };
}
function closeModal() { const r = $('#modalRoot'); r.classList.remove('open'); r.innerHTML = ''; }
function confirmDlg(title, msg, okLabel, onOk) {
  openModal(`<h2>${esc(title)}</h2><p class="sub">${esc(msg)}</p>
    <div class="actions"><button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
    <button class="btn danger" id="cfOk">${esc(okLabel || t('ok'))}</button></div>`);
  $('#cfOk').onclick = () => { closeModal(); onOk(); };
}

/* ---------------- auth ---------------- */
let SESSION = null;
try { SESSION = JSON.parse(sessionStorage.getItem('pharmapos_session') || 'null'); } catch (e) {}
function currentUser() { return SESSION ? DB.users.find(u => u.id === SESSION.uid) : null; }

function renderAuth() {
  applyTheme();
  $('#appView').classList.add('hidden');
  const av = $('#authView'); av.classList.remove('hidden');
  const box = $('#authBox');
  const hasUsers = DB.users.length > 0;
  if (!hasUsers) {
    box.innerHTML = `
      <p class="muted" style="margin-bottom:14px">${t('firstRun')}</p>
      <div class="field"><label>${t('fullName')}</label><input id="aName" autocomplete="off"></div>
      <div class="field"><label>${t('username')}</label><input id="aUser" autocomplete="off"></div>
      <div class="field"><label>${t('password')}</label><input id="aPass" type="password"></div>
      <button class="btn primary block" id="aGo">${t('createOwner')}</button>`;
    $('#aGo').onclick = async () => {
      const name = $('#aName').value.trim(), user = $('#aUser').value.trim(), pass = $('#aPass').value;
      if (!name || !user || pass.length < 4) { toast(t('required') + ' (4+)', 'err'); return; }
      const salt = uid(); const hash = await sha256(salt + '::' + pass);
      const u = { id: uid(), username: user, name, salt, hash, role: 'owner', createdAt: todayStr() };
      DB.users.push(u); save();
      startSession(u); toast(t('saved'), 'ok');
    };
  } else {
    box.innerHTML = `
      <div class="field"><label>${t('username')}</label><input id="aUser" autocomplete="off"></div>
      <div class="field"><label>${t('password')}</label><input id="aPass" type="password"></div>
      <button class="btn primary block" id="aGo">${t('login')}</button>
      <p style="margin-top:14px;font-size:13px;color:var(--muted)">${t('noAccount')}
        <a href="#" id="aSignup" style="color:var(--acc)">${t('signup')}</a></p>
      <div id="signupBox" class="hidden" style="margin-top:10px;text-align:left">
        <p class="small" style="margin-bottom:10px">${t('signupStaff')}</p>
        <div class="field"><label>${t('fullName')}</label><input id="sName" autocomplete="off"></div>
        <div class="field"><label>${t('username')}</label><input id="sUser" autocomplete="off"></div>
        <div class="field"><label>${t('password')}</label><input id="sPass" type="password"></div>
        <button class="btn violet block" id="sGo">${t('signup')}</button>
      </div>`;
    const doLogin = async () => {
      const user = $('#aUser').value.trim(), pass = $('#aPass').value;
      const u = DB.users.find(x => x.username === user);
      if (!u) { toast(t('wrongPass'), 'err'); return; }
      const h = await sha256(u.salt + '::' + pass);
      if (h !== u.hash) { toast(t('wrongPass'), 'err'); return; }
      startSession(u);
    };
    $('#aGo').onclick = doLogin;
    $('#aPass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
    $('#aSignup').onclick = e => { e.preventDefault(); $('#signupBox').classList.toggle('hidden'); };
    $('#sGo').onclick = async () => {
      const name = $('#sName').value.trim(), user = $('#sUser').value.trim(), pass = $('#sPass').value;
      if (!name || !user || pass.length < 4) { toast(t('required') + ' (4+)', 'err'); return; }
      if (DB.users.some(x => x.username === user)) { toast(t('userExists'), 'err'); return; }
      const salt = uid(); const hash = await sha256(salt + '::' + pass);
      const u = { id: uid(), username: user, name, salt, hash, role: 'staff', createdAt: todayStr() };
      DB.users.push(u); save();
      startSession(u); toast(t('saved'), 'ok');
    };
  }
}
function startSession(u) {
  SESSION = { uid: u.id };
  sessionStorage.setItem('pharmapos_session', JSON.stringify(SESSION));
  renderApp();
}
function logout() {
  SESSION = null; sessionStorage.removeItem('pharmapos_session');
  renderAuth();
}

/* ---------------- shell ---------------- */
const TABS = [
  { id: 'sale', ic: '🛒' }, { id: 'purchase', ic: '📦' }, { id: 'customer', ic: '👥' },
  { id: 'expense', ic: '💸' }, { id: 'report', ic: '📊' }, { id: 'setting', ic: '⚙️' },
];
const ui = {
  tab: 'sale',
  saleCart: {}, saleSearch: '', saleFee: null, saleDiscount: '',
  saleCustomer: '', saleCash: '',
  purSearch: '', purNew: false, purItem: '',
  // Purchase-form draft: survives renderApp() rebuilds (search typing,
  // mode switches, sync-triggered refreshes). Cleared only on save.
  purDraft: { date: '', name: '', unit: '', min: '', qty: '1', buy: '', sell: '', supp: '', exp: '' },
  custSearch: '', custSort: 'alpha', custDetail: null,
  repPeriod: 'daily', repDate: todayStr(),
};
function freshPurDraft() { return { date: '', name: '', unit: '', min: '', qty: '1', buy: '', sell: '', supp: '', exp: '' }; }
function renderApp() {
  // Keep the user's scroll position: rebuilding the view used to throw
  // the user back to the top on every "+" tap / search keystroke (v1.6).
  const scrollY = window.scrollY;
  // v1.7: if the user is typing in a field, a rebuild (e.g. a sync
  // refresh) must not steal focus or close the soft keyboard. Remember
  // the focused input and restore it (with caret) after re-binding.
  const ae = document.activeElement;
  const focusId = (ae && ae.id) ? ae.id : '';
  const focusSel = focusId ? [ae.selectionStart, ae.selectionEnd] : null;
  applyTheme();
  const u = currentUser();
  if (!u) { renderAuth(); return; }
  $('#authView').classList.add('hidden');
  $('#appView').classList.remove('hidden');
  $('#shopNameHdr').textContent = DB.settings.shopName || 'PharmaPOS';
  $('#userChip').textContent = `${u.name} · ${u.role === 'owner' ? t('owner') : t('staff')}`;
  $('#langBtn').textContent = LANG === 'my' ? 'EN' : 'မြန်မာ';
  $('#tabbar').innerHTML = TABS.map(x =>
    `<button data-tab="${x.id}" class="${ui.tab === x.id ? 'active' : ''}"><span class="ic">${x.ic}</span>${t(x.id)}</button>`).join('');
  $$('#tabbar button').forEach(b => b.onclick = () => { ui.tab = b.dataset.tab; renderApp(); window.scrollTo(0, 0); });
  const v = $('#view');
  if (ui.tab === 'sale') v.innerHTML = saleHTML();
  else if (ui.tab === 'purchase') v.innerHTML = purchaseHTML();
  else if (ui.tab === 'customer') v.innerHTML = customerHTML();
  else if (ui.tab === 'expense') v.innerHTML = expenseHTML();
  else if (ui.tab === 'report') v.innerHTML = reportHTML();
  else v.innerHTML = settingsHTML();
  bindView();
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (I18N[LANG][k]) el.textContent = I18N[LANG][k]; });
  syncSetStatus(Sync.status);
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el && el.focus) {
      el.focus({ preventScroll: true });
      if (focusSel && el.setSelectionRange) { try { el.setSelectionRange(focusSel[0], focusSel[1]); } catch (e) {} }
    }
  }
  window.scrollTo(0, scrollY);
}
function setLang(l) { LANG = l; DB.settings.lang = l; save(); renderApp(); }
function applyTheme() { document.body.classList.toggle('dark', (DB.settings.theme || 'light') === 'dark'); }
function setTheme(th) { DB.settings.theme = th; save(); applyTheme(); renderApp(); }

/* ---------------- SALE ---------------- */
function cartLines() {
  return Object.entries(ui.saleCart).map(([id, qty]) => {
    const it = DB.items.find(x => x.id === id);
    return it ? { ...it, qty } : null;
  }).filter(Boolean);
}
function cartSubtotal() { return cartLines().reduce((a, l) => a + l.qty * l.sellPrice, 0); }
function saleFee() { return ui.saleFee === null ? (DB.settings.serviceFee || 0) : num(ui.saleFee); }
function saleTotal() { return Math.max(0, cartSubtotal() + saleFee() - num(ui.saleDiscount)); }

function saleHTML() {
  const lines = cartLines();
  const sub = cartSubtotal(), fee = saleFee(), total = saleTotal();
  const received = ui.saleCash === '' ? total : num(ui.saleCash);
  const diff = received - total;
  return `
  <div class="card glass">
    <h3>🛒 ${t('sale')}</h3>
    <div class="searchbar"><input id="saleSearch" placeholder="${t('searchItem')}" value="${esc(ui.saleSearch)}" autocomplete="off"></div>
    <div id="saleResults">${saleResultsHTML()}</div>
  </div>

  <div class="card glass">
    <h3>${t('cart')} (<span id="cartCount">${lines.length}</span>)</h3>
    <div id="cartLines">${cartLinesHTML()}</div>
    <div class="divider"></div>
    <div class="row">
      <div class="field"><label>${t('serviceFee')}</label><input id="saleFee" type="number" min="0" value="${fee}" inputmode="numeric"></div>
      <div class="field"><label>${t('discount')}</label><input id="saleDiscount" type="number" min="0" value="${esc(ui.saleDiscount)}" inputmode="numeric"></div>
    </div>
    <div class="total-line"><span>${t('subtotal')}</span><b id="totSub">${fmt(sub)}</b></div>
    <div class="total-line"><span>${t('serviceFee')}</span><b id="totFee">${fmt(fee)}</b></div>
    <div class="total-line"><span>${t('discount')}</span><b id="totDisc">− ${fmt(num(ui.saleDiscount))}</b></div>
    <div class="total-line grand"><span>${t('total')}</span><b id="totGrand">${fmt(total)}</b></div>
    <div class="field" style="margin-top:12px"><label>${t('pickCustomer')}</label>
      <select id="saleCustomer"><option value="">—</option>
      ${DB.customers.map(c => `<option value="${c.id}" ${ui.saleCustomer === c.id ? 'selected' : ''}>${esc(c.name)} (${fmt(customerDebt(c.id))} ${t('debt')})</option>`).join('')}
      </select>
      <p class="small" style="margin-top:4px">${t('optionalCust')}</p></div>
    <div class="field"><label>${t('amountGiven')}</label>
      <input id="saleCash" type="number" min="0" value="${esc(ui.saleCash)}" inputmode="numeric" placeholder="${fmt(total)}"></div>
    <div class="total-line"><span id="totDiffLabel">${diff >= 0 ? t('changeDue') : t('remainingDebt')}</span><b id="totDiff" class="${diff < 0 ? 'money debt' : ''}">${fmt(Math.abs(diff))}</b></div>
    <p id="debtWarn" class="small" style="color:var(--red);margin-bottom:8px;${(diff < 0 && !ui.saleCustomer) ? '' : 'display:none'}">${t('needCustomerDebt')}</p>
    <button class="btn primary block" id="completeSale" style="margin-top:8px">${t('completeSale')}</button>
  </div>

  <div class="card glass">
    <h3>${t('todaySales')}</h3>
    ${todaySalesList()}
  </div>`;
}
/* ---- In-place updates, v1.7 ----
   Typing in a search box used to call renderApp() on every keystroke,
   which destroyed and recreated the input itself — on the Pad WebView
   that reads as a full refresh and closes the soft keyboard. These
   helpers update ONLY the list / totals that changed; the input the
   user is typing in is never touched. */
function saleResultsHTML() {
  const q = ui.saleSearch.trim().toLowerCase();
  const found = q ? DB.items.filter(i => i.name.toLowerCase().includes(q)).slice(0, 30) : DB.items.slice(0, 30);
  if (found.length === 0) return `<div class="empty">${t('noItems')}</div>`;
  return found.map(i => `
      <div class="list-item glass" data-add-row="${i.id}">
        <div class="grow"><div class="t">${esc(i.name)}</div>
          <div class="s">${esc(i.unit)} · ${fmt(i.sellPrice)} · ${t('stock')}: ${i.stock}</div></div>
        ${ui.saleCart[i.id] ? `<span class="pill blue">✓ ${ui.saleCart[i.id]} ${t('inCart')}</span>` : ''}
        <span class="pill ${i.stock <= i.minStock ? 'red' : 'green'}">${i.stock <= i.minStock ? t('lowStock') : i.stock}</span>
        <button class="btn sm primary add-btn" data-add="${i.id}">+</button>
      </div>`).join('');
}
function bindSaleResults() {
  $$('#saleResults [data-add-row]').forEach(el => el.onclick = () => addToCart(el.dataset.addRow));
  $$('#saleResults [data-add]').forEach(b => b.onclick = e => { e.stopPropagation(); addToCart(b.dataset.add); });
}
/* v1.7: the filtered list shrinks the card, so a sticky search bar rides up
   with it; if the focused input leaves the viewport, bring it back
   synchronously (Chrome would do it a beat later, after a visible flicker). */
function keepInputVisible(id) {
  const inp = document.getElementById(id);
  if (!inp || document.activeElement !== inp) return;
  const r = inp.getBoundingClientRect();
  if (r.top < 0 || r.bottom > window.innerHeight) inp.scrollIntoView({ block: 'nearest' });
}
function refreshSaleResults() {
  const c = $('#saleResults'); if (!c) return;
  const sy = window.scrollY;
  c.innerHTML = saleResultsHTML(); bindSaleResults();
  window.scrollTo(0, sy);
  keepInputVisible('saleSearch');
}
function cartLinesHTML() {
  const lines = cartLines();
  if (lines.length === 0) return `<div class="empty">${t('emptyCart')}</div>`;
  return lines.map(l => `
      <div class="list-item glass" style="cursor:default">
        <div class="grow"><div class="t">${esc(l.name)}</div><div class="s">${fmt(l.sellPrice)} × ${l.qty} = ${fmt(l.qty * l.sellPrice)}</div></div>
        <button class="qty-btn" data-dec="${l.id}">−</button>
        <input class="qty-input" type="number" min="1" max="${l.stock}" value="${l.qty}" data-qty="${l.id}" inputmode="numeric">
        <button class="qty-btn" data-inc="${l.id}">+</button>
        <button class="btn sm ghost" data-rm="${l.id}">✕</button>
      </div>`).join('');
}
function bindCartLines() {
  $$('#cartLines [data-inc]').forEach(b => b.onclick = () => setQty(b.dataset.inc, (ui.saleCart[b.dataset.inc] || 0) + 1));
  $$('#cartLines [data-dec]').forEach(b => b.onclick = () => setQty(b.dataset.dec, (ui.saleCart[b.dataset.dec] || 0) - 1));
  $$('#cartLines [data-rm]').forEach(b => b.onclick = () => { delete ui.saleCart[b.dataset.rm]; refreshCart(); refreshSaleResults(); });
  $$('#cartLines [data-qty]').forEach(inp => inp.addEventListener('change', () => setQty(inp.dataset.qty, inp.value)));
}
function refreshCart() {
  const box = $('#cartLines'); if (!box) return;
  box.innerHTML = cartLinesHTML(); bindCartLines();
  const cc = $('#cartCount'); if (cc) cc.textContent = cartLines().length;
  refreshSaleTotals();
}
function refreshSaleTotals() {
  const sub = cartSubtotal(), fee = saleFee(), total = saleTotal();
  const received = ui.saleCash === '' ? total : num(ui.saleCash);
  const diff = received - total;
  const set = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  set('#totSub', fmt(sub)); set('#totFee', fmt(fee));
  set('#totDisc', '− ' + fmt(num(ui.saleDiscount))); set('#totGrand', fmt(total));
  set('#totDiffLabel', diff >= 0 ? t('changeDue') : t('remainingDebt'));
  const dv = $('#totDiff');
  if (dv) { dv.textContent = fmt(Math.abs(diff)); dv.classList.toggle('money', diff < 0); dv.classList.toggle('debt', diff < 0); }
  const w = $('#debtWarn'); if (w) w.style.display = (diff < 0 && !ui.saleCustomer) ? '' : 'none';
  const cash = $('#saleCash'); if (cash) cash.placeholder = fmt(total);
}
function todaySalesList() {
  const list = DB.sales.filter(s => s.date === todayStr()).slice().reverse();
  if (!list.length) return `<div class="empty">${t('noSales')}</div>`;
  return list.map(s => {
    const c = s.customerId ? DB.customers.find(x => x.id === s.customerId) : null;
    return `<div class="list-item glass" style="cursor:default">
      <div class="grow"><div class="t">#${s.id.slice(-6)} · ${fmt(s.total)} ${s.voided ? `<span class="pill red">${t('voided')}</span>` : ''}</div>
      <div class="s">${s.lines.map(l => `${esc(l.name)}×${l.qty}`).join(', ')}${c ? ' · ' + esc(c.name) : ''} · ${t(s.payment)} · ${t('serviceFee')} ${fmt(s.serviceFee || 0)}</div></div>
      ${!s.voided ? `<button class="btn sm ghost" data-void="${s.id}">${t('void')}</button>` : ''}
    </div>`;
  }).join('');
}
function addToCart(id) {
  const it = DB.items.find(x => x.id === id); if (!it) return;
  const cur = ui.saleCart[id] || 0;
  if (cur + 1 > it.stock) { toast(t('overStock') + ` (${it.stock})`, 'err'); return; }
  ui.saleCart[id] = cur + 1; refreshSaleResults(); refreshCart();
}
function setQty(id, qty) {
  const it = DB.items.find(x => x.id === id); if (!it) return;
  qty = Math.floor(num(qty));
  if (qty <= 0) { delete ui.saleCart[id]; refreshCart(); refreshSaleResults(); return; }
  if (qty > it.stock) { toast(t('overStock') + ` (${it.stock})`, 'err'); ui.saleCart[id] = it.stock; refreshCart(); refreshSaleResults(); return; }
  ui.saleCart[id] = qty; refreshCart(); refreshSaleResults();
}
function completeSale() {
  const lines = cartLines();
  if (!lines.length) { toast(t('needItems'), 'err'); return; }
  const total = saleTotal();
  // Simple checkout: cashier types what the customer gives.
  // Empty field = customer paid in full. Shortfall -> credit for the selected customer.
  const received = ui.saleCash === '' ? total : num(ui.saleCash);
  if (received < 0) { toast(t('invalidAmt'), 'err'); return; }
  let paid, payment;
  if (received >= total) { paid = total; payment = 'cash'; }
  else {
    if (!ui.saleCustomer) { toast(t('needCustomerDebt'), 'err'); return; }
    paid = received; payment = paid === 0 ? 'credit' : 'partial';
  }
  const change = Math.max(0, received - total);
  const sale = {
    id: uid(), date: todayStr(), createdAt: new Date().toISOString(),
    customerId: ui.saleCustomer || null,
    lines: lines.map(l => ({ itemId: l.id, name: l.name, unit: l.unit, qty: l.qty, price: l.sellPrice, cost: l.buyPrice })),
    subtotal: cartSubtotal(), serviceFee: saleFee(), discount: num(ui.saleDiscount),
    total, paid, payment, voided: false
  };
  for (const l of lines) { const it = DB.items.find(x => x.id === l.id); if (it) it.stock -= l.qty; }
  for (const l of lines) syncEnqueueStockOp(l.id, -l.qty);
  DB.sales.push(sale); save();
  ui.saleCart = {}; ui.saleFee = null; ui.saleDiscount = ''; ui.saleCash = ''; ui.saleCustomer = '';
  renderApp();
  toast(t('saleDone') + ' · ' + fmt(total) + (change > 0 ? ' · ' + t('changeDue') + ' ' + fmt(change) : ''), 'ok');
}

/* ---------------- PURCHASE ---------------- */
/* Nearest expiry for an item, from its purchase lots. */
function itemExpiry(id) {
  const exps = DB.purchases.filter(p => p.itemId === id && p.expiry).map(p => p.expiry).sort();
  if (!exps.length) return null;
  const today = todayStr();
  const upcoming = exps.find(e => e >= today);
  return { date: upcoming || exps[exps.length - 1], expired: !upcoming };
}
function expiryBadge(id) {
  const e = itemExpiry(id); if (!e) return '';
  const today = todayStr();
  if (e.expired) return ` <span class="pill red">${t('expired')}</span>`;
  const days = Math.round((new Date(e.date + 'T00:00:00') - new Date(today + 'T00:00:00')) / 86400000);
  if (days <= 90) return ` <span class="pill amber">${t('expSoon')}</span>`;
  return '';
}
function expiryText(id) {
  const e = itemExpiry(id); if (!e) return '';
  return ` · ${t('expiryDate')}: ${dmy(e.date)}`;
}
function purchaseHTML() {
  const selItem = !ui.purNew ? DB.items.find(x => x.id === ui.purItem) : null;
  const d = ui.purDraft;
  // Sell price: a typed draft wins; otherwise prefill from the selected item.
  const sellVal = d.sell !== '' ? d.sell : (selItem ? selItem.sellPrice : '');
  return `
  <div class="card glass">
    <h3>📦 ${t('purchase')}</h3>
    <div class="field"><label>${t('date')}</label><input id="purDate" type="date" value="${esc(d.date || todayStr())}"></div>
    <div class="seg">
      <button id="purModeExist" class="${!ui.purNew ? 'active' : ''}">${t('existingItem')}</button>
      <button id="purModeNew" class="${ui.purNew ? 'active' : ''}">${t('addItem')}</button>
    </div>
    ${ui.purNew ? `
      <div class="field"><label>${t('itemName')} *</label><input id="purName" value="${esc(d.name)}" autocomplete="off"></div>
      <div class="row">
        <div class="field"><label>${t('unit')}</label><input id="purUnit" value="${esc(d.unit || 'ပြား')}" autocomplete="off"></div>
        <div class="field"><label>${t('minStock')}</label><input id="purMin" type="number" min="0" value="${esc(d.min || DB.settings.defaultMin)}" inputmode="numeric"></div>
      </div>` : `
      <div class="field"><label>${t('existingItem')}</label>
        <select id="purItem"><option value="">—</option>
        ${DB.items.map(i => `<option value="${i.id}" ${ui.purItem === i.id ? 'selected' : ''}>${esc(i.name)} (${t('stock')}: ${i.stock})</option>`).join('')}
        </select></div>`}
    <div class="row">
      <div class="field"><label>${t('qty')} *</label><input id="purQty" type="number" min="1" value="${esc(d.qty || '1')}" inputmode="numeric"></div>
      <div class="field"><label>${t('buyPrice')} *</label><input id="purBuy" type="number" min="0" value="${esc(d.buy)}" inputmode="numeric"></div>
    </div>
    <div class="field"><label>${t('sellPrice')}${ui.purNew ? ' *' : ''}</label><input id="purSell" type="number" min="0" inputmode="numeric" value="${esc(sellVal)}"></div>
    <div class="field"><label>${t('supplier')}</label><input id="purSupp" value="${esc(d.supp)}" autocomplete="off"></div>
    <div class="field"><label>${t('expiryDate')}</label><input id="purExp" type="date" value="${esc(d.exp)}"></div>
    <button class="btn primary block" id="purSave">${t('save')}</button>
  </div>

  <div class="card glass">
    <h3>${t('stockList')} (${DB.items.length})</h3>
    <div class="searchbar"><input id="purSearch" placeholder="${t('searchItem')}" value="${esc(ui.purSearch)}" autocomplete="off"></div>
    <div id="purResults">${purStockHTML()}</div>
  </div>

  <div class="card glass">
    <h3>${t('purchaseHistory')}</h3>
    ${DB.purchases.length === 0 ? `<div class="empty">${t('noData')}</div>` : DB.purchases.slice().reverse().slice(0, 30).map(p => `
      <div class="kv"><span>${dmy(p.date)} · ${esc(p.itemName)} × ${p.qty}${p.supplier ? ' · ' + esc(p.supplier) : ''}${p.expiry ? ' · ' + t('expiryDate') + ': ' + dmy(p.expiry) : ''}</span><b>${fmt(p.total)}</b></div>`).join('')}
  </div>`;
}
function purStockHTML() {
  const q = ui.purSearch.trim().toLowerCase();
  const items = q ? DB.items.filter(i => i.name.toLowerCase().includes(q)) : DB.items;
  if (items.length === 0) return `<div class="empty">${t('noItems')}</div>`;
  return items.map(i => `
      <div class="list-item glass" style="cursor:default">
        <div class="grow"><div class="t">${esc(i.name)}${expiryBadge(i.id)}</div>
          <div class="s">${esc(i.unit)} · ${t('buyPrice')} ${fmt(i.buyPrice)} · ${t('sellPrice')} ${fmt(i.sellPrice)} · ${t('minStock')}: ${i.minStock}${i.lastSupplier ? ' · ' + esc(i.lastSupplier) : ''}${expiryText(i.id)}</div></div>
        <span class="pill ${i.stock <= i.minStock ? 'red' : 'green'}">${t('stock')}: ${i.stock}</span>
        <button class="btn sm ghost" data-edit-item="${i.id}">${t('edit')}</button>
        <button class="btn sm danger" data-del-item="${i.id}">${t('del')}</button>
      </div>`).join('');
}
function bindPurResults() {
  $$('#purResults [data-edit-item]').forEach(b => b.onclick = () => editItemDlg(b.dataset.editItem));
  $$('#purResults [data-del-item]').forEach(b => b.onclick = () => deleteItem(b.dataset.delItem));
}
function refreshPurResults() {
  const c = $('#purResults'); if (!c) return;
  const sy = window.scrollY;
  c.innerHTML = purStockHTML(); bindPurResults();
  window.scrollTo(0, sy);
  keepInputVisible('purSearch');
}
function savePurchase() {
  const date = $('#purDate').value || todayStr();
  const qty = Math.floor(num($('#purQty').value));
  const buy = num($('#purBuy').value);
  const supp = ($('#purSupp').value || '').trim();
  if (qty <= 0 || buy < 0) { toast(t('invalidQty'), 'err'); return; }
  let item;
  if (ui.purNew) {
    const name = ($('#purName').value || '').trim();
    const sell = num($('#purSell').value);
    if (!name || sell < 0) { toast(t('required'), 'err'); return; }
    item = { id: uid(), name, unit: ($('#purUnit').value || 'ပြား').trim(), buyPrice: buy, sellPrice: sell,
      stock: 0, minStock: Math.floor(num($('#purMin').value)) || DB.settings.defaultMin, lastSupplier: supp, createdAt: todayStr() };
    DB.items.push(item);
  } else {
    item = DB.items.find(x => x.id === ui.purItem);
    if (!item) { toast(t('required'), 'err'); return; }
    item.buyPrice = buy;
    const sellRaw = ($('#purSell').value || '').trim();
    if (sellRaw !== '') {
      const s = parseFloat(sellRaw.replace(/,/g, ''));
      if (isNaN(s) || s < 0) { toast(t('invalidQty'), 'err'); return; }
      item.sellPrice = s;
    }
    if (supp) item.lastSupplier = supp;
  }
  item.stock += qty;
  syncEnqueueStockOp(item.id, qty);
  DB.purchases.push({ id: uid(), date, itemId: item.id, itemName: item.name, qty, buyPrice: buy, supplier: supp, expiry: ($('#purExp').value || ''), total: qty * buy });
  save(); ui.purItem = item.id; ui.purDraft = freshPurDraft(); renderApp(); toast(t('purchased') + ' · ' + fmt(qty * buy), 'ok');
}
/* Delete an item straight from the Purchase stock list (v1.6).
   Purchase-history records keep their (denormalized) names — only the
   item itself is removed. Same sync-op cleanup as the Edit dialog. */
function deleteItem(id) {
  const it = DB.items.find(x => x.id === id); if (!it) return;
  confirmDlg(t('del'), `${it.name} — ${t('confirmDel')}`, t('del'), () => {
    Sync.ops = Sync.ops.filter(o => o.itemId !== id); syncSaveOps();
    DB.items = DB.items.filter(x => x.id !== id);
    delete ui.saleCart[id];
    if (ui.purItem === id) ui.purItem = '';
    save(); renderApp(); toast(t('deleted'), 'ok');
  });
}
function editItemDlg(id) {
  const it = DB.items.find(x => x.id === id); if (!it) return;
  openModal(`<h2>${esc(it.name)}</h2><p class="sub">${t('edit')}</p>
    <div class="field"><label>${t('itemName')}</label><input id="eiName" value="${esc(it.name)}"></div>
    <div class="row">
      <div class="field"><label>${t('unit')}</label><input id="eiUnit" value="${esc(it.unit)}"></div>
      <div class="field"><label>${t('stock')}</label><input id="eiStock" type="number" value="${it.stock}"></div>
    </div>
    <div class="row">
      <div class="field"><label>${t('buyPrice')}</label><input id="eiBuy" type="number" value="${it.buyPrice}"></div>
      <div class="field"><label>${t('sellPrice')}</label><input id="eiSell" type="number" value="${it.sellPrice}"></div>
    </div>
    <div class="field"><label>${t('minStock')}</label><input id="eiMin" type="number" value="${it.minStock}"></div>
    <div class="actions">
      <button class="btn danger" id="eiDel">${t('del')}</button>
      <button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn primary" id="eiSave">${t('save')}</button>
    </div>`);
  $('#eiSave').onclick = () => {
    const oldStock = it.stock;
    it.name = $('#eiName').value.trim() || it.name;
    it.unit = $('#eiUnit').value.trim() || it.unit;
    it.stock = Math.max(0, Math.floor(num($('#eiStock').value)));
    const dStock = it.stock - oldStock; if (dStock) syncEnqueueStockOp(id, dStock);
    it.buyPrice = num($('#eiBuy').value); it.sellPrice = num($('#eiSell').value);
    it.minStock = Math.max(0, Math.floor(num($('#eiMin').value)));
    save(); closeModal(); renderApp(); toast(t('saved'), 'ok');
  };
  $('#eiDel').onclick = () => confirmDlg(t('del'), t('confirmDel'), t('del'), () => {
    Sync.ops = Sync.ops.filter(o => o.itemId !== id); syncSaveOps();
    DB.items = DB.items.filter(x => x.id !== id); save(); closeModal(); renderApp(); toast(t('deleted'), 'ok');
  });
}

/* ---------------- CUSTOMER ---------------- */
function sortedCustomers() {
  const q = ui.custSearch.trim().toLowerCase();
  let list = DB.customers.filter(c => !q || c.name.toLowerCase().includes(q) || (c.phone || '').includes(q));
  if (ui.custSort === 'debt') list.sort((a, b) => customerDebt(b.id) - customerDebt(a.id) || a.name.localeCompare(b.name, 'my'));
  else list.sort((a, b) => a.name.localeCompare(b.name, 'my'));
  return list;
}
function customerHTML() {
  if (ui.custDetail) return customerDetailHTML(ui.custDetail);
  return `
  <div class="card glass">
    <h3>👥 ${t('customer')} (${DB.customers.length}) · ${t('outstanding')}: <span class="money debt">${fmt(totalCustomerDebt())}</span></h3>
    <div class="searchbar"><input id="custSearch" placeholder="${t('searchCust')}" value="${esc(ui.custSearch)}" autocomplete="off"></div>
    <div class="seg">
      <button id="sortAlpha" class="${ui.custSort === 'alpha' ? 'active' : ''}">${t('sortAlpha')}</button>
      <button id="sortDebt" class="${ui.custSort === 'debt' ? 'active' : ''}">${t('sortDebt')}</button>
    </div>
    <button class="btn violet block" id="addCustBtn" style="margin-bottom:12px">+ ${t('addCustomer')}</button>
    <div id="custResults">${custListHTML()}</div>
  </div>`;
}
function custListHTML() {
  const list = sortedCustomers();
  if (list.length === 0) return `<div class="empty">${t('noCustomers')}</div>`;
  return list.map(c => {
    const d = customerDebt(c.id);
    return `<div class="list-item glass" data-cust="${c.id}">
      <div class="grow"><div class="t">${esc(c.name)}</div>
        <div class="s">${c.age ? c.age + ' · ' : ''}${c.sex === 'male' ? t('male') : c.sex === 'female' ? t('female') : ''}${c.address ? ' · ' + esc(c.address) : ''}${c.phone ? ' · ' + esc(c.phone) : ''}</div></div>
      <div style="text-align:right"><div class="money ${d > 0 ? 'debt' : ''}">${fmt(d)}</div><div class="small">${t('debt')}</div></div>
    </div>`;
  }).join('');
}
function bindCustResults() {
  $$('#custResults [data-cust]').forEach(b => b.onclick = () => { ui.custDetail = b.dataset.cust; renderApp(); });
}
function refreshCustResults() {
  const c = $('#custResults'); if (!c) return;
  const sy = window.scrollY;
  c.innerHTML = custListHTML(); bindCustResults();
  window.scrollTo(0, sy);
  keepInputVisible('custSearch');
}
function customerDetailHTML(id) {
  const c = DB.customers.find(x => x.id === id);
  if (!c) { ui.custDetail = null; return customerHTML(); }
  const debt = customerDebt(id);
  const events = [];
  for (const s of DB.sales) if (!s.voided && s.customerId === id)
    events.push({ date: s.date, ts: s.createdAt, kind: 'sale', label: `#${s.id.slice(-6)} · ${s.lines.map(l => `${l.name}×${l.qty}`).join(', ')}`, total: s.total, paid: s.paid });
  for (const p of DB.payments) if (p.customerId === id)
    events.push({ date: p.date, ts: p.date, kind: 'pay', label: t('payDebt'), total: 0, paid: p.amount });
  events.sort((a, b) => (a.date + (a.ts || '')).localeCompare(b.date + (b.ts || '')));
  return `
  <div class="card glass">
    <button class="btn sm ghost" id="backCust">‹ ${t('customer')}</button>
    <h3 style="margin-top:12px">${esc(c.name)}</h3>
    <div class="kv"><span>${t('age')}</span><b>${c.age || '—'}</b></div>
    <div class="kv"><span>${t('sex')}</span><b>${c.sex === 'male' ? t('male') : c.sex === 'female' ? t('female') : '—'}</b></div>
    <div class="kv"><span>${t('address')}</span><b>${esc(c.address || '—')}</b></div>
    <div class="kv"><span>${t('phone')}</span><b>${esc(c.phone || '—')}</b></div>
    <div class="kv"><span>${t('totalBought')}</span><b>${fmt(customerTotalBought(id))}</b></div>
    <div class="total-line grand"><span>${t('debt')}</span><b class="money ${debt > 0 ? 'debt' : ''}">${fmt(debt)}</b></div>
    <div class="actions" style="display:flex;gap:10px;margin-top:12px">
      <button class="btn teal" id="payDebtBtn" style="flex:1" ${debt <= 0 ? 'disabled' : ''}>💰 ${t('payDebt')}</button>
      <button class="btn ghost" id="editCustBtn" style="flex:1">${t('edit')}</button>
    </div>
  </div>
  <div class="card glass">
    <h3>${t('fullHistory')} (${events.length})</h3>
    ${events.length === 0 ? `<div class="empty">${t('noData')}</div>` : events.slice().reverse().map(e => `
      <div class="kv"><span>${dmy(e.date)} · ${e.kind === 'sale' ? t('saleRecord') : t('paymentRecord')} — ${esc(e.label)}</span>
      <b>${e.kind === 'sale' ? `${fmt(e.total)} (${t('paid')} ${fmt(e.paid)})` : `− ${fmt(e.paid)}`}</b></div>`).join('')}
  </div>`;
}
function customerFormDlg(existing) {
  const c = existing || { name: '', age: '', sex: '', address: '', phone: '' };
  openModal(`<h2>${existing ? t('edit') : t('addCustomer')}</h2><p class="sub">${t('customer')}</p>
    <div class="field"><label>${t('custName')} *</label><input id="cfName" value="${esc(c.name)}" autocomplete="off"></div>
    <div class="row">
      <div class="field"><label>${t('age')}</label><input id="cfAge" type="number" min="0" value="${esc(c.age)}" inputmode="numeric"></div>
      <div class="field"><label>${t('sex')}</label><select id="cfSex">
        <option value="">—</option><option value="male" ${c.sex === 'male' ? 'selected' : ''}>${t('male')}</option>
        <option value="female" ${c.sex === 'female' ? 'selected' : ''}>${t('female')}</option></select></div>
    </div>
    <div class="field"><label>${t('address')}</label><input id="cfAddr" value="${esc(c.address)}" autocomplete="off"></div>
    <div class="field"><label>${t('phone')}</label><input id="cfPhone" value="${esc(c.phone)}" autocomplete="off"></div>
    <div class="actions">
      <button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn primary" id="cfSave">${t('save')}</button>
    </div>`);
  $('#cfSave').onclick = () => {
    const name = $('#cfName').value.trim();
    if (!name) { toast(t('required'), 'err'); return; }
    const data = { name, age: $('#cfAge').value.trim(), sex: $('#cfSex').value, address: $('#cfAddr').value.trim(), phone: $('#cfPhone').value.trim() };
    if (existing) Object.assign(existing, data);
    else DB.customers.push({ id: uid(), ...data, createdAt: todayStr() });
    save(); closeModal(); renderApp(); toast(t('saved'), 'ok');
  };
}
function payDebtDlg(cid) {
  const c = DB.customers.find(x => x.id === cid); if (!c) return;
  const debt = customerDebt(cid);
  openModal(`<h2>💰 ${t('payDebt')} — ${esc(c.name)}</h2><p class="sub">${t('debt')}: <b>${fmt(debt)}</b></p>
    <div class="field"><label>${t('date')}</label><input id="pdDate" type="date" value="${todayStr()}"></div>
    <div class="field"><label>${t('payAmount')} *</label><input id="pdAmt" type="number" min="1" max="${debt}" value="${debt}" inputmode="numeric"></div>
    <div class="field"><label>${t('note')}</label><input id="pdNote" autocomplete="off"></div>
    <div class="actions">
      <button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn teal" id="pdSave">${t('save')}</button>
    </div>`);
  $('#pdSave').onclick = () => {
    const amt = Math.floor(num($('#pdAmt').value));
    if (amt <= 0 || amt > debt) { toast(t('invalidAmt'), 'err'); return; }
    DB.payments.push({ id: uid(), customerId: cid, amount: amt, date: $('#pdDate').value || todayStr(), note: ($('#pdNote').value || '').trim() });
    save(); closeModal(); renderApp(); toast(t('payDone') + ' · ' + fmt(amt), 'ok');
  };
}

/* ---------------- EXPENSE ---------------- */
const EXP_CATS = ['catSalary', 'catRent', 'catUtility', 'catTransport', 'catOther'];
function expenseHTML() {
  const m = ui.repDate.slice(0, 7);
  const monthTotal = DB.expenses.filter(e => e.date.startsWith(m)).reduce((a, e) => a + e.amount, 0);
  return `
  <div class="card glass">
    <h3>💸 ${t('expense')}</h3>
    <div class="stat"><div class="lb">${t('monthTotal')} (${m})</div><div class="vl">${fmt(monthTotal)}</div></div>
    <div class="field"><label>${t('date')}</label><input id="exDate" type="date" value="${todayStr()}"></div>
    <div class="field"><label>${t('category')}</label><select id="exCat">
      ${EXP_CATS.map(c => `<option value="${c}">${t(c)}</option>`).join('')}</select></div>
    <div class="field"><label>${t('amount')} *</label><input id="exAmt" type="number" min="1" inputmode="numeric"></div>
    <div class="field"><label>${t('note')}</label><input id="exNote" autocomplete="off"></div>
    <button class="btn primary block" id="exSave">${t('addExpense')}</button>
  </div>
  <div class="card glass">
    <h3>${t('expense')} — ${t('fullHistory')}</h3>
    ${DB.expenses.length === 0 ? `<div class="empty">${t('noData')}</div>` : DB.expenses.slice().reverse().slice(0, 50).map(e => `
      <div class="list-item glass" style="cursor:default">
        <div class="grow"><div class="t">${t(e.category)}</div><div class="s">${dmy(e.date)}${e.note ? ' · ' + esc(e.note) : ''}</div></div>
        <b class="money">${fmt(e.amount)}</b>
        <button class="btn sm ghost" data-del-exp="${e.id}">✕</button>
      </div>`).join('')}
  </div>`;
}

/* ---------------- REPORT ---------------- */
function periodRange() {
  const d = ui.repDate;
  if (ui.repPeriod === 'daily') return [d, d];
  if (ui.repPeriod === 'weekly') return [mondayOf(d), addDays(mondayOf(d), 6)];
  if (ui.repPeriod === 'monthly') {
    const y = +d.slice(0, 4), m = +d.slice(5, 7);
    const first = `${d.slice(0, 7)}-01`;
    const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`;
    return [first, addDays(next, -1)];
  }
  if (ui.repPeriod === 'yearly') return [`${d.slice(0, 4)}-01-01`, `${d.slice(0, 4)}-12-31`];
  return ['0000-01-01', '9999-12-31'];
}
function periodLabel() {
  const [a, b] = periodRange();
  if (ui.repPeriod === 'daily') return dmy(a);
  if (ui.repPeriod === 'weekly') return `${dmy(a)} – ${dmy(b)}`;
  if (ui.repPeriod === 'monthly') return a.slice(0, 7);
  if (ui.repPeriod === 'yearly') return a.slice(0, 4);
  return t('grand');
}
function reportData() {
  const [a, b] = periodRange();
  const sales = DB.sales.filter(s => !s.voided && s.date >= a && s.date <= b);
  const expenses = DB.expenses.filter(e => e.date >= a && e.date <= b);
  let rev = 0, itemRev = 0, feeTot = 0, cogs = 0; const top = {};
  for (const s of sales) {
    rev += s.total;
    itemRev += (s.subtotal - (s.discount || 0));
    feeTot += (s.serviceFee || 0);
    for (const l of s.lines) { cogs += l.qty * (l.cost || 0); top[l.name] = (top[l.name] || 0) + l.qty; }
  }
  const gross = itemRev - cogs;
  const exp = expenses.reduce((x, e) => x + e.amount, 0);
  const cash = sales.filter(s => s.payment === 'cash').reduce((x, s) => x + s.total, 0);
  const credit = sales.filter(s => s.payment !== 'cash').reduce((x, s) => x + (s.total - s.paid), 0);
  return { sales, rev, itemRev, feeTot, cogs, gross, exp, net: gross + feeTot - exp, cash, credit,
    topList: Object.entries(top).sort((x, y) => y[1] - x[1]).slice(0, 5) };
}
function storeValue() {
  let cost = 0, retail = 0, units = 0;
  for (const i of DB.items) { cost += i.stock * i.buyPrice; retail += i.stock * i.sellPrice; units += i.stock; }
  return { cost, retail, units, types: DB.items.length };
}
function reorderList() {
  const since = addDays(todayStr(), -30);
  const sold = {};
  for (const s of DB.sales) if (!s.voided && s.date >= since)
    for (const l of s.lines) sold[l.itemId] = (sold[l.itemId] || 0) + l.qty;
  const out = [];
  for (const i of DB.items) {
    const vel = (sold[i.id] || 0) / 30;
    const cover = vel > 0 ? i.stock / vel : Infinity;
    if (i.stock <= i.minStock || cover <= 7) {
      out.push({ ...i, vel, cover, suggest: Math.max(0, Math.ceil(30 * vel - i.stock)) });
    }
  }
  out.sort((a, b) => a.cover - b.cover);
  return out;
}
function reportHTML() {
  const r = reportData(), sv = storeValue(), re = reorderList();
  const isGrand = ui.repPeriod === 'grand';
  return `
  <div class="card glass hero-value">
    <div class="lb" style="font-size:13px;color:var(--muted)">💰 ${t('storeValue')}</div>
    <div class="vl">${fmt(sv.retail)}</div>
    <div class="muted">${t('atCost')}: ${fmt(sv.cost)} · ${t('itemCount')}: ${sv.types} · ${t('totalUnits')}: ${sv.units}</div>
  </div>

  <div class="card glass">
    <h3>📊 ${t('report')}</h3>
    <div class="seg">
      ${['daily', 'weekly', 'monthly', 'yearly', 'grand'].map(p => `<button data-rep="${p}" class="${ui.repPeriod === p ? 'active' : ''}">${t(p)}</button>`).join('')}
    </div>
    ${!isGrand ? `<div class="row" style="align-items:center">
      <button class="btn ghost sm" id="repPrev" style="flex:0 0 auto">${t('prev')}</button>
      <input type="date" id="repDate" value="${ui.repDate}" style="text-align:center;flex:2;min-width:0">
      <button class="btn ghost sm" id="repNext" style="flex:0 0 auto">${t('next')}</button>
    </div>
    <p class="muted" style="text-align:center;margin-top:8px">${periodLabel()}</p>` : `<p class="muted" style="text-align:center">${t('grand')}</p>`}
    <div class="stat-grid" style="margin-top:12px">
      <div class="stat glass"><div class="lb">${t('salesTotal')}</div><div class="vl">${fmt(r.itemRev)}</div></div>
      <div class="stat glass"><div class="lb">${t('serviceFeeTotal')}</div><div class="vl">${fmt(r.feeTot)}</div></div>
      <div class="stat glass"><div class="lb">${t('cogs')}</div><div class="vl">${fmt(r.cogs)}</div></div>
      <div class="stat glass"><div class="lb">${t('grossProfit')}</div><div class="vl">${fmt(r.gross)}</div></div>
      <div class="stat glass"><div class="lb">${t('expenses')}</div><div class="vl">${fmt(r.exp)}</div></div>
      <div class="stat glass"><div class="lb">${t('netProfit')}</div><div class="vl" style="color:var(--green)">${fmt(r.net)}</div></div>
      <div class="stat glass"><div class="lb">${t('numSales')}</div><div class="vl">${r.sales.length}</div></div>
      <div class="stat glass"><div class="lb">${t('cashSales')}</div><div class="vl">${fmt(r.cash)}</div></div>
      <div class="stat glass"><div class="lb">${t('creditSales')}</div><div class="vl">${fmt(r.credit)}</div></div>
    </div>
    <h3 style="margin-top:14px">${t('topItems')}</h3>
    ${r.topList.length === 0 ? `<div class="empty">${t('noData')}</div>` :
      r.topList.map(([n, q]) => `<div class="kv"><span>${esc(n)}</span><b>× ${q}</b></div>`).join('')}
  </div>

  <div class="card glass">
    <h3>🔁 ${t('reorder')} (${re.length})</h3>
    ${re.length === 0 ? `<div class="empty">${t('noReorder')}</div>` : re.map(i => `
      <div class="list-item glass" style="cursor:default">
        <div class="grow"><div class="t">${esc(i.name)}</div>
          <div class="s">${t('stock')}: ${i.stock} · ${t('daysCover')}: ${isFinite(i.cover) ? i.cover.toFixed(1) : '∞'} ${LANG === 'my' ? 'ရက်' : 'days'}${i.lastSupplier ? ' · ' + t('lastSupplier') + ': ' + esc(i.lastSupplier) : ''}</div></div>
        <span class="pill amber">${t('suggestQty')}: ${i.suggest}</span>
      </div>`).join('')}
  </div>`;
}
function shiftReport(dir) {
  const d = ui.repDate;
  if (ui.repPeriod === 'daily') ui.repDate = addDays(d, dir);
  else if (ui.repPeriod === 'weekly') ui.repDate = addDays(d, 7 * dir);
  else if (ui.repPeriod === 'monthly') { const x = new Date(d + 'T00:00:00'); x.setMonth(x.getMonth() + dir); ui.repDate = todayStr(x); }
  else if (ui.repPeriod === 'yearly') { const x = new Date(d + 'T00:00:00'); x.setFullYear(x.getFullYear() + dir); ui.repDate = todayStr(x); }
  renderApp();
}

/* ---------------- SETTINGS ---------------- */
function settingsHTML() {
  const u = currentUser();
  const isOwner = u && u.role === 'owner';
  return `
  <div class="card glass">
    <h3>⚙️ ${t('setting')}</h3>
    <div class="field"><label>${t('shopName')}</label><input id="stName" value="${esc(DB.settings.shopName)}"></div>
    <div class="row">
      <div class="field"><label>${t('shopPhone')}</label><input id="stPhone" value="${esc(DB.settings.phone)}"></div>
      <div class="field"><label>${t('shopAddr')}</label><input id="stAddr" value="${esc(DB.settings.address)}"></div>
    </div>
    <div class="row">
      <div class="field"><label>${t('defaultFee')}</label><input id="stFee" type="number" min="0" value="${DB.settings.serviceFee}"></div>
      <div class="field"><label>${t('defaultMin')}</label><input id="stMin" type="number" min="0" value="${DB.settings.defaultMin}"></div>
    </div>
    <div class="field"><label>${t('language')}</label>
      <div class="seg">
        <button id="langMy" class="${LANG === 'my' ? 'active' : ''}">မြန်မာ</button>
        <button id="langEn" class="${LANG === 'en' ? 'active' : ''}">English</button>
      </div></div>
    <div class="field"><label>${t('theme')}</label>
      <div class="seg">
        <button id="themeLight" class="${(DB.settings.theme || 'light') === 'light' ? 'active' : ''}">☀️ ${t('themeLight')}</button>
        <button id="themeDark" class="${(DB.settings.theme || 'light') === 'dark' ? 'active' : ''}">🌙 ${t('themeDark')}</button>
      </div></div>
    <button class="btn primary block" id="stSave">${t('save')}</button>
  </div>

  <div class="card glass">
    <h3>☁️ ${t('syncTitle')}</h3>
    <p class="small" style="margin-bottom:10px">${t('syncDesc')}</p>
    <div class="kv"><span>${t('syncStatus')}</span><b id="syncStatusLine">—</b></div>
    ${Sync.cfg ? `
    <div class="kv"><span>${t('syncCodeLabel')}</span><b id="syncCodeVal">${esc(Sync.code)}</b></div>
    <div class="row">
      <button class="btn ghost" id="syncCopyCode" style="flex:1">📋 ${t('syncCopyCode')}</button>
      <button class="btn danger" id="syncDisconnect" style="flex:1">${t('syncDisconnect')}</button>
    </div>
    <p class="small" style="margin-top:8px">${t('syncCopyHint')}</p>` : `
    <div class="field"><label>${t('syncCfgLabel')}</label>
      <textarea id="syncCfg" rows="4" placeholder='{"apiKey":"…","projectId":"…","appId":"…"}'></textarea>
      <p class="small" style="margin-top:4px">${t('syncCfgHint')}</p></div>
    <div class="field"><label>${t('syncCodeLabel')}</label>
      <input id="syncCode" autocomplete="off" placeholder="POS-________">
      <p class="small" style="margin-top:4px">${t('syncCodeHint')}</p></div>
    <button class="btn primary block" id="syncEnable">${t('syncEnable')}</button>`}
    <button class="btn ghost block" id="syncDiagBtn" style="margin-top:12px">🔍 ${t('syncDiagBtn')}</button>
    <div id="syncDiagResults" class="diag-list"></div>
    <div class="field" style="margin-top:12px"><label>${t('syncRules')}</label>
      <textarea id="syncRules" rows="7" readonly>${esc(FIRESTORE_RULES)}</textarea></div>
    <button class="btn ghost block" id="syncCopyRules">📋 ${t('syncCopyRules')}</button>
  </div>

  <div class="card glass">
    <h3>👤 ${t('users')}</h3>
    ${DB.users.map(x => `<div class="kv"><span>${esc(x.name)} (@${esc(x.username)}) · ${x.role === 'owner' ? t('owner') : t('staff')}</span>
      <span>${isOwner && x.id !== u.id ? `<button class="btn sm ghost" data-del-user="${x.id}">✕</button>` : ''}</span></div>`).join('')}
    <div class="row" style="margin-top:10px">
      <button class="btn ghost" id="addUserBtn" style="flex:1" ${isOwner ? '' : 'disabled'}>+ ${t('addUser')}</button>
      <button class="btn ghost" id="chgPassBtn" style="flex:1">${t('changePass')}</button>
    </div>
    <button class="btn ghost block" id="logoutBtn2" style="margin-top:10px">${t('logout')}</button>
  </div>

  <div class="card glass">
    <h3>💾 ${t('backup')}</h3>
    <div class="row">
      <button class="btn teal" id="expBtn" style="flex:1">⬇ ${t('exportBackup')}</button>
      <button class="btn violet" id="impBtn" style="flex:1">⬆ ${t('importBackup')}</button>
    </div>
    <p class="small" style="margin-top:8px">${t('exportHint')}</p>
  </div>

  <div class="card glass">
    <h3>🧪 ${t('demoData')}</h3>
    <div class="row">
      <button class="btn ghost" id="demoBtn" style="flex:1" ${Sync.cfg ? 'disabled' : ''}>${DB.demo ? t('clearDemo') : t('loadDemo')}</button>
    </div>
    ${Sync.cfg ? `<p class="small" style="margin-top:8px">${t('syncDemoWarn')}</p>` : ''}
    ${DB.demo ? `<p class="small" style="margin-top:8px">${t('demoLoaded')}</p>` : ''}
  </div>

  ${isOwner ? `<div class="card glass" style="border-color:rgba(248,113,113,.4)">
    <h3 style="color:var(--red)">⚠ ${t('danger')}</h3>
    <button class="btn danger block" id="clearAllBtn">${t('clearAll')}</button>
  </div>` : ''}

  <div class="card glass">
    <div class="kv"><span>${t('version')}</span><b>PharmaPOS 1.8</b></div>
    <p class="small" style="margin-top:8px">${t('about')}</p>
  </div>`;
}
function exportBackup() {
  const payload = JSON.stringify({ app: 'PharmaPOS', version: 1, exportedAt: new Date().toISOString(), db: DB }, null, 2);
  const fname = `pharmapos-backup-${todayStr()}.json`;
  try {
    const blob = new Blob([payload], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = fname; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  } catch (e) { /* fall through to text modal */ }
  openModal(`<h2>💾 ${t('exportBackup')}</h2><p class="sub">${t('exportHint')}</p>
    <div class="field"><textarea id="bkText" rows="8" readonly>${esc(payload)}</textarea></div>
    <div class="actions">
      <button class="btn ghost" onclick="closeModal()">${t('close')}</button>
      <button class="btn teal" id="bkCopy">${t('copyBackup')}</button>
    </div>`);
  $('#bkCopy').onclick = () => {
    const ta = $('#bkText'); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    if (navigator.clipboard) navigator.clipboard.writeText(ta.value).catch(() => {});
    toast(t('copied'), 'ok');
  };
}
function importBackupFile(file) {
  const rd = new FileReader();
  rd.onload = () => {
    let data; try { data = JSON.parse(rd.result); } catch (e) { toast('Invalid backup file', 'err'); return; }
    const incoming = data.db || data;
    if (!incoming || !incoming.version) { toast('Invalid backup file', 'err'); return; }
    openModal(`<h2>⬆ ${t('importBackup')}</h2><p class="sub">${incoming.settings ? esc(incoming.settings.shopName || '') : ''} · ${dmy((incoming.exportedAt || '').slice(0, 10))}</p>
      <div class="actions" style="flex-direction:column">
        <button class="btn primary block" id="impReplace">${t('replace')}</button>
        <button class="btn violet block" id="impMerge">${t('merge')}</button>
        <button class="btn ghost block" onclick="closeModal()">${t('cancel')}</button>
      </div>`);
    const apply = mode => {
      if (mode === 'replace') { syncOnLocalWipe(); DB = Object.assign(emptyDB(), incoming); }
      else {
        for (const k of ['items', 'customers', 'sales', 'payments', 'purchases', 'expenses']) {
          const have = new Set(DB[k].map(x => x.id));
          for (const x of (incoming[k] || [])) if (!have.has(x.id)) DB[k].push(x);
        }
        const haveU = new Set(DB.users.map(x => x.username));
        for (const x of (incoming.users || [])) if (!haveU.has(x.username)) DB.users.push(x);
      }
      normalizeDB();
      LANG = DB.settings.lang || 'my';
      save(); closeModal(); renderApp(); toast(t('importDone'), 'ok');
    };
    $('#impReplace').onclick = () => apply('replace');
    $('#impMerge').onclick = () => apply('merge');
  };
  rd.readAsText(file);
}
function addUserDlg() {
  openModal(`<h2>+ ${t('addUser')}</h2><p class="sub">${t('staff')}</p>
    <div class="field"><label>${t('fullName')}</label><input id="auName" autocomplete="off"></div>
    <div class="field"><label>${t('username')}</label><input id="auUser" autocomplete="off"></div>
    <div class="field"><label>${t('password')}</label><input id="auPass" type="password"></div>
    <div class="actions">
      <button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn primary" id="auSave">${t('save')}</button>
    </div>`);
  $('#auSave').onclick = async () => {
    const name = $('#auName').value.trim(), user = $('#auUser').value.trim(), pass = $('#auPass').value;
    if (!name || !user || pass.length < 4) { toast(t('required') + ' (4+)', 'err'); return; }
    if (DB.users.some(x => x.username === user)) { toast(t('userExists'), 'err'); return; }
    const salt = uid(); const hash = await sha256(salt + '::' + pass);
    DB.users.push({ id: uid(), username: user, name, salt, hash, role: 'staff', createdAt: todayStr() });
    save(); closeModal(); renderApp(); toast(t('saved'), 'ok');
  };
}
function changePassDlg() {
  const u = currentUser(); if (!u) return;
  openModal(`<h2>${t('changePass')}</h2><p class="sub">${esc(u.name)}</p>
    <div class="field"><label>${t('password')}</label><input id="cpPass" type="password"></div>
    <div class="actions">
      <button class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn primary" id="cpSave">${t('save')}</button>
    </div>`);
  $('#cpSave').onclick = async () => {
    const pass = $('#cpPass').value;
    if (pass.length < 4) { toast(t('required') + ' (4+)', 'err'); return; }
    const salt = uid(); u.salt = salt; u.hash = await sha256(salt + '::' + pass);
    save(); closeModal(); toast(t('saved'), 'ok');
  };
}

/* ---------------- DEMO DATA ---------------- */
function loadDemo() {
  syncOnLocalWipe();
  const d = (n) => addDays(todayStr(), -n);
  const items = [
    ['ပါရာစီတမော 500mg', 'ပြား', 150, 300, 120, 20, 'ABC Pharma'],
    ['အမောက်ဆီစီလင် 250mg', 'ကဒ်', 800, 1500, 40, 10, 'ABC Pharma'],
    ['ဆီထရီဇင် 10mg', 'ပြား', 100, 250, 200, 30, 'MediSupply'],
    ['ORS အမှုန့်', 'ထုပ်', 300, 600, 60, 15, 'MediSupply'],
    ['ဗီတာမင် C 500mg', 'ဘူး', 2500, 4500, 25, 5, 'ABC Pharma'],
    ['အိုမီပရာဇော 20mg', 'ကဒ်', 1200, 2200, 35, 10, 'HealthLink'],
    ['မက်ဖော်မင် 500mg', 'ပြား', 120, 250, 150, 20, 'HealthLink'],
    ['ဆယ်ဘူတာမော အသက်ရှူဆေး', 'ဘူး', 6000, 9500, 12, 3, 'MediSupply'],
    ['ဒတ်တောလ် 100ml', 'ပုလင်း', 1800, 3200, 18, 5, 'ABC Pharma'],
    ['ဂွမ်း လိပ်', 'ထုပ်', 500, 1000, 45, 10, 'HealthLink'],
  ].map(([name, unit, buy, sell, stock, min, sup]) =>
    ({ id: uid(), name, unit, buyPrice: buy, sellPrice: sell, stock, minStock: min, lastSupplier: sup, createdAt: todayStr() }));
  const c1 = { id: uid(), name: 'ဦးမောင်မောင်', age: '45', sex: 'male', address: 'ဗိုလ်ချုပ်လမ်း', phone: '09123456789', createdAt: todayStr() };
  const c2 = { id: uid(), name: 'ဒေါ်အေးအေး', age: '38', sex: 'female', address: 'စျေးလမ်း', phone: '09987654321', createdAt: todayStr() };
  DB.items = items; DB.customers = [c1, c2];
  const mkSale = (daysAgo, ci, lines, pay, paid) => {
    const ls = lines.map(([idx, q]) => ({ itemId: items[idx].id, name: items[idx].name, unit: items[idx].unit, qty: q, price: items[idx].sellPrice, cost: items[idx].buyPrice }));
    const sub = ls.reduce((a, l) => a + l.qty * l.price, 0);
    const fee = 500;
    DB.sales.push({ id: uid(), date: d(daysAgo), createdAt: d(daysAgo) + 'T10:00:00', customerId: ci, lines: ls, subtotal: sub, serviceFee: fee, discount: 0, total: sub + fee, paid, payment: pay, voided: false });
    for (const l of ls) { const it = items.find(x => x.id === l.itemId); it.stock -= l.qty; }
  };
  mkSale(0, null, [[0, 2], [2, 1]], 'cash', 0); // total auto? fix paid below
  DB.sales[DB.sales.length - 1].paid = DB.sales[DB.sales.length - 1].total;
  mkSale(1, c1.id, [[1, 1], [5, 1]], 'credit', 0);
  mkSale(2, null, [[0, 3], [3, 2]], 'cash', 0);
  DB.sales[DB.sales.length - 1].paid = DB.sales[DB.sales.length - 1].total;
  mkSale(5, c2.id, [[4, 1]], 'partial', 2000);
  mkSale(25, null, [[0, 5], [6, 2]], 'cash', 0);
  DB.sales[DB.sales.length - 1].paid = DB.sales[DB.sales.length - 1].total;
  DB.payments.push({ id: uid(), customerId: c1.id, amount: 1500, date: d(0), note: 'နမူနာ' });
  DB.purchases.push(
    { id: uid(), date: d(3), itemId: items[0].id, itemName: items[0].name, qty: 100, buyPrice: 150, supplier: 'ABC Pharma', expiry: addDays(todayStr(), 60), total: 15000 },
    { id: uid(), date: d(7), itemId: items[7].id, itemName: items[7].name, qty: 10, buyPrice: 6000, supplier: 'MediSupply', expiry: addDays(todayStr(), 400), total: 60000 });
  DB.expenses.push(
    { id: uid(), date: d(1), category: 'catUtility', amount: 35000, note: 'မီတာခ' },
    { id: uid(), date: d(0), category: 'catTransport', amount: 8000, note: 'ပစ္စည်းပို့ခ' });
  DB.demo = true; save();
}
/* ---------------- BINDINGS ---------------- */
function bindView() {
  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); };
  // sale — v1.7: search typing and checkout numbers update in place;
  // the view is NEVER rebuilt while the user types (keyboard stays open).
  on('#saleSearch', 'input', e => { ui.saleSearch = e.target.value; refreshSaleResults(); });
  bindSaleResults();
  bindCartLines();
  on('#saleFee', 'input', e => { ui.saleFee = e.target.value; refreshSaleTotals(); });
  on('#saleDiscount', 'input', e => { ui.saleDiscount = e.target.value; refreshSaleTotals(); });
  on('#saleCustomer', 'change', e => { ui.saleCustomer = e.target.value; refreshSaleTotals(); });
  on('#saleCash', 'input', e => { ui.saleCash = e.target.value; refreshSaleTotals(); });
  on('#completeSale', 'click', completeSale);
  $$('[data-void]').forEach(b => b.onclick = () => confirmDlg(t('void'), t('voidConfirm'), t('void'), () => {
    const s = DB.sales.find(x => x.id === b.dataset.void);
    if (s && !s.voided) { s.voided = true; for (const l of s.lines) { const it = DB.items.find(x => x.id === l.itemId); if (it) it.stock += l.qty; } for (const l of s.lines) syncEnqueueStockOp(l.itemId, l.qty); save(); renderApp(); toast(t('voided'), 'ok'); }
  }));
  // purchase
  on('#purModeExist', 'click', () => { ui.purNew = false; renderApp(); });
  on('#purModeNew', 'click', () => { ui.purNew = true; renderApp(); });
  on('#purItem', 'change', e => { ui.purItem = e.target.value; const it = DB.items.find(x => x.id === ui.purItem); ui.purDraft.sell = it ? String(it.sellPrice) : ''; const f = $('#purSell'); if (f) f.value = it ? it.sellPrice : ''; });
  // Purchase-form draft: record every keystroke/pick WITHOUT re-rendering,
  // so renderApp() (search typing, sync refresh) never wipes the form.
  [['#purDate', 'date'], ['#purName', 'name'], ['#purUnit', 'unit'], ['#purMin', 'min'], ['#purQty', 'qty'], ['#purBuy', 'buy'], ['#purSell', 'sell'], ['#purSupp', 'supp'], ['#purExp', 'exp']].forEach(([sel, key]) => {
    on(sel, 'input', e => { ui.purDraft[key] = e.target.value; });
    on(sel, 'change', e => { ui.purDraft[key] = e.target.value; });
  });
  on('#purSearch', 'input', e => { ui.purSearch = e.target.value; refreshPurResults(); });
  on('#purSave', 'click', savePurchase);
  bindPurResults();
  // customer
  on('#custSearch', 'input', e => { ui.custSearch = e.target.value; refreshCustResults(); });
  on('#sortAlpha', 'click', () => { ui.custSort = 'alpha'; renderApp(); });
  on('#sortDebt', 'click', () => { ui.custSort = 'debt'; renderApp(); });
  on('#addCustBtn', 'click', () => customerFormDlg(null));
  bindCustResults();
  on('#backCust', 'click', () => { ui.custDetail = null; renderApp(); });
  on('#payDebtBtn', 'click', () => payDebtDlg(ui.custDetail));
  on('#editCustBtn', 'click', () => customerFormDlg(DB.customers.find(x => x.id === ui.custDetail)));
  // expense
  on('#exSave', 'click', () => {
    const amt = Math.floor(num($('#exAmt').value));
    if (amt <= 0) { toast(t('invalidAmt'), 'err'); return; }
    DB.expenses.push({ id: uid(), date: $('#exDate').value || todayStr(), category: $('#exCat').value, amount: amt, note: ($('#exNote').value || '').trim() });
    save(); renderApp(); toast(t('expenseAdded'), 'ok');
  });
  $$('[data-del-exp]').forEach(b => b.onclick = () => confirmDlg(t('del'), t('confirmDel'), t('del'), () => {
    DB.expenses = DB.expenses.filter(x => x.id !== b.dataset.delExp); save(); renderApp(); toast(t('deleted'), 'ok');
  }));
  // report
  $$('[data-rep]').forEach(b => b.onclick = () => { ui.repPeriod = b.dataset.rep; renderApp(); });
  on('#repDate', 'change', e => { ui.repDate = e.target.value; renderApp(); });
  on('#repPrev', 'click', () => shiftReport(-1));
  on('#repNext', 'click', () => shiftReport(1));
  // settings
  on('#stSave', 'click', () => {
    DB.settings.shopName = $('#stName').value.trim() || 'PharmaPOS';
    DB.settings.phone = $('#stPhone').value.trim();
    DB.settings.address = $('#stAddr').value.trim();
    DB.settings.serviceFee = Math.max(0, Math.floor(num($('#stFee').value)));
    DB.settings.defaultMin = Math.max(0, Math.floor(num($('#stMin').value)));
    save(); renderApp(); toast(t('saved'), 'ok');
  });
  on('#langMy', 'click', () => setLang('my'));
  on('#langEn', 'click', () => setLang('en'));
  on('#themeLight', 'click', () => setTheme('light'));
  on('#themeDark', 'click', () => setTheme('dark'));
  on('#addUserBtn', 'click', addUserDlg);
  on('#chgPassBtn', 'click', changePassDlg);
  on('#logoutBtn2', 'click', logout);
  $$('[data-del-user]').forEach(b => b.onclick = () => confirmDlg(t('del'), t('confirmDel'), t('del'), () => {
    DB.users = DB.users.filter(x => x.id !== b.dataset.delUser); save(); renderApp(); toast(t('deleted'), 'ok');
  }));
  // cloud sync
  on('#syncEnable', 'click', syncEnable);
  on('#syncDisconnect', 'click', syncDisconnect);
  on('#syncDiagBtn', 'click', syncTestConnection);
  on('#syncCopyCode', 'click', () => copyText(Sync.code || ''));
  on('#syncCopyRules', 'click', () => copyText(FIRESTORE_RULES));
  on('#expBtn', 'click', exportBackup);
  on('#impBtn', 'click', () => $('#importFile').click());
  on('#demoBtn', 'click', () => {
    if (Sync.cfg) { toast(t('syncDemoWarn'), 'err'); return; }
    if (DB.demo) {
      confirmDlg(t('clearDemo'), t('confirmDel'), t('del'), () => {
        syncOnLocalWipe();
        const users = DB.users, settings = DB.settings;
        DB = emptyDB(); DB.users = users; DB.settings = settings; save(); renderApp(); toast(t('cleared'), 'ok');
      });
    } else { loadDemo(); renderApp(); toast(t('demoLoaded'), 'ok'); }
  });
  on('#clearAllBtn', 'click', () => confirmDlg(t('clearAll'), t('clearConfirm') + (Sync.cfg ? ' ' + t('syncClearWarn') : ''), t('del'), () => {
    syncOnLocalWipe();
    const users = DB.users, settings = DB.settings;
    DB = emptyDB(); DB.users = users; DB.settings = settings; save(); renderApp(); toast(t('cleared'), 'ok');
  }));
}
$('#importFile').addEventListener('change', e => {
  if (e.target.files && e.target.files[0]) importBackupFile(e.target.files[0]);
  e.target.value = '';
});
$('#langBtn').addEventListener('click', () => setLang(LANG === 'my' ? 'en' : 'my'));
$('#logoutBtn').addEventListener('click', logout);

/* ---------------- init ---------------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
renderAuth();
if (currentUser()) renderApp();
syncInit();
