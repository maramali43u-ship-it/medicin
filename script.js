// ====== بيانات الأدوية ======
const drugsDatabase = {
    painkiller: [
        {
            id: 1,
            name: "يونادول",
            englishName: "Unadol",
            type: "مضغوطات",
            price: "8500 ليرة سورية",
            purpose: "مسكن ألم - خافض حرارة",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول",
                dosage: "500 ملغ",
                usage: "1 غرام - ٤ مرات باليوم",
                instructions: "3 مرات يومياً بعد الطعام",
                notes: "آمن للحامل ومرضى الضغط"
            }
        },
        {
            id: 2,
            name: "يونادول إكسترا",
            englishName: "Unadol Extra",
            type: "مضغوطة مُلبسة بالفيلم",
            price: "10500 ليرة سورية",
            purpose: "مسكن ألم وخافض حرارة",
            icon: "fa-pills",
            details: {
                composition: "باراسيتامول 500 ملغ وكافيين 65 ملغ",
                dosage: "مضغوطة مرتين/ثلاث مرات يومياً بعد الأكل",
                usage: "تجنب أخذه قبل النوم لاحتوائه على الكافيين",
                notes: "أقوى من الأزرق لاحتوائه على كافيين. ممكن أن يُعطى للحامل بوصفة طبيب. لا يُعطى لمريض ضغط ولا للأطفال تحت 12 سنة."
            }
        },
        {
            id: 3,
            name: "يونادول كولد اند فلو داي",
            englishName: "Unadol Cold and Flu Day",
            type: "مضغوطات",
            price: "10500 ليرة سورية",
            purpose: "تخفيف أعراض الرشح والكريب ومسكن ألم",
            icon: "fa-capsules",
            details: {
                composition: "باراسيتامول 500، كافيين 25 ملغ، فينيل افرين 5 ملغ",
                dosage: "حسب الحاجة",
                usage: "عند الشعور بالأعراض",
                notes: "يحتوي على الكافيين لتنشيط الجسم"
            }
        },
        {
            id: 4,
            name: "يونادول كولد اند فلو نايت",
            englishName: "Unadol Cold and Flu Night",
            type: "مضغوطات مُلبسة بالفيلم",
            price: "9500 ليرة سورية",
            purpose: "تخفيف آلام الرشح في وقت النوم",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول 500، كلورفينيرامين ماليأت 2 ملغ، فينيل افرين 5 ملغ",
                dosage: "مضغوطة 3 مرات يومياً بعد الطعام",
                usage: "قبل النوم",
                notes: "غير آمن للحامل ولا لمريض الضغط لأنه مضاد احتقان"
            }
        },
        {
            id: 5,
            name: "يونادول نايت",
            englishName: "Unadol Night",
            type: "مضغوطة مُلبسة بالفيلم",
            price: "10500 ليرة سورية",
            purpose: "يسكن الألم ويساعد عالنوم",
            icon: "fa-pills",
            details: {
                composition: "باراسيتامول 500 ملغ، ديفينهدرامين 25 ملغ",
                dosage: "مضغوطتان قبل النوم بـ 20 دقيقة",
                usage: "قبل النوم",
                notes: "يساعد على النوم بسبب احتوائه على مضاد هيستامين"
            }
        },
        {
            id: 6,
            name: "يونادول سينوس",
            englishName: "Unadol Sinus",
            type: "مضغوطات مُلبسة",
            price: "9000 ليرة سورية",
            purpose: "إزالة فعالة للاحتقان والألم والصداع",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول 500، فينيل افرين 5 ملغ",
                dosage: "حسب الحاجة",
                usage: "عند الشعور بالأعراض",
                notes: "يعمل فينيل افرين على تقبض الأوعية الدموية الأنفية"
            }
        },
        {
            id: 7,
            name: "يونادول جوينت",
            englishName: "Unadol Joint",
            type: "مضغوطة مُلبَّسة بالفيلم مديدة التحرر",
            price: "14000 ليرة سورية",
            purpose: "مسكن لآلام المفاصل لمدة تصل لـ ٨ ساعات",
            icon: "fa-bone",
            details: {
                composition: "باراسيتامول ٦٦٥ ملغ",
                dosage: "مضغوطة كل ٨ ساعات بعد الطعام",
                usage: "لآلام المفاصل",
                notes: "مديدة التحرر لتأثير طويل الأمد"
            }
        },
        {
            id: 8,
            name: "يونادول سباسما",
            englishName: "Unadol Spasma",
            type: "مضغوطات مُلبَّسة بالفيلم",
            price: "11000 ليرة سورية",
            purpose: "مضاد للتشنج لاضطرابات المعدة والأمعاء",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول، هيوسين بوتيل برومايد",
                dosage: "مضغوطة كل ٨ ساعات قبل الطعام",
                usage: "لمشاكل الجهاز الهضمي",
                notes: "يستخدم لتخفيف التشنجات"
            }
        },
        {
            id: 9,
            name: "يونادول الكل في واحد",
            englishName: "Unadol All in One",
            type: "كبسولات",
            price: "10500 ليرة سورية",
            purpose: "تخفيف أعراض الرشح من آلام واحتقان وسعال صدري",
            icon: "fa-capsules",
            details: {
                composition: "باراسيتامول ٥٠٠ ملغ، فينيل إفرين ٦.١ ملغ، غوايفينسين ١٠٠ ملغ",
                dosage: "كبسولتين كل ٨ ساعات بعد الطعام",
                usage: "لأعراض الرشح المتعددة",
                notes: "الوحيد من سلسلة يونادولات بشكل كبسولات"
            }
        },
        {
            id: 10,
            name: "يونادول النساء",
            englishName: "Unadol Women",
            type: "مضغوطة مُلبَّسة بالفيلم",
            price: "12000 ليرة سورية",
            purpose: "تسكين آلام الدورة الشهرية",
            icon: "fa-female",
            details: {
                composition: "باراسيتامول ٥٠٠ ملغ، بامبروم ٢٥ ملغ، بيريلأمين مالييت ١٥ ملغ",
                dosage: "حسب الحاجة",
                usage: "لآلام الدورة الشهرية",
                notes: "البامبروم لتدبير انتفاخ البطن، والبيريلأمين للتخفيف من التهيّج"
            }
        },
        {
            id: 11,
            name: "يونادول ك",
            englishName: "Unadol K",
            type: "مضغوطة وسطية",
            price: "11000 ليرة سورية",
            purpose: "علاج فعال لتسكين مختلف أنواع الألم",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول ٥٠٠ ملغ، ديكلوفيناك البوتاسيوم ٥٠ ملغ",
                dosage: "مضغوطة مرتين/ثلاث مرات باليوم بعد الأكل",
                usage: "لآلام مختلفة",
                notes: "تركيبة قوية لتسكين الألم"
            }
        },
        {
            id: 12,
            name: "يونادول أكتيفاست",
            englishName: "Unadol Actifast",
            type: "مضغوطة سريعة التحرر",
            price: "8500 ليرة سورية",
            purpose: "يسكن الألم الخفيف والمتوسط خلال ١٠ دقائق فقط",
            icon: "fa-bolt",
            details: {
                composition: "باراسيتامول ٥٠٠ ملغ",
                dosage: "مضغوطتين معاً على معدة فارغة مع كأس من الماء",
                usage: "للألم السريع",
                notes: "أسرع بضعف مقارنة بالباراسيتامول العادي"
            }
        },
        {
            id: 13,
            name: "يونادول فورت ١غ",
            englishName: "Unadol Forte 1G",
            type: "مضغوطة مُلبَّسة بالفيلم",
            price: "4000 ليرة سورية",
            purpose: "مسكن ألم وخافض حرارة",
            icon: "fa-tablets",
            details: {
                composition: "باراسيتامول ١٠٠٠ ملغ (١ غ)",
                dosage: "الجرعة القصوى: مضغوطة كل ٦ ساعات",
                usage: "للألم الشديد",
                notes: "آمن للحامل ومرضى الضغط"
            }
        },
        {
            id: 14,
            name: "يونيب بروفين",
            englishName: "Uni Brufen",
            type: "مضغوطات",
            price: "8000 ليرة سورية",
            purpose: "مسكن ألم ومضاد التهاب",
            icon: "fa-pills",
            details: {
                composition: "ايبوبروفين",
                dosage: "200 ملغ: مضغوطة 3 أو 4 مرات يوميًا",
                usage: "بعد الطعام",
                notes: "الجرعة القصوى للبالغين: 2400 ملغ يوميًا"
            }
        },
        {
            id: 15,
            name: "يوني بروفين كولد",
            englishName: "Uni Brufen Cold",
            type: "مضغوطة مُلبسة بالفيلم",
            price: "8000 ليرة سورية",
            purpose: "مضاد احتقان ومسكن ألم",
            icon: "fa-tablets",
            details: {
                composition: "إيبوبروفين 200 ملغ + فينيل إفرين 10 ملغ",
                dosage: "مضغوطة مرتين/ثلاث مرات باليوم بعد الطعام",
                usage: "لأعراض الرشح",
                notes: "يحتوي على مضاد احتقان"
            }
        }
    ],
    digestive: [
        {
            id: 16,
            name: "إيزوستوم",
            englishName: "Eisostom",
            type: "محافظ مديدة التحرر",
            price: "9000 ليرة سورية",
            purpose: "علاج قلس مرئي معدي GERD والقرحة",
            icon: "fa-capsules",
            details: {
                composition: "إيزوميبرازول (مثبطات مضخة البروتون)",
                dosage: "كبسولة قبل الطعام بنصف ساعة صباحاً",
                usage: "لمشاكل المعدة والحموضة",
                notes: "20 ملغ (بنفسجي). 40 ملغ (أصفر)"
            }
        },
        {
            id: 17,
            name: "ديلاستوم",
            englishName: "DELASTOM",
            type: "محافظ مؤخرة التحرر",
            price: "14500 ليرة سورية",
            purpose: "معالجة حرقة الفؤاد والتهاب المريء",
            icon: "fa-capsules",
            details: {
                composition: "ديكسلانسوبرازول (مثبطات مضخة البروتون)",
                dosage: "كبسولة قبل الطعام صباحاً",
                usage: "لمشاكل المريء",
                notes: "30 ملغ (أخضر). 60 ملغ (أحمر)"
            }
        },
        {
            id: 18,
            name: "يوني لانزور",
            englishName: "UNI LANZOR",
            type: "كبسولات مؤخر التحرر",
            price: "9000 ليرة سورية",
            purpose: "علاج قرحة المعدة والاثنى عشر",
            icon: "fa-capsules",
            details: {
                composition: "لانسوبرازول 30 ملغ (مثبطات مضخة البروتون)",
                dosage: "كبسولة قبل الطعام صباحاً",
                usage: "لقرحة المعدة",
                notes: "يستخدم أيضاً لمتلازمة زولنجر إليسون"
            }
        },
        {
            id: 19,
            name: "ترونيداز",
            englishName: "Tronidaze",
            type: "مضغوطة ملبسة بالفيلم",
            price: "8500 ليرة سورية",
            purpose: "علاج داء المشعرات والتهاب اللثة",
            icon: "fa-tablets",
            details: {
                composition: "ميترونيدازول (مضاد حيوي)",
                dosage: "مضغوطة 3 مرات يومياً بعد الطعام",
                usage: "للعدوى البكتيرية",
                notes: "250 ملغ (أزرق). 500 ملغ (أحمر)"
            }
        },
        {
            id: 20,
            name: "ديافورييل",
            englishName: "Diafuryl",
            type: "كبسولات",
            price: "9500 ليرة سورية",
            purpose: "علاج الإسهال الحاد جرثومي المنشأ",
            icon: "fa-capsules",
            details: {
                composition: "نيوفوروكسازيد (مضاد حيوي)",
                dosage: "للبالغين: كبسولة كل 6 ساعات",
                usage: "للإسهال",
                notes: "متوفر أيضاً كمعلق فموي للأطفال"
            }
        },
        {
            id: 21,
            name: "يوسيجين",
            englishName: "usigyn",
            type: "مضغوطات",
            price: "8000 ليرة سورية",
            purpose: "علاج التهاب المهبل الجرثومي",
            icon: "fa-tablets",
            details: {
                composition: "تينيدازول 500 ملغ (مضاد حيوي)",
                dosage: "حسب وصفة الطبيب",
                usage: "للعدوى البكتيرية",
                notes: "يستخدم أيضاً للتهاب اللثة"
            }
        },
        {
            id: 22,
            name: "كولونيوم",
            englishName: "Colonium",
            type: "مضغوطة ملبسة بالفيلم",
            price: "6500 ليرة سورية",
            purpose: "علاج تشنجات القولون",
            icon: "fa-tablets",
            details: {
                composition: "أوتيلونيوم برومايد ٤٠ ملغ (مضاد كولين)",
                dosage: "مضغوطة ٣ مرات يومياً قبل الطعام بنصف ساعة",
                usage: "لمتلازمة القولون العصبي",
                notes: "يخفف تشنجات القولون"
            }
        },
        {
            id: 23,
            name: "ميزاكول",
            englishName: "Mesacol",
            type: "مضغوطة ملبسة معوياً",
            price: "30500 ليرة سورية",
            purpose: "علاج التهاب القولون التقرحي",
            icon: "fa-tablets",
            details: {
                composition: "ميسالازين ٤٠٠ ملغ",
                dosage: "٣ لـ ٦ مضغوطات مقسمة على ثلاث دفعات",
                usage: "للالتهابات القولون",
                notes: "متوفر أيضاً ككبسولات مديدة التأثير"
            }
        },
        {
            id: 24,
            name: "دوسبال",
            englishName: "Duspal",
            type: "مضغوطة ملبسة بالفيلم",
            price: "7500 ليرة سورية",
            purpose: "علاج متلازمة القولون العصبي",
            icon: "fa-tablets",
            details: {
                composition: "ميبـيـفـيـريـن (مضادات التشنج)",
                dosage: "مضغوطة ٣ مرات يومياً قبل الطعام بنصف ساعة",
                usage: "للمشاكل الهضمية",
                notes: "يستخدم للإمساك التشنجي"
            }
        },
        {
            id: 25,
            name: "يونيزيم فورت",
            englishName: "Unizyme Forte",
            type: "مضغوطة ملبسة بالفيلم",
            price: "7500 ليرة سورية",
            purpose: "عسر الهضم وتطبل البطن",
            icon: "fa-tablets",
            details: {
                composition: "بانكرياتين (خلاصة البنكرياس)",
                dosage: "مضغوطة مع الطعام ٣ مرات يومياً",
                usage: "لمساعدة الهضم",
                notes: "يحتوي على إنزيمات هاضمة"
            }
        },
        {
            id: 26,
            name: "فابلوكون",
            englishName: "Vaplocon",
            type: "معلق فموي",
            price: "5500 ليرة سورية",
            purpose: "عامل مضاد لتطبل البطن",
            icon: "fa-flask",
            details: {
                composition: "سيميثيكون ٤٠ ملغ في كل ١ مل",
                dosage: "حسب العمر والوزن",
                usage: "لتخفيف الغازات",
                notes: "للرضع والأطفال"
            }
        },
        {
            id: 27,
            name: "بانترين",
            englishName: "Bantrin",
            type: "مضغوطات",
            price: "4000 ليرة سورية",
            purpose: "طارد للديدان",
            icon: "fa-tablets",
            details: {
                composition: "بيرانتيل",
                dosage: "حسب العمر",
                usage: "للديدان المعوية",
                notes: "متوفر أيضاً كمعلق فموي"
            }
        },
        {
            id: 28,
            name: "يوني سيبت",
            englishName: "Uni Sept",
            type: "أقراص",
            price: "6000 ليرة سورية",
            purpose: "علاج التهابات الجهاز البولي",
            icon: "fa-tablets",
            details: {
                composition: "سلفاميثوكسازول و تريميثوبريم",
                dosage: "مضغوطة/ملعقة مرتين الى ثلاث مرات يومياً",
                usage: "للالتهابات البكتيرية",
                notes: "يستخدم أيضاً لداء المشعرات"
            }
        },
        {
            id: 29,
            name: "دوفالاك",
            englishName: "duphalac",
            type: "شراب",
            price: "8000 ليرة سورية",
            purpose: "معالجة الإمساك",
            icon: "fa-flask",
            details: {
                composition: "لاكتولوز 3.35 غ في كل 5 مل",
                dosage: "حسب الحاجة",
                usage: "للإمساك",
                notes: "يستخدم أيضاً للاعتلال الدماغي البابي"
            }
        },
        {
            id: 30,
            name: "بريغنيتوس",
            englishName: "Pregnitus",
            type: "مضغوطة ملبسة بالفيلم",
            price: "10000 ليرة سورية",
            purpose: "غثيان واقياء عند الحوامل",
            icon: "fa-pills",
            details: {
                composition: "دوكسيلامين 10 ملغ + بيريدوكسين 10 ملغ",
                dosage: "مضغوطة أو مضغوطتين يومياً",
                usage: "للغثيان عند الحوامل",
                notes: "آمن للحامل"
            }
        }
    ],
    skin: [
        {
            id: 31,
            name: "يوني سيدوز",
            englishName: "unisidose",
            type: "شامبو",
            price: "35000 ليرة سورية",
            purpose: "للقمل والصيبان",
            icon: "fa-shampoo",
            details: {
                composition: "د_فينوثرين 200 ملغ. كافور 2 غ",
                dosage: "وضع الشامبو على الشعر المبلل وتركه 3 دقائق",
                usage: "للقمل",
                notes: "للأطفال بعد الذهاب إلى المدارس"
            }
        },
        {
            id: 32,
            name: "يوني ديبروزون",
            englishName: "uni Diprosone",
            type: "كريم",
            price: "12000 ليرة سورية",
            purpose: "لعلاج احمرار الجلد",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون ديبروبيونات 0.5 ملغ",
                dosage: "حسب الحاجة",
                usage: "للاحمرار والالتهابات",
                notes: "كورتيزون قوي"
            }
        },
        {
            id: 33,
            name: "فيت",
            englishName: "FIT",
            type: "كبسولات",
            price: "18500 ليرة سورية",
            purpose: "للتنحيف وخسارة الوزن",
            icon: "fa-weight",
            details: {
                composition: "أورليستات",
                dosage: "كبسولة قبل بداية الوجبة الرئيسية",
                usage: "للتنحيف",
                notes: "60 ملغ و 120 ملغ"
            }
        },
        {
            id: 34,
            name: "بروكتون",
            englishName: "PROCTON",
            type: "مرهم",
            price: "10000 ليرة سورية",
            purpose: "لعلاج وتخفيف آلام البواسير",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "سنكوكائين 5 ملغ + هيدروكورتيزون 5 ملغ",
                dosage: "حسب الحاجة",
                usage: "للبواسير",
                notes: "يخفف الألم والالتهاب"
            }
        },
        {
            id: 35,
            name: "ايلوكون_يوني",
            englishName: "Elocon_uni",
            type: "كريم جلدي",
            price: "15000 ليرة سورية",
            purpose: "لعلاج مظاهر الالتهاب والحكة الصدفية",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "موميتازون فوروات 1 ملغ",
                dosage: "مرة الى مرتين",
                usage: "للصدفية والأكزيما",
                notes: "كورتيزون موضعي"
            }
        },
        {
            id: 36,
            name: "يوني سيتيال",
            englishName: "uni Cyteal",
            type: "محلول رغوي",
            price: "35000 ليرة سورية",
            purpose: "لحالات الجلدية المجَرثمة",
            icon: "fa-spray-can",
            details: {
                composition: "هيكزاميدين، كلورهيكزيدين، كلوركريزول",
                dosage: "حسب الحاجة",
                usage: "لحب الشباب والفطور الجلدية",
                notes: "يستخدم كغسول نسائي"
            }
        },
        {
            id: 37,
            name: "بروفيتا",
            englishName: "Provita",
            type: "كريم جلدي",
            price: "20000 ليرة سورية",
            purpose: "مرمم للجروح والحروق والتشققات الجلدية",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "ديكسابانتينول 5% (طليعة فيتامين B5)",
                dosage: "حسب الحاجة",
                usage: "للجروح والحروق",
                notes: "مرطب للبشرة"
            }
        },
        {
            id: 38,
            name: "بروفيتا بلس",
            englishName: "Provita Plus",
            type: "كريم جلدي",
            price: "25000 ليرة سورية",
            purpose: "تطهير الحروق والجروح ومرمم",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "ديكسابانتينول 5%، كلورهيكزيدين 0.5%",
                dosage: "ثلاث مرات في اليوم",
                usage: "للجروح والحروق",
                notes: "يحتوي على مطهر"
            }
        },
        {
            id: 39,
            name: "بروفيتا سكار",
            englishName: "Provita Scar",
            type: "كريم جلدي",
            price: "25000 ليرة سورية",
            purpose: "يزيل آثار الندبات الحديثة",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "ديكسابانتينول 5%، سيليكون 10%",
                dosage: "طبقة رقيقة في المنطقة المصابة حتى 4 مرات باليوم",
                usage: "للندبات",
                notes: "الخط العلاجي الأول لإزالة آثار الندبات"
            }
        },
        {
            id: 40,
            name: "بروفيتا نابي",
            englishName: "Provita Nappy",
            type: "مرهم جلدي",
            price: "30000 ليرة سورية",
            purpose: "علاج ووقاية من التهاب الجلد الحفاضي",
            icon: "fa-baby",
            details: {
                composition: "ديكسابانتينول 5%، أكسيد الزنك 5%",
                dosage: "طبقة رقيقة في كل مرة يتم تغيير فيها الحفاض",
                usage: "للطفل",
                notes: "مناسب لبشرة الطفل الحساسة"
            }
        },
        {
            id: 41,
            name: "ديساليك",
            englishName: "Disalic",
            type: "مرهم جلدي",
            price: "8500 ليرة سورية",
            purpose: "تعالج الصدفية والإكزيما",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون + ساليسيليك أسيد",
                dosage: "دهنة مرتين في اليوم",
                usage: "للصدفية والإكزيما",
                notes: "يحتوي على كورتيزون وحال تقرنات"
            }
        },
        {
            id: 42,
            name: "يوفي ديرموزون",
            englishName: "Ufudermison",
            type: "كريم جلدي",
            price: "8500 ليرة سورية",
            purpose: "للالتهابات الجلدية",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون دبروبيونات 0.05%",
                dosage: "مرة إلى مرتين",
                usage: "للالتهابات",
                notes: "لا يستعمل للإكزيما وحب الشباب"
            }
        },
        {
            id: 43,
            name: "ترياديرم يوني",
            englishName: "Triaderm uni",
            type: "كريم ومرهم جلدي",
            price: "8500 ليرة سورية",
            purpose: "التهابات جلدية (الجرثومية والفطرية)",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون + كلوتريمازول + جنتامايسين",
                dosage: "دهنة صباحاً ومساءً",
                usage: "للالتهابات المركبة",
                notes: "يحتوي على مضاد التهاب ومضاد فطري ومضاد جرثومي"
            }
        },
        {
            id: 44,
            name: "ديروجينتا يوني",
            englishName: "Diprogenta Uni",
            type: "كريم ومرهم جلدي",
            price: "8500 ليرة سورية",
            purpose: "التهابات جلدية والحكة والأكزيما",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون 0.05%، جنتامايسين 0.1%",
                dosage: "دهنة صباحاً ومساءً",
                usage: "للالتهابات",
                notes: "مضاد التهاب ومضاد جرثومي"
            }
        },
        {
            id: 45,
            name: "لوتريديرم يوني",
            englishName: "Lotriderm Uni",
            type: "كريم جلدي",
            price: "8500 ليرة سورية",
            purpose: "أمراض الفطور الجلدية",
            icon: "fa-hand-holding-medical",
            details: {
                composition: "بيتاميثازون، كلوتريمازول",
                dosage: "دهنة صباحاً ومساءً",
                usage: "للفطور الجلدية",
                notes: "مضاد التهاب ومضاد فطري"
            }
        }
    ]
};

// ====== المتغيرات العامة ======
let currentUser = null;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentPage = 'login';
let isDarkMode = false;
let pageHistory = [];
let isNavigating = false;
let currentCategory = '';

// ====== أحداث الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    // إخفاء شريط التحميل بعد تحميل الصفحة
    setTimeout(() => {
        hideLoader();
    }, 2000);
    
    // التحقق من وجود مستخدم مسجل
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showUser();
        updateSidebarUser();
        showPage('home');
    }
    
    // تحديث الوضع الليلي/النهاري
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        isDarkMode = true;
        updateThemeIcon();
    }
    
    // تحديث شارة المفضلة
    updateFavoritesBadge();
    
    // استماع لنماذج الأحداث
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('questionnaireForm').addEventListener('submit', handleQuestionnaire);
    document.getElementById('accountForm').addEventListener('submit', handleAccountUpdate);
    
    // استماع لتغييرات النماذج
    document.getElementById('accountProfession').addEventListener('change', handleProfessionChange);
    document.getElementById('drugType').addEventListener('change', updateSymptoms);
    document.getElementById('sortSelect').addEventListener('change', sortDrugs);
    
    // استماع لزر البحث
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchDrug();
        }
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.querySelector('.menu-toggle');
        
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });
});

// ====== وظائف التحميل ======
function showLoader() {
    const loader = document.getElementById('loader');
    loader.classList.remove('hidden');
}

function hideLoader() {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
}

// ====== وظائف تسجيل الدخول ======
function handleLogin(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const profession = document.getElementById('profession').value;
    
    currentUser = {
        name: fullName,
        profession: profession,
        age: '',
        gender: '',
        collegeYear: ''
    };
    
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    showUser();
    updateSidebarUser();
    showPage('home');
}

function showUser() {
    document.getElementById('userInfo').style.display = 'flex';
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userProfession').textContent = currentUser.profession;
}

function goToAccount() {
    showPage('account');
    loadAccountData();
}

// ====== وظائف عرض الصفحات ======
function showPage(pageId) {
    if (isNavigating) return;
    isNavigating = true;
    
    // إظهار شريط التحميل
    showLoader();
    
    // حفظ الصفحة الحالية في التاريخ
    if (currentPage && currentPage !== 'login' && pageId !== currentPage) {
        pageHistory.push(currentPage);
    }
    
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // إظهار الصفحة المطلوبة
    setTimeout(() => {
        document.getElementById(pageId + 'Page').classList.add('active');
        currentPage = pageId;
        
        // تحديث عنوان الصفحة
        updatePageTitle(pageId);
        
        // تحديث زر السابق
        updateBackButton();
        
        // تحديث القائمة الجانبية
        updateSidebarActive(pageId);
        
        // إغلاق القائمة الجانبية في الموبايل
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('active');
        }
        
        // تحميل البيانات حسب الصفحة
        if (pageId === 'favorites') {
            loadFavorites();
        }
        
        // إخفاء شريط التحميل
        hideLoader();
        isNavigating = false;
    }, 500);
}

function goBack() {
    if (pageHistory.length > 0) {
        const previousPage = pageHistory.pop();
        showPage(previousPage);
    } else {
        // إذا لم يكن هناك تاريخ، اذهب للصفحة الرئيسية
        if (currentPage !== 'home') {
            showPage('home');
        }
    }
}

function updateBackButton() {
    const backBtn = document.getElementById('backBtn');
    
    if (currentPage === 'login' || currentPage === 'home') {
        backBtn.style.display = 'none';
    } else {
        backBtn.style.display = 'flex';
    }
}

function updatePageTitle(pageId) {
    const titles = {
        home: 'الصفحة الرئيسية',
        drugs: 'الأدوية',
        drugDetail: 'تفاصيل الدواء',
        myDrug: 'دوائي الخاص',
        favorites: 'المفضلة',
        about: 'حول التطبيق',
        account: 'حسابي'
    };
    
    document.title = `عالم الأدويّة – ${titles[pageId] || 'الصيدليّة الأفتراضيّة'}`;
}

// ====== وظائف عرض الأدوية ======
function showDrugs(category) {
    currentCategory = category;
    showPage('drugs');
    
    const drugs = drugsDatabase[category];
    const categoryTitle = document.getElementById('categoryTitle');
    const drugsGrid = document.getElementById('drugsGrid');
    
    // تحديث عنوان الصفحة
    const titles = {
        painkiller: 'الأدوية المسكنة',
        digestive: 'الأدوية الهضمية',
        skin: 'الأدوية الجلدية'
    };
    
    categoryTitle.textContent = titles[category];
    
    // تفريغ الشبكة
    drugsGrid.innerHTML = '';
    
    // عرض الأدوية
    drugs.forEach(drug => {
        const drugElement = createDrugElement(drug);
        drugsGrid.appendChild(drugElement);
    });
}

function createDrugElement(drug) {
    const drugDiv = document.createElement('div');
    drugDiv.className = 'drug-item';
    drugDiv.innerHTML = `
        <div class="drug-header">
            <div class="drug-icon">
                <i class="fas ${drug.icon}"></i>
            </div>
            <div class="drug-actions">
                <button class="favorite-btn ${favorites.includes(drug.id) ? 'active' : ''}" onclick="toggleFavorite(${drug.id})" title="إضافة للمفضلة">
                    <i class="fas fa-heart"></i>
                </button>
                <button onclick="shareDrug(${drug.id})" title="مشاركة">
                    <i class="fas fa-share-alt"></i>
                </button>
                <button onclick="printDrug(${drug.id})" title="طباعة">
                    <i class="fas fa-print"></i>
                </button>
            </div>
        </div>
        <h3 class="drug-name">${drug.name}</h3>
        <p class="drug-english-name">${drug.englishName}</p>
        <span class="drug-type">${drug.type}</span>
        <div class="drug-price">${drug.price}</div>
        <p class="drug-purpose">${drug.purpose}</p>
        <div class="drug-footer">
            <button class="btn btn-primary" onclick="showDrugDetail(${drug.id})">عرض التفاصيل</button>
        </div>
    `;
    
    return drugDiv;
}

function showDrugDetail(drugId) {
    // البحث عن الدواء في جميع الفئات
    let drug = null;
    for (const category in drugsDatabase) {
        const found = drugsDatabase[category].find(d => d.id === drugId);
        if (found) {
            drug = found;
            break;
        }
    }
    
    if (!drug) return;
    
    showPage('drugDetail');
    
    const container = document.getElementById('drugDetailContainer');
    container.innerHTML = `
        <div class="drug-detail-header">
            <div class="drug-detail-title">
                <div class="drug-detail-icon">
                    <i class="fas ${drug.icon}"></i>
                </div>
                <div>
                    <h2>${drug.name}</h2>
                    <p>${drug.englishName}</p>
                </div>
            </div>
            <div class="drug-detail-actions">
                <button class="btn btn-secondary" onclick="printDrug(${drug.id})">
                    <i class="fas fa-print"></i> طباعة البطاقة
                </button>
                <button class="btn ${favorites.includes(drug.id) ? 'btn-danger' : 'btn-secondary'}" onclick="toggleFavorite(${drug.id})">
                    <i class="fas fa-heart"></i> ${favorites.includes(drug.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                </button>
            </div>
        </div>
        
        <div class="drug-info-section">
            <h3><i class="fas fa-pills"></i> المعلومات الأساسية</h3>
            <table class="drug-info-table">
                <tr>
                    <th>الاسم التجاري</th>
                    <td>${drug.name}</td>
                </tr>
                <tr>
                    <th>الاسم العلمي</th>
                    <td>${drug.englishName}</td>
                </tr>
                <tr>
                    <th>الشكل الصيدلاني</th>
                    <td>${drug.type}</td>
                </tr>
                <tr>
                    <th>السعر</th>
                    <td>${drug.price}</td>
                </tr>
                <tr>
                    <th>الاستطباب الرئيسي</th>
                    <td>${drug.purpose}</td>
                </tr>
            </table>
        </div>
        
        <div class="drug-info-section">
            <h3><i class="fas fa-flask"></i> التركيب</h3>
            <p class="drug-description">${drug.details.composition}</p>
        </div>
        
        <div class="drug-info-section">
            <h3><i class="fas fa-clock"></i> الجرعة وطريقة الاستعمال</h3>
            <p class="drug-description">${drug.details.dosage}</p>
            <p class="drug-description">${drug.details.usage}</p>
        </div>
        
        ${drug.details.instructions ? `
            <div class="drug-info-section">
                <h3><i class="fas fa-info-circle"></i> التعليمات</h3>
                <p class="drug-description">${drug.details.instructions}</p>
            </div>
        ` : ''}
        
        ${drug.details.notes ? `
            <div class="drug-note">
                <h4><i class="fas fa-exclamation-triangle"></i> ملاحظات هامة</h4>
                <p>${drug.details.notes}</p>
            </div>
        ` : ''}
        
        <div class="drug-footer-note">
            <p>صممت هذه البطاقة بواسطة الصيدلانيّة يولا العبدالله</p>
        </div>
    `;
}

// ====== وظائف البحث ======
function searchDrug() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchTerm) {
        alert('الرجاء إدخال اسم الدواء للبحث');
        return;
    }
    
    // البحث في جميع الأدوية
    let foundDrugs = [];
    for (const category in drugsDatabase) {
        const drugs = drugsDatabase[category].filter(drug => 
            drug.name.toLowerCase().includes(searchTerm) || 
            drug.englishName.toLowerCase().includes(searchTerm)
        );
        foundDrugs = foundDrugs.concat(drugs);
    }
    
    if (foundDrugs.length === 0) {
        alert('لم يتم العثور على دواء بهذا الاسم');
        return;
    }
    
    // عرض نتائج البحث
    showPage('drugs');
    document.getElementById('categoryTitle').textContent = `نتائج البحث عن "${searchTerm}"`;
    
    const drugsGrid = document.getElementById('drugsGrid');
    drugsGrid.innerHTML = '';
    
    foundDrugs.forEach(drug => {
        const drugElement = createDrugElement(drug);
        drugsGrid.appendChild(drugElement);
    });
}

function sortDrugs() {
    const sortBy = document.getElementById('sortSelect').value;
    const drugsGrid = document.getElementById('drugsGrid');
    const drugItems = Array.from(drugsGrid.children);
    
    drugItems.sort((a, b) => {
        const nameA = a.querySelector('.drug-name').textContent;
        const nameB = b.querySelector('.drug-name').textContent;
        const priceA = parseInt(a.querySelector('.drug-price').textContent);
        const priceB = parseInt(b.querySelector('.drug-price').textContent);
        
        if (sortBy === 'name') {
            return nameA.localeCompare(nameB, 'ar');
        } else if (sortBy === 'price') {
            return priceA - priceB;
        }
    });
    
    drugsGrid.innerHTML = '';
    drugItems.forEach(item => drugsGrid.appendChild(item));
}

// ====== وظائف الاستبيان ======
function handleQuestionnaire(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // البحث عن دواء مناسب بناءً على الإجابات
    let recommendedDrug = null;
    
    // منطق بسيط للتوصية (يمكن تحسينه)
    if (data.drugType === 'painkiller') {
        if (data.pressure === 'نعم') {
            recommendedDrug = drugsDatabase.painkiller.find(d => d.id === 13); // يونادول فورت
        } else if (data.age && parseInt(data.age) < 12) {
            recommendedDrug = drugsDatabase.painkiller.find(d => d.id === 14); // يونادول شراب
        } else {
            recommendedDrug = drugsDatabase.painkiller.find(d => d.id === 1); // يونادول
        }
    } else if (data.drugType === 'digestive') {
        if (data.symptom && data.symptom.includes('إسهال')) {
            recommendedDrug = drugsDatabase.digestive.find(d => d.id === 20); // ديافورييل
        } else if (data.symptom && data.symptom.includes('قولون')) {
            recommendedDrug = drugsDatabase.digestive.find(d => d.id === 22); // كولونيوم
        } else {
            recommendedDrug = drugsDatabase.digestive.find(d => d.id === 16); // إيزوستوم
        }
    } else if (data.drugType === 'skin') {
        if (data.symptom && data.symptom.includes('صدفية')) {
            recommendedDrug = drugsDatabase.skin.find(d => d.id === 35); // ايلوكون
        } else if (data.symptom && data.symptom.includes('فطري')) {
            recommendedDrug = drugsDatabase.skin.find(d => d.id === 45); // لوتريديرم
        } else {
            recommendedDrug = drugsDatabase.skin.find(d => d.id === 37); // بروفيتا
        }
    }
    
    // عرض الدواء الموصى به
    const recommendedDiv = document.getElementById('recommendedDrug');
    if (recommendedDrug) {
        recommendedDiv.innerHTML = `
            <h3>الدواء الموصى به لك:</h3>
            <div class="drug-item">
                <div class="drug-header">
                    <div class="drug-icon">
                        <i class="fas ${recommendedDrug.icon}"></i>
                    </div>
                </div>
                <h3 class="drug-name">${recommendedDrug.name}</h3>
                <p class="drug-english-name">${recommendedDrug.englishName}</p>
                <span class="drug-type">${recommendedDrug.type}</span>
                <div class="drug-price">${recommendedDrug.price}</div>
                <p class="drug-purpose">${recommendedDrug.purpose}</p>
                <div class="drug-footer">
                    <button class="btn btn-primary" onclick="showDrugDetail(${recommendedDrug.id})">عرض التفاصيل</button>
                </div>
            </div>
            <p style="margin-top: 20px; font-style: italic; color: var(--gray);">مع تمنياتي لك بالشفاء العاجل</p>
        `;
        recommendedDiv.style.display = 'block';
    } else {
        recommendedDiv.innerHTML = `
            <p>عذراً، لم نتمكن من العثور على دواء مناسب بناءً على إجاباتك. يرجى استشارة الطبيب.</p>
        `;
        recommendedDiv.style.display = 'block';
    }
}

function updateSymptoms() {
    const drugType = document.getElementById('drugType').value;
    const symptomSelect = document.getElementById('symptom');
    
    // تفريغ القائمة
    symptomSelect.innerHTML = '<option value="">اختر العرض</option>';
    
    // إضافة الأعراض حسب نوع الدواء
    if (drugType === 'painkiller') {
        const symptoms = ['صداع', 'آلام عضلية', 'آلام المفاصل', 'حمى', 'آلام الدورة الشهرية', 'ألم الأسنان'];
        symptoms.forEach(symptom => {
            symptomSelect.innerHTML += `<option value="${symptom}">${symptom}</option>`;
        });
    } else if (drugType === 'digestive') {
        const symptoms = ['حموضة', 'إسهال', 'إمساك', 'انتفاخ', 'آلام المعدة', 'قولون عصبي'];
        symptoms.forEach(symptom => {
            symptomSelect.innerHTML += `<option value="${symptom}">${symptom}</option>`;
        });
    } else if (drugType === 'skin') {
        const symptoms = ['حكة', 'طفح جلدي', 'صدفية', 'أكزيما', 'فطريات', 'حب الشباب'];
        symptoms.forEach(symptom => {
            symptomSelect.innerHTML += `<option value="${symptom}">${symptom}</option>`;
        });
    }
}

// ====== وظائف المفضلة ======
function toggleFavorite(drugId) {
    const index = favorites.indexOf(drugId);
    
    if (index === -1) {
        favorites.push(drugId);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesBadge();
    
    // تحديث واجهة المستخدم
    if (currentPage === 'drugDetail') {
        showDrugDetail(drugId);
    } else if (currentPage === 'drugs') {
        // إعادة تحميل الصفحة الحالية
        const currentCategory = document.getElementById('categoryTitle').textContent;
        if (currentCategory.includes('نتائج البحث')) {
            searchDrug();
        } else if (currentCategory.includes('المسكنة')) {
            showDrugs('painkiller');
        } else if (currentCategory.includes('الهضمية')) {
            showDrugs('digestive');
        } else if (currentCategory.includes('الجلدية')) {
            showDrugs('skin');
        }
    } else if (currentPage === 'favorites') {
        loadFavorites();
    }
}

function updateFavoritesBadge() {
    const badge = document.getElementById('favoritesBadge');
    
    if (favorites.length > 0) {
        badge.style.display = 'block';
        badge.textContent = favorites.length;
    } else {
        badge.style.display = 'none';
    }
}

function loadFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    favoritesGrid.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-favorites">
                <i class="fas fa-heart"></i>
                <h3>لا توجد أدوية مفضلة</h3>
                <p>قم بإضافة الأدوية إلى المفضلة لعرضها هنا</p>
            </div>
        `;
        return;
    }
    
    // البحث عن الأدوية المفضلة وعرضها
    let favoriteDrugs = [];
    for (const category in drugsDatabase) {
        const drugs = drugsDatabase[category].filter(drug => favorites.includes(drug.id));
        favoriteDrugs = favoriteDrugs.concat(drugs);
    }
    
    favoriteDrugs.forEach(drug => {
        const drugElement = createDrugElement(drug);
        favoritesGrid.appendChild(drugElement);
    });
}

// ====== وظائف المشاركة والطباعة ======
function shareDrug(drugId) {
    // البحث عن الدواء
    let drug = null;
    for (const category in drugsDatabase) {
        const found = drugsDatabase[category].find(d => d.id === drugId);
        if (found) {
            drug = found;
            break;
        }
    }
    
    if (!drug) return;
    
    // إنشاء نص المشاركة
    const shareText = `دواء: ${drug.name} (${drug.englishName})\nالاستخدام: ${drug.purpose}\nالسعر: ${drug.price}\n\nمشاركة من تطبيق عالم الأدويّة – الصيدليّة الأفتراضيّة`;
    
    // محاولة المشاركة
    if (navigator.share) {
        navigator.share({
            title: drug.name,
            text: shareText
        }).catch(err => console.log('خطأ في المشاركة:', err));
    } else {
        // نسخ النص إلى الحافظة
        navigator.clipboard.writeText(shareText).then(() => {
            alert('تم نسخ معلومات الدواء إلى الحافظة');
        });
    }
}

function printDrug(drugId) {
    // البحث عن الدواء
    let drug = null;
    for (const category in drugsDatabase) {
        const found = drugsDatabase[category].find(d => d.id === drugId);
        if (found) {
            drug = found;
            break;
        }
    }
    
    if (!drug) return;
    
    // إنشاء محتوى الطباعة
    const printContent = `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
            <meta charset="UTF-8">
            <title>${drug.name} - بطاقة دوائية</title>
            <style>
                body {
                    font-family: 'Tahoma', sans-serif;
                    direction: rtl;
                    padding: 20px;
                    line-height: 1.6;
                }
                .header {
                    text-align: center;
                    border-bottom: 2px solid #3498db;
                    padding-bottom: 10px;
                    margin-bottom: 20px;
                }
                .drug-info {
                    margin-bottom: 20px;
                }
                .info-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
                .info-table th, .info-table td {
                    border: 1px solid #ddd;
                    padding: 8px;
                    text-align: right;
                }
                .info-table th {
                    background-color: #f2f2f2;
                }
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    font-style: italic;
                    color: #666;
                }
                @media print {
                    body { padding: 10px; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${drug.name}</h1>
                <h2>${drug.englishName}</h2>
            </div>
            
            <div class="drug-info">
                <table class="info-table">
                    <tr>
                        <th>الشكل الصيدلاني</th>
                        <td>${drug.type}</td>
                    </tr>
                    <tr>
                        <th>السعر</th>
                        <td>${drug.price}</td>
                    </tr>
                    <tr>
                        <th>الاستطباب الرئيسي</th>
                        <td>${drug.purpose}</td>
                    </tr>
                </table>
                
                <h3>التركيب:</h3>
                <p>${drug.details.composition}</p>
                
                <h3>الجرعة:</h3>
                <p>${drug.details.dosage}</p>
                
                <h3>طريقة الاستعمال:</h3>
                <p>${drug.details.usage}</p>
                
                ${drug.details.instructions ? `
                    <h3>التعليمات:</h3>
                    <p>${drug.details.instructions}</p>
                ` : ''}
                
                ${drug.details.notes ? `
                    <h3>ملاحظات:</h3>
                    <p>${drug.details.notes}</p>
                ` : ''}
            </div>
            
            <div class="footer">
                <p>صممت هذه البطاقة بواسطة الصيدلانيّة يولا العبدالله</p>
                <p>عالم الأدويّة – الصيدليّة الأفتراضيّة</p>
            </div>
        </body>
        </html>
    `;
    
    // فتح نافذة جديدة للطباعة
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}

// ====== وظائف الحساب ======
function loadAccountData() {
    if (!currentUser) return;
    
    document.getElementById('accountName').value = currentUser.name;
    document.getElementById('accountProfession').value = currentUser.profession;
    document.getElementById('accountAge').value = currentUser.age || '';
    
    if (currentUser.gender) {
        document.querySelector(`input[name="accountGender"][value="${currentUser.gender}"]`).checked = true;
    }
    
    if (currentUser.profession === 'طالب صيدلة') {
        document.getElementById('yearGroup').style.display = 'block';
        document.getElementById('collegeYear').value = currentUser.collegeYear || '';
    }
}

function handleProfessionChange() {
    const profession = document.getElementById('accountProfession').value;
    const yearGroup = document.getElementById('yearGroup');
    
    if (profession === 'طالب صيدلة') {
        yearGroup.style.display = 'block';
    } else {
        yearGroup.style.display = 'none';
    }
}

function handleAccountUpdate(e) {
    e.preventDefault();
    
    currentUser.name = document.getElementById('accountName').value;
    currentUser.profession = document.getElementById('accountProfession').value;
    currentUser.age = document.getElementById('accountAge').value;
    currentUser.gender = document.querySelector('input[name="accountGender"]:checked')?.value || '';
    
    if (currentUser.profession === 'طالب صيدلة') {
        currentUser.collegeYear = document.getElementById('collegeYear').value;
    }
    
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    showUser();
    updateSidebarUser();
    alert('تم تحديث معلوماتك بنجاح');
}

// ====== وظائف الوضع الليلي ======
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (isDarkMode) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ====== وظائف القائمة الجانبية ======
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
    
    // تحديث معلومات المستخدم في القائمة عند فتحها
    if (sidebar.classList.contains('active') && currentUser) {
        updateSidebarUser();
    }
}

function updateSidebarUser() {
    if (!currentUser) return;
    
    const sidebarUser = document.getElementById('sidebarUser');
    const sidebarUserName = document.getElementById('sidebarUserName');
    const sidebarUserProfession = document.getElementById('sidebarUserProfession');
    
    sidebarUser.style.display = 'block';
    sidebarUserName.textContent = currentUser.name;
    sidebarUserProfession.textContent = currentUser.profession;
}

function updateSidebarActive(pageId) {
    // إزالة الكلاس النشط من جميع العناصر
    document.querySelectorAll('.menu-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // إضافة الكلاس النشط للعنصر الحالي
    let activeLink = null;
    if (pageId === 'drugs') {
        // إذا كانت صفحة الأدوية، ابحث عن الرابط المناسب حسب الفئة
        activeLink = document.querySelector(`.menu-link[onclick*="${currentCategory}"]`);
    } else {
        activeLink = document.querySelector(`.menu-link[data-page="${pageId}"]`);
    }
    
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// ====== وظيفة تسجيل الخروج ======
function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        // مسح البيانات
        sessionStorage.removeItem('currentUser');
        currentUser = null;
        pageHistory = [];
        
        // إخفاء معلومات المستخدم
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('sidebarUser').style.display = 'none';
        
        // العودة لصفحة تسجيل الدخول
        showPage('login');
    }
}