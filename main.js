// Language toggle: default Arabic, persisted in localStorage.
(() => {
  const root = document.documentElement;
  const body = document.body;
  const btn = document.getElementById('lang-toggle');
  const saved = localStorage.getItem('muwatin-lang');

  const apply = (lang) => {
    body.dataset.lang = lang;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    btn.textContent = lang === 'ar' ? 'EN' : 'ع';
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  };

  // A shared link carries the language it was shared in (?lang=en); it wins over the saved choice for this visit
  const fromLink = new URLSearchParams(location.search).get('lang');
  apply(fromLink === 'en' || fromLink === 'ar' ? fromLink : saved === 'en' ? 'en' : 'ar');

  btn.addEventListener('click', () => {
    const next = body.dataset.lang === 'ar' ? 'en' : 'ar';
    apply(next);
    localStorage.setItem('muwatin-lang', next);
    // The reader chose a language: drop the one the link came with, so a reload keeps their choice
    if (fromLink) history.replaceState(null, '', location.pathname + location.hash);
  });
})();

// Generic accordion: used by "read the full concept note" and the program days/sessions.
// Animates via grid-template-rows (0fr -> 1fr) instead of native <details>, so it can transition smoothly.
const initAccordions = (root = document) => {
  root.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    if (trigger.dataset.bound) return;
    trigger.dataset.bound = '1';
    trigger.addEventListener('click', () => {
      const sibling = trigger.nextElementSibling;
      // The activities wrap their trigger in an <h3> for the heading outline, so the panel is the
      // heading's sibling, not the button's. Everywhere else the panel follows the button directly.
      const panel = sibling && sibling.classList.contains('accordion-panel')
        ? sibling
        : trigger.parentElement && trigger.parentElement.nextElementSibling;
      if (!panel) return;
      const open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('open', !open);
    });
  });
};

// Concept note: "Read more" under the opening paragraph opens the note, like the row above it
document.querySelectorAll('.concept-more').forEach((btn) => {
  btn.addEventListener('click', () => btn.parentElement.querySelector('.accordion-trigger').click());
});

// Papers, in programme order. Titles are given in both languages exactly as in the final programme
// (Programme AR/EN, final version of 24 Nov 2026); `gist` is the summary of the submitted abstract, in its original language (`lang`).
// Optional `abstract: { ar, en }` holds the full text in both languages (Full abstracts translated 261118; blank line
// between paragraphs); the popup shows the one in the page language instead of the gist.
const ABSTRACTS = [
  { id: 'grimm', name: 'Jannis Julien Grimm', lang: 'en',
    title: { ar: 'التضامن في ظروف مستحيلة: التضامن مع فلسطين في ألمانيا بين اللامبالاة العامة وقمع الدولة', en: 'Solidarity under impossible conditions: Palestine solidarity in Germany between public indifference and state repression' },
    gist: 'Mixed-methods study of Palestine solidarity protest in Germany, and how repression both enables alliances and strains them.',
    abstract: {
      ar: 'في ظل أي شروط يتيح التضامن نضالاً سياسياً مشتركاً بين فاعلين يتموضعون مواقع مختلفة؟ لماذا تواجه الاحتجاجات التضامنية مع فلسطين في ألمانيا حدوداً في قدرتها على استقطاب مشاركين جدد\n\n، رغم أن رغم أن عموم السكان ينظرون بإيجابية إلى المظالم التي تستند إليها هذه الاحتجاجات؟\n\nتفحص هذه المساهمة كيفية تشابك التعبئة ضد العنف الاستعماري في فلسطين مع الطعن في التواطؤ المؤسسي والإقصاء العنصري والنزعات السلطوية في ألمانيا. ولفحص شروط احتجاج التضامن في ألمانيا وحدوده، تجمع المساهمة نتائج مستمدة من تحليلات أصلية لأحداث الاحتجاج، والملاحظة الإثنوغرافية في أكثر من 100 فعالية احتجاجية، وعشرات المقابلات السردية، ومسحٍ للتعبئة الجماهيرية في برلين في أيلول/سبتمبر 2025، وشهادات طلابية جُمعت عبر جلسات استشارية وورشات حوارية بين عامي 2023 و2025. ومن خلال مفهمة التضامن عبر منطقيات مترابطة ثلاث، هي المناشدة والمساءلة والانتماء، يستكشف التحليل كيف يحافظ الفعل الجماعي على الحضور الفلسطيني والفاعلية السياسية الفلسطينية في ظل القمع. وتُظهر نتائج المسح تعبئةً تتجاوز منظمات التضامن القائمة، مقرونةً بالتزامات ديمقراطية وبانعدام الثقة في المؤسسات السياسية والأمنية. ويتتبّع البحث في الحرم الجامعي كيف تربط ممارسات الشرطة والرقابة والخذلان المؤسسي بين التضامن مع الفلسطينيين والصراعات حول الحرية الأكاديمية والاعتراف والحدود المشروعة للمعارضة. وتكشف هذه الديناميات إمكانات تشكيل نضال مشترك وحدوده في آن معاً؛ فالقمع قد يولّد تحالفات ومظالم مشتركة، لكنه قد يعزّز أيضاً الحدود الداخلية، والتفاوت في مستويات التعرض للمخاطر، وإنهاك الناشطين. ولذلك تُبرز المساهمة الشروط التنظيمية والعلائقية التي يدوم التضامن من خلالها: الدعم القانوني، والعون المتبادل، والحداد الجماعي، وممارسات الإصغاء المستدامة عبر الاختلاف. وتحاجج بأن الإمكانات التحررية للتضامن تقوم على ترجمة المعارضة المشتركة إلى بنى تحتية دائمة للمساءلة والرعاية، تُمكّن من الفعل الجماعي عبر مواقع غير متكافئة وتجارب متباينة.',
      en: 'Under what conditions does solidarity enable a common political struggle across differently situated actors? And why does Palestine solidarity protest in Germany meet recruitment limits even though its underlying grievances are viewed favorably by the general population? This contribution examines how mobilisation against colonial violence in Palestine becomes intertwined with contestation of institutional complicity, racialised exclusion and authoritarian tendencies in Germany. To examine the conditions and limits of solidarity protest in Germany, it synthesises findings from original protest event analyses, ethnographic observation at 100+ protest events, several dozen narrative interviews, a survey of Berlin’s September 2025 mass mobilisation, and student testimonies collected through consultation sessions and dialogue workshops between 2023 and 2025. Conceptualising solidarity through the interrelated logics of appeal, accountability and belonging, the analysis explores how collective action sustains Palestinian presence and political agency under conditions of repression. Survey findings demonstrate mobilisation beyond established solidarity organisations, alongside democratic commitments and distrust of political and security institutions. Campus research traces how policing, censorship and institutional abandonment connect solidarity with Palestinians to struggles over academic freedom, recognition and the legitimate boundaries of dissent. These dynamics reveal both the possibilities and the limits of constituting common struggle. Repression can generate alliances and shared grievances, but also reinforce internal boundaries, uneven exposure to risk and activist exhaustion. The contribution therefore foregrounds the organisational and relational conditions through which solidarity endures: legal support, mutual aid, collective mourning and sustained practices of listening across difference. It argues that solidarity’s emancipatory potential rests on translating shared opposition into durable infrastructures of accountability and care that enable collective action across unequal positions and divergent experiences.',
    } },
  { id: 'de-smet', name: 'Bram J. De Smet', lang: 'en',
    title: { ar: 'التصعيد الديكولونياليّ: كيف تتعلّم الحركات الرفضَ في ظلّ سياسات التهدئة', en: 'Decolonial Escalation: How Movements Learn to Refuse Under Pacification' },
    gist: 'Ethnographic study of Helsinki de-escalation volunteers, proposing "decolonial escalation" and hope as infrastructure for sustained refusal.',
    abstract: {
      ar: 'منذ تشرين الأول/أكتوبر 2023، ملأ التضامن مع فلسطين شوارع فنلندا أكثر من مئة مرة، فيما بقيت البنى التي تشير إليها بمنأى عن أي زعزعة تُذكر. فالمسيرات يُسمح بها لأنها قابلة للاحتواء. وهذا هو الشرط الذي ينبغي أن يبقى حاضراً عند الإجابة عن السؤال التالي: هل يبقى التضامن تعاطفاً مع الضحية، أم يغدو احتجاجاً على الظرف العالمي؟ تجيب الورقة عن هذا السؤال من الداخل، عبر بحث إثنوغرافي وإثنوغرافي ذاتي (auto-ethnographic) بين متطوعي "خفض التصعيد" الذين يتولّون حماية المظاهرات في هلسنكي، وتقترح مفهوم "التصعيد الديكولونيالي" (أي التصعيد في اتجاه نزع الاستعمار). فالعمل اليومي الحمائي والعلائقي الذي يؤديه هؤلاء المتطوعون يُساء فهمه بوصفه تهدئةً واحتواء، في حين أنه بيداغوجيا تبلور القدرة الجماعية على الرفض، وتعلّم مسؤوليةً عابرةً للحدود. أما سياسات التهدئة فتتقاسم معه التقنية ذاتها، ولا تختلف عنه إلا في اتجاه القدرة التي تُنتجها. وتُقرأ هنا وثيقة "خفض التصعيد" التي وضعتها الحركة بنفسها وتواصل مراجعتها باستمرار، بوصفها نظريةً ومنهاجاً كتبته حركةٌ لنفسها، لا بوصفها بياناتٍ تخضع للترميز؛ ففي مواجهة نزعة استخراجية تنقّب في الحراكات بحثاً عن مادة إمبريقية بينما تنكر قدرتها النظرية، يُتعامل مع الناشطين بوصفهم منظّرين لممارستهم. وحين يُفهم الأمل بوصفه بنيةً تحتية للعمل السياسي لا تفاؤلاً، تغدو القدرة المستدامة التي تنتجها هذه البيداغوجيا شرطاً مسبقاً لا نقطةَ نهاية. فالأمل يُديم الفعل كي يُعيد توجيهه: نحو اتساع المشاركة وديمومتها، واللاتعاون المستدام، والبناء الاستباقي الذي يجسّد في الحاضر ملامح البديل المنشود، وهو ما لا يستطيع نظامٌ قائم على الاحتواء أن يهضمه بسهولة. إن تضامناً لا يُديم سوى الفعل القابل للاحتواء لم يفِ بعد بما يدين به لأولئك الذين يُقدَّم باسمهم.',
      en: 'Since October 2023, Palestine solidarity in Finland has filled the streets more than a hundred times, and the structures it names continue largely undisturbed. The marches are permitted because they can be absorbed. This is the condition under which the question has to be answered: whether solidarity remains sympathy with a victim, or becomes protest against the global condition. The paper answers it from within, through ethnographic and auto-ethnographic research among the de-escalation volunteers who protect demonstrations in Helsinki, and proposes decolonial escalation. The protective, relational everyday work these volunteers perform is misread as calming and containment; it is a pedagogy that builds the collective capacity to refuse and teaches a responsibility that crosses borders. Pacification shares its technique and differs only in the direction of the capacity produced. The movement\'s own continuously revised de-escalation document is read here as theory and as a curriculum a movement has written for itself, not as data to be coded: against an extractivism that mines movements for empirical content while denying their theoretical capacity, activists are treated as theorists of their own practice. With hope understood as infrastructure rather than optimism, the sustained capacity this pedagogy produces becomes a precondition and not an endpoint. Hope sustains in order to redirect, toward the breadth and durability of participation, sustained non-cooperation and prefigurative building that an absorptive order cannot easily metabolise. A solidarity that sustains only absorbable action has not yet discharged what it owes to those in whose name it is offered.',
    } },
  { id: 'jaaba', name: 'ياسمين الجعبة', lang: 'ar',
    title: { ar: 'التشكّل التاريخيّ والتحوّلات المفهوميّة للتضامن', en: 'Historical Formation and Conceptual Transformations of Solidarity' },
    gist: 'تتتبع محطات تشكل مفهوم التضامن تاريخياً، وكيف تحول إلى كلمة طنانة تتسع لمعانٍ متعددة ومتناقضة أحياناً.',
    abstract: {
      ar: 'تقدم هذه الورقة لمحة عامة عن رحلة حياة مفهوم التضامن، وذلك من خلال الوقوف عند عدد من محطات التشكل التاريخي والمفهومي للمصطلح. فعلى الرغم من سرعة وسهولة انضواء مختلف الأعمال الرافضة لحرب الإبادة الجماعية على قطاع غزة، جمعية كانت أم فردية، في الحيز العام أم الخاص، تحت شعار التضامن، إلا أن محاولة تحديد المعالم الدقيقة للمفهوم تفتقر لذات السهولة والسرعة. فقد أصبح مفهوم التضامن، كما هو الحال مع معظم الكلمات التي تسبح في فضاء خطاب التنمية (والتنمية المستدامة)، أحدث المصطلحات الرائجة. إذ إن الاستعمال اللغوي الواسع للمفهوم - التضامن المناخي، والتضامن مع ضحايا الكوارث الطبيعية، والتضامن مع النضال النسوي، والتضامن مع نضال السود، والتضامن مع الحراك المثلي، والتضامن مع الفقراء، والتضامن مع قطاع غزة – يزيد من مقدار ضبابيته المفهومية، ويصب لصالح ثقل الكفة التي تساوي المفهوم مع مرادفات أخرى، مثل التعاطف والمناصرة والعمل الخيري.\n\nلذلك، تسعى هذه الورقة إلى تحديد الأسس التي يقوم عليها المفهوم، كما رسخها التشكل التاريخي في محطات مختلفة، من أجل فهم مدى وتبعات التحول المفهومي الذي طرأ عليه في شكله المعاصر، خاصة عند دخوله لفضاء خطاب العمل الإنساني، وفي سياق التقدم الساحق لأشكال النجاة الفردية في الحقبة النيوليبرالية المعولمة. وختاماً، تطرح الورقة تساؤلاً عن آفاق التشكل المفاهيمي لمصطلح التضامن في السياق الفلسطيني والعالمي الراهن.',
      en: 'This paper provides an overview of the historical development of the concept of "solidarity", by examining key milestones in its historical and conceptual formation. While various efforts opposing the genocidal war on the Gaza Strip—whether collective or individual, in the public or private sphere—are readily grouped under the banner of "solidarity," defining the precise contours of the concept proves far more elusive. Like many terms circulating within the discourse of development (and sustainable development), "solidarity" has become the latest buzzword. Its broad linguistic application—ranging from climate solidarity, to solidarity with victims of natural disasters, to solidarity with feminist struggles, the Black struggle, the LGBTQ+ movement, the poor, and the Gaza Strip—further deepens its conceptual ambiguity. This reinforces an interpretation that equates solidarity with terms such as empathy, advocacy, or charity.\n\nConsequently, this paper seeks to identify the foundational building blocks of the concept—as established through its historical evolution at various junctures—to better understand the scope and implications of the conceptual shifts it has undergone in its contemporary form. This is particularly relevant as the term enters the realm of humanitarian discourse, amidst the overwhelming rise of individualistic survival strategies in the era of globalized neoliberalism. Finally, the paper raises a question regarding the conceptual horizons of solidarity that are made possible within the current Palestinian and global contexts.',
    } },
  { id: 'kumar', name: 'Santosh Kumar', lang: 'en',
    title: { ar: 'من الاستغلال الاستعماريّ إلى التضامن العالميّ: الطبقة والاستعمار والمقاومة في أدب ما بعد الاستعمار في الهند وفلسطين', en: 'From Colonial Exploitation to Global Solidarity: Class, Colonialism, and Resistance in Postcolonial Literature from India and Palestine' },
    gist: 'Reads Indian and Palestinian postcolonial literature side by side to ask how sympathy becomes shared, class-grounded struggle.',
    abstract: {
      ar: 'يُظهر أدب ما بعد الاستعمار والأدب المناهض للاستعمار في الهند وفلسطين أن الهيمنة الاستعمارية لا يمكن فصلها عن الطبقة والملكية والعمل ونزع الملكية. وتسأل هذه الورقة كيف يشكّل الاستعمار الطبقةَ والحياةَ اليومية، وكيف تدرك الجماعات المضطهَدة البنى المشتركة للهيمنة.\n\nومن خلال قراءة مقارنة تجمع بين روايتَي مُلك راج آناند "المنبوذ" و"الحمّال" (Coolie)، وقصة ماهاسويتا ديفي "دروبادي" وروايتها "تشوتي موندا وسهمه"، ورواية إميل حبيبي "الوقائع الغريبة في اختفاء سعيد أبي النحس المتشائل"، ورواية سحر خليفة "الصبار". فمن جهة، يسلّط آناند وحبيبي الضوء على استغلال العمال في ظل الرأسمالية الاستعمارية، ومن جهة أخرى، تتتبّع ديفي وخليفة سلبَ الناس أرضهم، وعنفَ الدولة، والمقاومة. فضلاً عن ذلك، يُظهر حبيبي وآناند كيف تشكّل السلطة الاستعمارية بنية الطائفة-الطبقة والهوية في الحياة الفلسطينية والهندية على التوالي.\n\nتضع هذه الأعمال العمالَ والفلاحين واللاجئين والمجتمعات المهجّرة والذوات المهمّشة في المركز. وهي تحوّل تجارب الاستغلال الاستعماري إلى سرديات مقاومة جماعية، لكنها تكشف في الوقت ذاته كيف تعيد السلطة الاستعمارية تشكيل الأرض والعلاقات الاجتماعية.\n\nتطرح التعبئة العالمية من أجل فلسطين سؤالاً: كيف يمكن للتعاطف أن يتحوّل إلى نضال مشترك؟ إذ لا يمكن للتضامن أن يقوم على المعاناة المشتركة وحدها، بل يحتاج إلى مصالح مشتركة، ووعي سياسي، وفعل جماعي. وتحاجج هذه الورقة بأن النضالات المتمايزة تاريخياً يمكن أن تتشارك لغةً سياسية للتضامن، ولكن فقط من خلال الالتفات إلى الطبقة والمصالح المادية. كما تختبر الورقة المواضع التي تخفق فيها المقارنة.\n\nلا تتطابق التجربتان في البلدين، غير أن كليهما يُظهر كيف يعيد الحكم الاستعماري هيكلة الأرض والعمل. ويربط أدبهما النضالات المحلية ببنى أوسع للهيمنة. ومن شأن قراءة هذه الأعمال معاً أن تكشف هذه الروابط، التي تساعد على تخيّل تضامن عالمي قائم على المصالح المشتركة، لا على الألم المشترك وحده.',
      en: 'Postcolonial and anticolonial literature from India and Palestine shows that colonial domination cannot be separated from class, property, labour and dispossession. This paper asks how colonialism shapes class and everyday life, and how oppressed communities recognise shared structures of domination.\n\nTogether reading Mulk Raj Anand\'s Untouchable and Coolie, Mahasweta Devi\'s "Draupadi" and Chotti Munda and His Arrow, Emile Habibi\'s The Secret Life of Saeed the Pessoptimist, and Sahar Khalifeh\'s Wild Thorns. Anand and Habibi highlight labour exploitation under colonial capitalism, on the one hand. Devi and Khalifeh, on the other hand, trace people\'s dispossession, state violence, and resistance. Additionally, Habibi and Anand show how colonial power shapes caste-class and identity in Palestinian and Indian life, respectively.\n\nThese works keep workers, peasants, refugees, displaced communities and marginalised subjects in the centre. They turn experiences of colonial exploitation into narratives of collective resistance, yet they reveal how colonial power reshapes land and social relations.\n\nGlobal mobilisation for Palestine raises a question: how can sympathy become a shared struggle? Solidarity cannot rest on shared suffering alone. It needs shared interests, political consciousness and collective action. This paper argues that historically distinct struggles can share a political language of solidarity, but only by attending to class and material interests. It also tests where comparison fails.\n\nBoth countries are not identical. Yet both show colonial rule restructuring land and labour. Their literature connects local struggles to wider structures of domination. Reading both works can reveal these connections, which help to imagine global solidarity grounded in shared interests rather than shared pain alone.',
    } },
  { id: 'saadi', name: 'Sardar Saadi', lang: 'en',
    title: { ar: 'التضامن من القاعدة: النضالات الكرديّة والفلسطينيّة وسياسات التحرّر', en: 'Solidarity from Below: Kurdish and Palestinian Struggles and the Politics of Liberation' },
    gist: 'Draws on Kurdish and Palestinian experiences to argue for solidarity grounded in mutual recognition rather than shared victimhood alone.',
    abstract: {
      ar: 'ماذا يعني بناء تضامن يتجاوز تعبيرات التعاطف، والحدود القومية، والتحالفات الجيوسياسية؟ استناداً إلى تجارب المقاومة الكردية والفلسطينية، يستكشف هذا العرض التضامن من القاعدة بوصفه ممارسة سياسية متجذرة في التنظيم الشعبي، والنضالات المشتركة، والتطلعات الجمعية نحو التحرر. كما يبحث العرض في إمكانيات وتناقضات بناء التضامن عبر تواريخ مختلفة من الاضطهاد، داعياً إلى أشكال من التضامن السياسي التي لا تقوم، فحسب، على المظلومية المشتركة، بل على الاعتراف المتبادل، والعمل الجمعي، وبناء مستقبل تحرري.',
      en: 'What does it mean to build solidarity beyond expressions of sympathy, national boundaries, and geopolitical alliances? Drawing on Kurdish and Palestinian experiences of resistance, this presentation explores solidarity from below as a political practice rooted in grassroots organizing, shared struggles, and collective aspirations for liberation. It examines both the possibilities and contradictions of building solidarity across different histories of oppression, arguing for forms of political solidarity grounded not simply in shared victimhood, but in mutual recognition, collective action, and the creation of emancipatory futures.',
    } },
  { id: 'hindi-arqawi-sadeq', name: 'Yara Al Hindi, Bayan M. Arqawi, and Tareq Sadeq', authors: ['Yara Al Hindi', 'Bayan M. Arqawi', 'Tareq Sadeq'], lang: 'en',
    title: { ar: 'عمالقة الذكاء الاصطناعيّ وإبادة غزّة', en: 'AI giants and the Annihilation of Gaza' },
    gist: 'Traces the contracts, ownership, and political ties of major AI companies to the Israeli military during the annihilation of Gaza.',
    abstract: {
      ar: 'تكشف عملية الإبادة التي تشنها إسرائيل في قطاع غزة عن شبكة عالمية من المصالح الاقتصادية والتكنولوجية، مما يتيح توسيع مفهوم مناهضة الحرب؛ إذ لم يعد الأمر يقتصر على مجرد الاعتراض على الاستخدام العسكري للتكنولوجيا، بل امتد ليشمل التدقيق في علاقات الملكية والاستثمار والتعاقد التي تشكل ركيزة لهذا الاستخدام. تسلط هذه الورقة الضوء على الدور الاقتصادي والسياسي الفاعل الذي تلعبه كبرى شركات الذكاء الاصطناعي في عملية الإبادة الإسرائيلية في غزة؛ حيث تحدد الشركات المرتبطة بعقود مع الحكومة الإسرائيلية أو شركات صناعة الأسلحة، وتوثق هذه العقود وتقدر قيمتها الاقتصادية، كما تبحث في هياكل ملكيتها ومصادر رأس مالها، وتتتبع أداء أسهمها وعوائدها المالية وأرباحها خلال فترة الإبادة، فضلاً عن علاقاتها السياسية وارتباطاتها بشخصيات سياسية نافذة. من خلال تتبع هذه العلاقات الاقتصادية والسياسية، تسعى الورقة إلى فهم كيف تتقاطع المصالح الاقتصادية الخاصة مع القوة العسكرية والاقتصاد السياسي لعملية الإبادة في غزة وكيف يمكن لهذا التشابك أن يسهم في تعزيز شمولية واستدامة حركات المناهضة وتوسيع نطاقها.',
      en: 'The Israeli annihilation of Gaza reveals a global network of economic and technological interests that transcends the boundaries of any single state—thereby allowing the concept of opposing war to expand from merely objecting to the military use of technology to scrutinising the relations of ownership, investment, and contracting that underpin such use. This paper points to the economic and political agency of major AI companies in the Israeli annihilation of Gaza. It identifies companies involved in contracts with the Israeli government or defence companies, documents the contracts and estimates their economic value, investigates their ownership structure and sources of capital, tracks their stock price performance, financial returns and profits during the annihilation, alongside their political connections and association with influential political figures in the US. By tracing these economic and political relationships, the paper seeks to understand how private economic interests intersect with military power and the political economy of the annihilation in Gaza and how highlighting these entanglements can foster sustained global anti-war movements and collective action.',
    } },
  { id: 'ayoub', name: 'حسن ايوب', lang: 'ar',
    title: { ar: 'التضامن مع فلسطين: عندما ترتدّ أدوات القمع الاستعماريّ داخلياً', en: 'Solidarity with Palestine: When the Tools of Colonial Repression Turn Inward' },
    gist: 'يفحص كيف تستخدم حكومات غربية أدوات قمع استعمارية تاريخياً ضد حركات التضامن مع فلسطين داخل مجتمعاتها نفسها.',
    abstract: {
      ar: 'على مدار السنوات الثلاث الماضية التي شهدت، ولا تزال، حرب الإبادة في قطاع غزة، وحملات التطهير العرقي والتوسع الاستعماري في الضفة الغربية، تستمر في مختلف دول العالم وعلى نطاق واسع حملات الاحتجاج والتظاهر، وفعاليات التضامن الأممي مع الشعب الفلسطيني. وتعكس حالة التضامن المتنامي مع المسألة الفلسطينية، في بعدها الفكري (مثلما تشير العديد من الدراسات والمتابعات البحثية) حضوراً واضحاً لنزعة جذرية مناهضة للاستعمار والإمبريالية، تظهر من الشعارات والهتافات وسواها من أشكال التعبير التي رافقت غالبية هذه الاحتجاجات والفعاليات، وبخاصة في نطاق الاعتصامات الطلابية في الجامعات الغربية.\n\nإن حركات الاحتجاج المتضامنة مع الشعب الفلسطيني في استمراريتها باتت تعبر عن حالة أعمق من التعبير عن السخط على الإبادة الجماعية، نحو مواجهة النظام العالمي الذي مكن ولا زال يمكن "إسرائيل" من الاستمرار في سياساتها الإجرامية بحق الشعب الفلسطيني. وهو ما يشير إلى إمكانية تحول هذه الاحتجاجات وحركات التضامن إلى تيارات اجتماعية وسياسية لها سمة الدوام، ومن ثم زيادة قدرتها على رفع كلفة استمرار التواطؤ مع وتمكين "إسرائيل". ولعل مثل هذه المؤشرات هي ما دفعت، ولا تزال، حكومات الدول الغربية (الولايات المتحدة الأمريكية، بريطانيا، ألمانيا، وفرنسا على وجه الخصوص) إلى اللجوء لأدوات واستراتيجيات القمع وتكميم الأفواه ضد تلك الاحتجاجات وفعاليات التضامن.\n\nوأبعد من مجرد التنصل من المبادئ المرتبطة بالديموقراطيات الليبرالية (الحريات السياسية والمدنية والفردية)، بل والانقلاب عليها لصالح أيديولوجيا ومصالح النخب السياسية وعلاقاتها المتشعبة مع "إسرائيل"، ودفاعها المستميت عن منظومة القوة والنفوذ العالمي وتحالفاته التي تقع "إسرائيل" في قلبها، فإن مظاهر وأدوات، وأشكال القمع التي تمارس بحق قوى الاحتجاج تشير إلى أن عصر الاستعمار الجديد (بصفته استمراراً عبر الزمان والمكان) يعيد إنتاج ذات علاقات القوة والهيمنة التي سادت عصر الاستعمار والإمبريالية العالمية في القرنين الثامن عشر والتاسع عشر.\n\nتبحث هذه الورقة في أشكال وأدوات ومنهجيات الدول الغربية في قمع حركات الاحتجاج المتضامنة مع الشعب الفلسطيني، والتي تشير إلى الاستخدام الممنهج لذات الأدوات التي ارتبطت تاريخياً بقمع القوى الاستعمارية للشعوب الخاضعة لها، ما يعزز صدقية الفرضية القائلة بأن حركة التضامن مع الشعب الفلسطيني باتت تمثل حالة من الانتفاضة العالمية ضد نظام الهيمنة الاستعمارية الجديدة. ثمة نمطية تكشف عنها عمليات القمع والملاحقة وتشير إلى اتفاق ضمني بين حكومات هذه الدول على عدم السماح بتعمق واستمرار هذه الاحتجاجات وتحولها إلى التغيير البنيوي للنظام العالمي.',
      en: 'Over the past three years— a period marked by an ongoing genocidal war in the Gaza Strip, as well as campaigns of ethnic cleansing and colonial expansion in the West Bank—protests, demonstrations, and acts of internationalist solidarity with the Palestinian people have persisted on a global scale. As many studies and research reports indicate, this growing solidarity with the Palestinian cause reflects a clear expression of a radical anti-colonial and anti-imperialist sentiment. This is evident in the slogans, chants, and other forms of expression that have accompanied these protests, most notably within the student encampments at Western universities.\n\nThe continuity of these protest movements, in solidarity with Palestine, suggests that they have evolved beyond mere expressions of outrage against genocide; they are increasingly confronting the global order that has enabled —and continues to enable— Israel to persist in its criminal policies against the Palestinian people. This points to the potential for these protests and solidarity movements to develop into enduring social and political currents, thereby increasing the cost of continued complicity with, and enablement of, “Israel”. It is precisely these indicators which have prompted Western governments (the United States, the United Kingdom, Germany, and, especially, France) to employ various tools and strategies of repression and censorship against these protests and acts of solidarity.\n\nBeyond merely disavowing the principles associated with liberal democracies (political, civil, and individual freedoms(, but also actively turning against them to serve the ideologies and interests of political elites and their intricate ties to Israel, evident in their staunch defense of the global system of power, influence, and alliances at the heart of which Israel sits, the manifestations, tools, and forms of repression employed against protest forces indicate that the era of neocolonialism (as a phenomenon persisting across time and space) is reproducing the very same power and hegemonic relations that prevailed during the eighteenth and nineteenth centuries.\n\nThis paper examines the forms, tools, and methods employed by Western states to suppress protest movements in solidarity with the Palestinian people. It highlights a systematic use of tools historically associated with how colonial powers subjugated various peoples. This supports the argument that the solidarity movement with the Palestinian people has evolved into a global uprising against the system of neocolonial hegemony. The acts of repression and persecution reveal a pattern, pointing to a tacit agreement among the governments of these states to prevent these protests from deepening, persisting, or evolving into structural changes within the global order.',
    } },
  { id: 'vlachou', name: 'Stefania Vlachou', lang: 'en',
    title: { ar: 'من الزنازين والأنفاق إلى إعادة التفكير في حقوق الإنسان خارج الفخّ الليبراليّ', en: 'From the Prison Cells and the Tunnels to Rethinking Human Rights Beyond the Liberal Trap' },
    gist: 'Argues for a solidarity rooted in Amílcar Cabral’s "return to the source," treating resistance as primary and international law as contested terrain.',
    abstract: {
      ar: 'لقد بلغ المشروع الاستعماري اليوم لحظةً إباديةً في مسار تطوّره. وفي الوقت ذاته، يشنّ المحور الأمريكي-الإسرائيلي، بتواطؤ من وكلائه، هجوماً على القانون الدولي، وعلى المؤسسات الدولية، وعلى فكرة حقوق الإنسان ذاتها. وتحاجج الورقة بأن لحركة التضامن العالمية دوراً رئيسياً في تصوّر القانون الدولي أداةً للمقاومة لا أداةً في يد القوة الإمبريالية، غير أن ذلك لا يتحقق إلا بتبنّي مقاربة بنيوية متجذّرة في الواقع. فمفهوم أميلكار كابرال "العودة إلى المنبع" يدعو إلى العودة إلى الواقع المُعاش للناس على الأرض، والاعتراف بالمقاومة بوصفها القوة الأساسية، وبالتضامن بوصفه القوة التي تليها. ويخبرنا واقع الفلسطينيين واللبنانيين أن الرأسمالية المتأخرة قد دخلت طوراً جديداً من أطوار الاستخراج الرأسمالي، لم تعد فيه الحروب الاستعمارية أداةً لضمان الاستخراج، بل صارت هي ذاتها آليةً لإنتاج القيمة عبر قتل أجسادنا وجرحها. وتخبرنا الجماهير الشعبية حول العالم بأن ثمة استمرارية في الاستعمار (فلا وجود لـ"استعمار جديد")، وبأن الإبادة جزء مكوِّن في تطوّر الاستعمار الاستيطاني.\n\nوأرى تماثلاً بين خطابٍ يدّعي التعاطف بتشخيصه الوضع على أنه إبادة، بينما يحمّل المقاومة في الوقت ذاته مسؤولية الدمار ويعلن انتهاء صلاحيتها، وخطابٍ قانوني شكلي يلجأ إلى المنظومة القانونية الدولية وسيلةً لمعالجة الانتهاكات الإسرائيلية لحقوق الإنسان، تاركاً في الوقت نفسه المنطقَ البنيوي الاستعماري الذي يجعل الإبادة ممكنة بمنأى عن أي مساس. إن الضرورة التاريخية التي تفرضها الإبادة، والأصوات القادمة من الأنفاق والسجون، تستدعي تضامناً يعطي الأولوية للمقاومة، ويعترف بأن المعركة ضد البنى المشتركة هي معركةٌ مشتركة، وبأن بذور الهجوم الراهن وُلدت بالتزامن مع إنشاء النظام الإسرائيلي (في العام ذاته، 1948، الذي شهد فيه العالم اعتماد الإعلان العالمي لحقوق الإنسان واتفاقية منع جريمة الإبادة الجماعية والمعاقبة عليها)، وبأن القانون الدولي ليس ساحةً محايدة.',
      en: 'The colonial project has now reached a genocidal moment in its development. At the same time, an assault on international law, on the international institutions and on the very idea of human rights is also being perpetrated by the US-Israeli axis with the complicity of its proxies. The paper argues that the global solidarity movement has a major role in envisaging international law as a tool of resistance instead of an instrument of imperial power, but this can only be done by adopting a structural and rooted approach. Amílcar Cabral’s concept of “returning to the source,” calls for a return to the lived reality of the people on the ground, recognizing resistance as the primary force and solidarity as the force that follows. The reality of Palestinians and Lebanese tells us that late capitalism has entered a new phase of capitalist extraction in which colonial wars are no longer a tool to ensure extraction, but the mechanism for value production through the killing and wounding of our own bodies. The popular masses globally tell us that there is a continuity in colonialism (there is no “neo-colonialism”) and that genocide is a formative part in the development of settler colonialism.\n\nI see a parallel between a discourse that claims sympathy by diagnosing the situation as genocidal while simultaneously blaming the resistance for the destruction and declaring it obsolete and a legalistic discourse that turns to the international legal system as a means to address Israeli human rights violations, while leaving untouched the very structural, colonial logics that enable genocide. The historical exigency of the genocide and the voices from the tunnels and the prisons, demand a solidarity that prioritizes resistance, recognizes that the fight against the common structures is shared, that the seeds of the today assault were born in tandem with the creation of the Israeli regime (the same year -1948- that the world witnessed the adoption of the Universal Declaration of Human Rights and of the Genocide Convention) and that international law is not a neutral terrain.',
    } },
  { id: 'jarrar', name: 'خالدة جرار', lang: 'ar',
    title: { ar: 'مقاربات للنضال التحرّريّ: أشكال التضامن العالميّة في تجارب الأسْر', en: 'Approaches to Emancipatory Struggle: Global Forms of Solidarity in Experiences of Captivity' },
    gist: 'تقرأ تجربة الأسرى وإضراباتهم عن الطعام كعدسة لفهم تبادل أشكال النضال والتضامن العالمي بين المجتمعات المضطهدة.',
    abstract: {
      ar: 'تتناول الورقة مفهوم التضامن، أسسه وكيف يمكن أن يتحول الى أداة للتغيير، من خلال قراءة مقاربات لنضالات التحرر وأشكال التضامن العالمية في تجارب الأسر. والانخراط المشترك في حركات التحرر المناهضة للمشروع الاستعماري في فلسطين، ومشروع الهيمنة الرأسمالية في العالم، كجزء من مشروع تحرر أممي يسعى لتحقيق الحرية والعدالة والكرامة وتقرير المصير.\n\nوتفحص هذه الورقة سياق التضامن العالمي وتبادل أشكال النضال بين المجتمعات المضطهدة من خلال السجون وتاريخ الاحتجاجات داخلها عالمياً، وتحاجج أن هذه الأشكال من النضال تُظهر بعداً عالمياً يتعدى تشابه التجارب ويصل إلى تناقل الخبرات وتطوير وسائل نضالية مشتركة. وفي هذا السياق، تتطرق الورقة إلى الإضرابات عن الطعام التي خاضها متضامنون مع فلسطين خلال حرب الإبادة، تحديداً المتضامنون في المملكة المتحدة وفي سجون إسبانيا. وبذلك، تظهر الورقة أن هذا التاريخ الطويل من الاحتجاجات (والاضرابات عن الطعام) يُشكل عدسة لتحليل المقاربات التقاطعية لنضالات التحرر وأشكال التضامن العالمية.',
      en: 'The paper addresses the concept of solidarity, its foundations, and how it can become a tool for change, through a reading of approaches to emancipation struggles and global forms of solidarity in experiences of captivity, and of shared engagement in liberation movements opposing the colonial project in Palestine and the project of capitalist hegemony worldwide, as part of an internationalist liberation project that seeks freedom, justice, dignity, and self-determination.\n\nThe paper examines the context of global solidarity and the exchange of forms of struggle among oppressed communities through prisons and the history of protest within them worldwide. It argues that these forms of struggle reveal a global dimension that goes beyond the similarity of experiences to the transmission of knowledge and the development of shared means of struggle. In this context, the paper discusses the hunger strikes undertaken by people in solidarity with Palestine during the genocidal war, specifically solidarity activists in the United Kingdom and in Spanish prisons. In doing so, it shows that this long history of protest (and of hunger strikes) offers a lens for analysing intersectional approaches to liberation struggles and global forms of solidarity.',
    } },
  { id: 'allahham', name: 'Mohammad Allahham', lang: 'en',
    title: { ar: 'من هو "الشعب"؟ الإقصاء الجندريّ وتقرير المصير وحدود التضامن التحرّريّ مع فلسطين', en: 'Who Are "the People"? Gendered Exclusion, Self-Determination, and the Limits of Emancipatory Solidarity with Palestine' },
    gist: 'Examines how official nationalist discourse constructs "the people" as a masculine subject, using Nancy Fraser’s three dimensions of justice.',
    abstract: {
      ar: 'تواجه حركة التضامن العالمي مع فلسطين اليوم منظومةَ هيمنةٍ تشنّ حرب إبادة على الشعب الفلسطيني، وتستهدف بنى حياته الجماعية. وتحاجج هذه الورقة بأن قدرةَ "الشعب" على الوجود بوصفه جماعةً تحتضن جميع أفرادها، تشكل واحدة من أعمق ما تستهدفه هذه المنظومة. فعلى الصعيد الخارجي، يفتّت الاحتلال الجغرافيا الفلسطينية بين غزة والضفة الغربية والقدس، ويشتّت اللاجئين، ويحول دون قدرة المؤسسات على سنّ تشريعات منصفة جندرياً وإنفاذها، محوّلاً التزاماتٍ مثل اتفاقية سيداو (2014) إلى التزامات بلا تطبيق. أما على الصعيد الداخلي، وبالتفاعل مع ما سبق، فتفحص الورقة فرضية أن الخطاب الوطني الرسمي قد بنى "الشعب" بوصفه ذاتاً ذكورية (مسعد 1995): فبينما كانت النساء الفلسطينيات تاريخياً شريكات مركزيات في النضال الوطني، اختُزلت مكانتهن في الخطاب الرسمي في الإنجاب والإسناد، فيما يؤجّل منطق "المرحلتين" العدالةَ الجندرية باسم أولوية التحرر الوطني. إن التناقض بين مركزية النساء في الممارسة وهامشيتهن في الخطاب هو موضوع البحث، وليس دليلاً على غيابهن. واستناداً إلى أبعاد العدالة الثلاثة عند نانسي فريزر (1997، 2009)، أي إعادة التوزيع والاعتراف والتمثيل، تبيّن الورقة أن الإجابة عن هذا السؤال تعزّز المشروع الوطني وحركة التضامن العالمية معه، ولا تصرف الانتباه عنهما.',
      en: 'The global solidarity movement with Palestine today confronts a system of domination waging a war of annihilation against the Palestinian people and targeting the structures of their collective life. This paper argues that among the deepest targets of these structures is the capacity of "the people" to exist as a collective embracing all its members. Externally, the occupation fragments Palestinian geography between Gaza, the West Bank, and Jerusalem, disperses refugees, and prevents institutions from enacting and enforcing gender-equitable legislation, turning commitments such as CEDAW (2014) into obligations without implementation. Internally, and in interaction with this, the paper examines the hypothesis that official nationalist discourse has constructed "the people" as a masculine subject (Massad 1995): while Palestinian women have historically been central partners in the national struggle, their position within official discourse is reduced to reproduction and support, and the "two-stage" logic defers gender justice in the name of prioritising national liberation. The contradiction between women\'s centrality in practice and their marginality in discourse is the object of inquiry, not evidence of absence. Drawing on Nancy Fraser\'s (1997, 2009) three dimensions of justice, redistribution, recognition, and representation, the paper shows that answering this question strengthens rather than distracts from the national project and its global solidarity movement.',
    } },
  { id: 'husein', name: 'أسيل حسين', lang: 'ar',
    title: { ar: 'حركة التضامن مع فلسطين ومساءلة الشكل القانونيّ لحقوق الإنسان', en: 'The Palestine Solidarity Movement and the Questioning of the Legal Form of Human Rights' },
    gist: 'تقترح مؤشرين لتمييز التضامن التحرري عن التضامن الذي يعيد إنتاج علاقات الهيمنة داخل شبكاته نفسها.',
    abstract: {
      ar: 'تُرجع بعض المقاربات النقدية أزمة حقوق الإنسان إلى ابتعاد ممارساتها عن القواعد الشعبية، ومهننة العمل الحقوقي وتركّز الخبرة والمعرفة فيه لدى فئة من المختصين، وانفصالها عن الحركات الاجتماعية والشعبية، فضلاً عن تجريدها من طابعها السياسي. وبناءً على ذلك، تدعو هذه المقاربات إلى إعادة تسييس العمل الحقوقي، وربطه مجدداً بالحركات الشعبية، وبناء تحالفات عابرة للحدود. غير أن هذه الأطروحات تثير تساؤلاً يتجاوز مجرد كيفية تنفيذها: هل يمكن تفسير أزمة حقوق الإنسان بابتعاد الممارسة الحقوقية عن أفقها التحرري، أم أن ثمة إشكالية أعمق تتعلق بالشكل ذاته الذي تنتظم الحقوق من خلاله؟\n\nتُعد حركة التضامن العالمية مع فلسطين نموذجاً يمكن من خلاله فحص هذه المسألة؛ فقد ربطت تحركاتها واسعة النطاق بين النضال الفلسطيني ونضالات مجتمعات أخرى ضد الظلم والاستغلال والاستعمار، كما وسّعت حضور القضية الفلسطينية في النقاش العام، وأظهرت قدرتها على بناء أشكال من التعبئة والعمل الجماعي العابر للحدود. ومع ذلك، لا يزال جزء كبير من مطالب هذه الحركة موجهاً نحو مؤسسات دولية لا تجد قراراتها طريقها إلى التنفيذ، في حين يواجه المطالبون بإنفاذ القانون ملاحقات وقمعاً. وتكشف هذه المفارقة حدود الاعتماد على "الشرعية القانونية" كمسار لتحقيق التغيير السياسي.\n\nتبحث هذه الورقة في العلاقة بين أزمة حقوق الإنسان و"الشكل القانوني" ذاته. وتستعين بتحليل إيفغيني باشوكانس للشكل القانوني، من خلال بحث العلاقة بين الشكل القانوني، والذات القانونية، وعلاقات تبادل السلع، بالإضافة إلى دور الدولة في ضمان الشروط اللازمة لإعادة إنتاج هذه العلاقات. كما تتساءل الورقة عن الكيفية التي يمكن بها لهذا المنظور أن يساعد في فهم حدود اختزال الحقوق في مجرد مطالب تُوجّه إلى الدولة أو النظام الدولي، وكيف يمكن النظر إلى الحقوق، في المقابل، بوصفها علاقات اجتماعية تتشكل من خلال المشاركة والفعل الجماعي.',
      en: 'Some critical approaches trace the crisis of human rights to the detachment of human rights practices from grassroots movements, the professionalization of human rights work and the concentration of expertise and knowledge in the hands of a group of specialists and the separation of human rights work from social and popular movements, and, more broadly, the loss of their political character. Accordingly, these approaches call for the repoliticization of human rights work, its renewed connection with popular movements, and the building of transnational alliances. These proposals, however, raise a question that goes beyond how they might be implemented: can the crisis of human rights be explained by the distancing of human rights practice from its emancipatory horizon, or is there a deeper problem concerning the very form through which rights are constituted?\n\nThe global solidarity movement with Palestine offers a case through which to examine this question. Its large-scale mobilizations have connected the Palestinian struggle with the struggles of other societies against injustice, exploitation, and colonialism. They have also expanded the presence of the Palestinian cause in public debate and demonstrated the capacity to build forms of mobilization and collective action across borders. Nevertheless, a significant part of the movement’s demands continues to be directed towards international institutions whose decisions remain unimplemented, while those calling for the enforcement of the law face persecution and repression. This contradiction reveals the limits of relying on "legal legitimacy" as a pathway to political change.\n\nStarting from this problem, the paper examines the relationship between the crisis of human rights and the "legal form" itself. It draws on Evgeny Pashukanis’s analysis of the legal form to examine the relationship between the legal form, the legal subject, and relations of commodity exchange, as well as the role of the state in securing the conditions necessary for reproducing these relations. It also asks how this perspective might help us understand the limits of reducing rights to mere claims addressed to the state or the international system, and how rights might instead be understood as social relations constituted through participation and collective action.',
    } },
  { id: 'tawil', name: 'حياة الطويل وإسلام نصر', authors: ['حياة الطويل', 'إسلام نصر'], lang: 'ar',
    title: { ar: 'الحقّ في الصحّة بين الإبادة والسوق: نحو تضامن أمميّ قائم على المنفعة المشتركة وحقوق إنسان تحرّريّة', en: 'The Right to Health between Genocide and the Market: Towards International Solidarity based on Common Benefit and Emancipatory Human Rights' },
    gist: 'تجادل بأن تضامن العاملين الصحيين حول العالم مع زملائهم في غزة نموذج لتضامن قائم على مصلحة مشتركة لا إغاثة فقط.',
    abstract: {
      ar: 'كشفت حرب الإبادة على غزة عن الصورة القصوى لنزع الحق في الصحة، في ظل عجز منظومة حقوق الإنسان الدولية عن حمايته، وهذا النزع يتداخل مع النظام العالمي، ففي بلدان المتضامنين أنفسهم يُنتزع الحق ذاته بوسائل ناعمة منها الخصخصة، وتسليع الجسد، و"أمرضة" الحياة اليومية لخلق أسواق جديدة.\n\nتنطلق الورقة من أن التضامن مع فلسطين شكل احتجاجاً على الظرف العالمي برمّته، وتجادل بأن الحق في الصحة أحد أوضح تجليات "المنفعة المشتركة" التي تميّز التضامن عن التعاطف، فالمنطق الذي يجعل حياة الفلسطيني قابلة للإهدار هو، بدرجات وأدوات مختلفة، المنطق ذاته الذي يُخضع حياة الفقراء والعمال حول العالم لحسابات الربح. وتستند الورقة إلى نقد الرأسمالية الطبية، وإلى أطر والرشتاين وهارفي في قراءة النيوليبرالية بوصفها امتداداً للعلاقة الاستعمارية بين المركز والأطراف، وتبني على ما يخلص إليه نقد تسليع الصحة من أن السوق لا يكتفي بتوزيع الرعاية، بل يعيد تعريف من يستحقها ومن يمكن التخلي عنه.\n\nوتتخذ الورقة من تحركات العاملين الصحيين ونقاباتهم حول العالم تضامناً مع زملائهم في غزة حالةً دراسية، بوصفها نموذجاً لتضامن قائم على هوية مهنية ومصلحة مشتركة، يربط بين الدفاع عن المستشفيات في غزة والدفاع عن الصحة العامة في وجه الخصخصة والتقشف حول العالم، وتقارن بين خطاب هذه التحركات وخطاب العمل الإنساني التقليدي، لتبيّن الفرق بين تضامن يكتفي بإغاثة الضحية وتضامن يسائل البنى التي تنتجها.\n\nوتسعى الورقة إلى الإجابة عن الأسئلة الآتية: كيف كشفت الإبادة حدود منظومة حقوق الإنسان الليبرالية في صون الحقوق الاجتماعية والاقتصادية؟ وهل يستطيع التضامن مع فلسطين أن يعيد تعريف الحق في الصحة من حق "إغاثي" إلى حق تحرري يواجه تغوّل الشركات وقوى السوق؟ وما الشروط التنظيمية التي تحوّل تضامن القطاع الصحي من مبادرات متفرقة إلى حركة عالمية مستدامة؟',
      en: 'The genocidal war in Gaza has laid bare the extreme deprivation of the right to health, occurring against a backdrop of an international human rights system that has proven incapable of protecting it. This deprivation is deeply intertwined with the global order; since even within the countries of those expressing solidarity, this same right is being deprived through soft mechanisms—such as privatization, the commodification of the body, and the "medicalization" of everyday life—to create new markets.\n\nThe paper posits that solidarity with Palestine serves as a protest against the global status quo. It argues that the right to health represents a clear instance of "shared benefit”, which distinguishes solidarity from sympathy. For the logic that renders Palestinian lives expendable is, albeit through different degrees and instruments, the same logic that subjects the lives of the poor and the working class worldwide to the calculus of profit.\n\nThis paper draws on critiques of medical capitalism, the frameworks of Wallerstein and Harvey –who interpret neoliberalism as an extension of the colonial relationship between the center and the periphery— and builds on the critique of the commodification of health. It asserts that the market does not merely distribute care; rather, it redefines who is deemed deserving of it and who can be cast aside.\n\nAs a case study, the paper examines the mobilizations of healthcare workers and their unions globally in solidarity with their counterparts in Gaza. This serves as a model of solidarity rooted in professional identity and shared interest, linking the defense of hospitals in Gaza with the defense of public health against privatization and austerity. By comparing the discourse of these movements with that of traditional humanitarian aid, the paper highlights the distinction between solidarity that merely seeks to provide relief to victims and solidarity that interrogates the very structures that produce such victimization.\n\nThe study employs a qualitative, analytical, and comparative methodology in its pursuit to answer the following questions: How has the genocide exposed the limitations of the liberal human rights framework in safeguarding social and economic rights? Can solidarity with Palestine redefine the right to health—shifting it from a framework of "relief" to one of emancipation that challenges the encroachment of corporations and market forces? Furthermore, what organizational conditions are required to transform solidarity within the health sector from fragmented initiatives into a sustainable global movement?',
    } },
  { id: 'checa-hidalgo', name: 'Diego Checa Hidalgo', lang: 'en',
    title: { ar: 'الجامعات في مواجهة الإبادة: التضامن مع فلسطين في مجتمعات التعليم العالي الإسبانيّة', en: 'Universities against the genocide: Solidarity with Palestine in the Spanish higher education communities.' },
    gist: 'Traces four phases in Spanish universities’ response to the genocide in Gaza, from ethical statements to collective action.',
    abstract: {
      ar: 'تستكشف هذه الورقة استجابة المجتمعات الأكاديمية الإسبانية للعنف الذي مارسته إسرائيل بحق السكان الفلسطينيين منذ تشرين الأول/أكتوبر 2023 حتى تشرين الأول/أكتوبر 2026. وتحلّل مسار حركة التضامن هذه لفهم إنجازاتها وحدودها، مع تركيز خاص على تطوّر موقف منظومة الجامعات العامة في مواجهة الإبادة في غزة، وعلى الأفعال الجماعية التي طوّرتها بعض قطاعات مجتمعاتها للتأثير في الإبادة الجارية ونظام الأبارتهايد والاحتلال العسكري. ويستند البحث إلى منهجية نوعية تشمل تحليلاً وثائقياً دقيقاً لمصادر أولية وثانوية متنوعة، والملاحظة بالمشاركة. وقد أتاحت الدراسة تحديد أربع مراحل متمايزة في تطوّر موقف الأوساط الأكاديمية الإسبانية خلال هذه الفترة. وتفسّر هذه النتائج المنطق الكامن وراء مواقفها، وتسلّط الضوء على العوامل التي أثّرت في تحوّلاتها، وتُبيّن أثر الفعل الجماعي من أجل فلسطين الذي قادته المجتمعات الجامعية. فضلاً عن ذلك، تشرح الورقة أبرز حدود حركة التضامن هذه، وتؤكد التقاطعات بين هذا النضال والمشكلات العالمية التي يعاني منها المجتمع الإسباني، كأزمات السكن والبيئة والعسكرة والأزمة السياسية.',
      en: 'This paper explores the response of the Spanish academic communities towards the violence deployed by Israel against the Palestinian population from October 2023 to October 2026. It analyses the trajectory of this solidarity movement to understand its achievements and limitations. It focuses, in particular, on the evolution of the position of the public university system in the face of the genocide in Gaza and the collective actions that some sections of its communities developed to influence the ongoing genocide, apartheid, and military occupation. This research is grounded in a qualitative methodology, encompassing a meticulous documentary analysis of assorted primary and secondary sources and participant observation. The study has enabled the identification of four distinct phases in the evolution of the Spanish academy\'s position throughout this period. These findings explain the rationality behind its stances, highlight the issues influencing the changes, and demonstrate the impact of collective action for Palestine from university communities. Moreover, it explains the main limitations of this solidarity movement and stresses the intersections of this struggle and the global problems affecting the Spanish society, such as the housing, environmental, militarization, and political crises.',
    } },
  { id: 'habboob-hindi', name: 'Belén Habboob Martos and Nadia Hindi Mediavilla', authors: ['Belén Habboob Martos', 'Nadia Hindi Mediavilla'], lang: 'en',
    title: { ar: 'حركة التضامن مع فلسطين في جامعة غرناطة: من الاستجابة الأخلاقيّة إلى إعادة التسييس', en: 'Palestine Solidarity Movement at the University of Granada: From Ethical Response to Repoliticisation' },
    gist: 'Analyses how University of Granada mobilisations (2023–2025) moved from ethical empathy to academic boycott and repoliticisation.',
    abstract: {
      ar: 'تحلّل هذه الورقة تحركات مجتمع جامعة غرناطة تضامناً مع فلسطين (2023–2025)، وتفحص كيف تتجاوز هذه الحركة مجرد التعاطف الأخلاقي لتغدو مساراً لإعادة التسييس في مواجهة الظرف النيوليبرالي العالمي، أو ما يسمّيه كارمي بولتون (2024) "صيرورة نكبةً العالم".\n\nوتحلّل الورقة كيف كشف النضال في جامعة غرناطة و"الشبكة الجامعية من أجل فلسطين" (Red Universitaria x Palestina) التحالفات المتشابكة بين الاستعمار والصهيونية والإمبريالية الغربية والأجندة الاجتماعية-الاقتصادية العالمية. فقد دفع النشاط الجامعي الاستجابات الأخلاقية الأولى، والوقوف المؤسسي "على مسافة واحدة"، والحيادَ الأكاديمي الزائف، نحو قطع العلاقات والمقاطعة الأكاديمية. وبذلك كشف تواطؤ المؤسسات العامة مع الشركات متعددة الجنسيات، والصناعات العسكرية ذات الاستخدام المزدوج، والمصارف المموِّلة للتسلّح.\n\nوانطلاقاً من إبستمولوجيا موقعية ونسوية، تحاجج الورقة بأن التحركات الجامعية، عبر فلسطين، تستبق في ممارستها ما تصبو إليه وتطرح نفسها بوصفها عقدةً للمقاومة الأممية. وتربط هذه العقدة بين الإبادة الجماعية والإبادة التعليمية من جهة، والهيمنة الاستعمارية العالمية وديناميات التهميش وتقليص الحرية الأكاديمية والأزمة البنيوية للنموذج النيوليبرالي في أوروبا من جهة أخرى. وتُظهر تجربة جامعة غرناطة أن التضامن مع فلسطين ليس ردّ فعلٍ عابراً على الهمجية، بل هو تمفصل سياسي نقدي يتحدى بنى الهيمنة في الرأسمالية الصهيونية العالمية، ويتطلع نحو آفاق تحرر مشتركة مع شعوب أخرى.',
      en: 'This paper analyses the mobilisations of the University of Granada (UGR) community in solidarity with Palestine (2023–2025). It examines how the movement goes beyond mere ethical empathy to become a process of repoliticisation against the global neoliberal condition, or the becoming-Nakba of the world (Karmy Bolton 2024).\n\nThe paper analyses how the struggle at the UGR and the University Network for Palestine (Red Universitaria x Palestina) exposed the intricate alliances between colonialism, Zionism, Western imperialism and the global socio-economic agenda. University activism pushed the initial ethical responses, institutional equidistance and false academic neutrality towards the severing of ties and academic boycott. In doing so, it revealed the complicity of public institutions with multinational corporations, the dual-use military industry and armed banking.\n\nFrom a situated and feminist epistemology, the paper argues that university mobilisation, through Palestine, prefigures and projects itself as a node of internationalist resistance. This node connects genocide and scholasticide with global colonial domination and the dynamics of precarisation, the curtailment of academic freedom and the structural crisis of the neoliberal model in Europe. The UGR experience shows that solidarity with Palestine is not a fleeting reaction to barbarity. It is a critical political articulation that challenges the structures of domination of global Zionist capitalism and looks towards horizons of emancipation shared with other peoples.',
    } },
  { id: 'tamimi', name: 'Tamara Tamimi', lang: 'en',
    title: { ar: 'تحدّي الحصانة الإسرائيليّة: التضامن بين دول الجنوب، والحشد الجماهيريّ، وحدود التغيير السياسيّ', en: 'Challenging Israeli Impunity: South–South Solidarity, Grassroots Mobilization, and the Limits of Political Change' },
    gist: 'Examines how Global South state initiatives and grassroots mobilisation reinforce, or fail to reinforce, each other against Israeli impunity.',
    abstract: {
      ar: 'تثير التحولات التدريجية في السياسة البريطانية تجاه إسرائيل، إلى جانب تغير الديناميكيات الانتخابية المتعلقة بدعم إسرائيل في الولايات المتحدة، تساؤلات حول الكيفية التي يكتسب بها التضامن تأثيراً سياسياً. كيف ساهم الحراك الشعبي المستمر والمجتمع المدني المنظم في هذه التطورات؟ وهل ولّدت المبادرات القانونية والدبلوماسية لدول الجنوب العالمي ضغوطاً إضافية؟ وما الذي يعيق تحوّل هذه الضغوط إلى تحديات حقيقية أمام الحصانة الإسرائيلية؟ تتنازل هذه الورقة هذه الأسئلة من خلال ركيزتين تأسيسيتين للتضامن: مبادرات دول الجنوب العالمي، والحراك الشعبي وتعبئة المجتمع المدني المنظم على الصعيد الدولي. ودون افتراض وجود تنسيق، يبحث هذا الطرح فيما إذا كانت تأثيرات هذه التحركات تعزز بعضها البعض –وكيف يحدث ذلك- في سياق تحدي دعم دول الشمال العالمي للاستعمار الاستيطاني الإسرائيلي. وتوفر المبادرات القانونية، وحملات المقاطعة وسحب الاستثمارات، وانسحاب المؤسسات من العلاقات التجارية، والضغوط الانتخابية، مساحات لدراسة كيفية انتقال المطالب بين الأفراد والمجتمع المدني والدول.\n\nوبالاستناد إلى النقد النسوي وما بعد الاستعماري للقانون الدولي والتوزيع العالمي للثروة، تموضع الورقة هذه العمليات في سياق علاقات متواصلة من الاستغلال والتبعية. وتجادل الورقة بأن الإمكانات السياسية للتضامن مشروطة بالتوزيع غير المتكافئ للموارد والسلطة المؤسسية، وهو ما يشكّل في آنٍ واحد القدرة على ممارسة الضغط والقدرة على مقاومته. وفي ظل هذه القيود، يوفر القانون الدولي وحقوق الإنسان لغةً تحظى بصدى عالمي يمكن توظيفها في عمليات التعبئة. واستلهاماً من التضامن الدولي ضد نظام الفصل العنصري في جنوب أفريقيا، تبحث الورقة في الظروف التي يمكن فيها لضغوط متنوعة أن تسهم في إحداث تحولات في سياسات الدول، مع التمييز بين التغيرات المؤسسية التدريجية وبين التحول الجذري في العلاقات المادية التي تدعم إفلات إسرائيل من العقاب.',
      en: 'Gradual shifts in British policy towards Israel, alongside changing electoral dynamics surrounding support for Israel in the United States, raise questions about how solidarity acquires political influence. How has sustained grassroots and organized civil society mobilization contributed to these developments? Have Global South states’ legal and diplomatic initiatives generated additional pressures? What constrains the translation of these pressures into substantive challenges to Israeli impunity? This paper examines its questions through two constituent elements of solidarity: Global South state initiatives, grassroots and organized civil society mobilization internationally. Without presuming coordination, it investigates whether and how the effects of these movements reinforce one another in challenging Global North states’ support for Israeli settler colonialism. Legal initiatives, boycott and divestment campaigns, organizational withdrawals from commercial relationships, and electoral pressures provide sites for examining how demands travel among individuals, civil society and states.\n\nDrawing on feminist postcolonial critiques of international law and the global distribution of wealth, the paper locates these processes within the context of continuing relations of extraction and dependence. It argues that solidarity’s political possibilities are conditioned by the unequal distribution of resources and institutional power, which shapes both the capacity to exert pressure and the capacity to resist it. Within such constraints, international law and human rights offer a globally resonant language that can be leveraged for mobilization efforts. Inspired by international solidarity against apartheid in South Africa, the paper examines the conditions under which distinct pressures can contribute to making shifts in state policy, while distinguishing gradual institutional changes from the radical transformation of the material relationships sustaining Israeli impunity.',
    } },
  { id: 'ishaq-qassis', name: 'القسيس منذر اسحق ورفعت قسيس', authors: ['القسيس منذر اسحق', 'رفعت قسيس'], lang: 'ar',
    title: { ar: 'دور المسيحيّين الفلسطينيّين في تحوّلات مواقف الكنائس الغربيّة تجاه القضيّة الفلسطينيّة: كايروس فلسطين نموذجاً', en: 'The Role of Palestinian Christians in Shifting the Stances of Western Churches Toward the Palestinian Cause: The Case of Kairos Palestine' },
    gist: 'يتناول دور حركة كايروس فلسطين ووثيقتيها في إعادة تشكيل الخطاب اللاهوتي الغربي وحشد التضامن الكنسي.',
    abstract: {
      ar: 'تتناول هذه الورقة أبرز التحوّلات التي شهدتها مواقف بعض الكنائس الغربية تجاه القضية الفلسطينية في السنوات الأخيرة، ولا سيما على صعيد الخطاب اللاهوتي والمواقف الكنسية والمناصرة من أجل العدالة وحقوق الشعب الفلسطيني. وتسلّط الورقة الضوء على دور المسيحيين الفلسطينيين في التأثير على هذه التحوّلات، مع التركيز على حركة كايروس فلسطين ووثيقتَيها الأولى والثانية، وكيف أسهمتا في إعادة تشكيل الخطاب اللاهوتي والكنسي حول فلسطين، وحشد التضامن والمناصرة داخل الكنائس والمجتمعات الغربية. كما تسعى الورقة إلى تقييم أثر هذه الجهود في تغيير المواقف الكنسية، واستشراف آفاق تطوير هذا الدور وتعزيزه في المستقبل.',
      en: 'This paper examines significant shifts in the stances of some Western churches toward the Palestinian cause in recent years, specifically regarding theological discourse, official ecclesiastical positions, and advocacy for justice and rights of the Palestinian people. It highlights the role of Palestinian Christians in influencing these transformations, with a focus on the Kairos Palestine movement and its two documents, exploring how they have contributed to reshaping theological and ecclesiastical discourse on Palestine, while mobilizing solidarity and advocacy within Western churches and societies. Furthermore, the paper assesses the impact of these efforts on changing church positions and explores future prospects for further developing and strengthening this role.',
    } },
  { id: 'kruger', name: 'Thalia Kruger and Eman AlAsah', authors: ['Thalia Kruger', 'Eman AlAsah'], lang: 'en',
    title: { ar: 'الوحدة الإفريقية بوصفها تضامناً: المخيال السياسي للتحرّر الجماعي', en: 'Pan-Africanism as Solidarity: The Political Imaginary of Collective Liberation' },
    gist: null,
    abstract: {
      ar: 'كانت الحركة الوحدوية الإفريقية (Pan-African Movement) حركةً نشأت في أوساط ذوي الأصول الإفريقية ولأجلهم، منذ منتصف القرن التاسع عشر (بريتانيكا). وقد جمعت بين أبناء القارة الإفريقية والأشخاص المنحدرين من أصول إفريقية في الأمريكيتين وأوروبا. وفي جوهرها، انبثقت هذه الحركة من إدراك مفاده أن التحرّر من الاستعمار لا يمكن تحقيقه من خلال نضالات وطنية معزولة. ومن هذا المنطلق، لم تشكّل الوحدة الإفريقية مجرّد حركةٍ تنادي بالوحدة بين الشعوب الإفريقية أو بالإنهاء الرسمي للاستعمار، بل مثّلت أيضاً مخيالاً سياسياً وتحرّرياً سعت من خلاله شعوب وحركات وقيادات سياسية مختلفة إلى تصوّر إمكانات التحرّر الجماعي، بما يتجاوز الانقسامات وعلاقات التبعية التي أفرزتها الإمبريالية بأشكالها المتعددة. وكما عبّر دبليو. إي. بي. دو بويز، فقد أدرك أنصار الوحدة الإفريقية أن «مشكلة القرن العشرين هي مشكلة الخط الفاصل بين الأعراق، ومن هذا المنظور، تمحور المشروع حول التحرّر، وإعادة التفكير في السياسة والاقتصاد على نحو مغاير.\n\nانطلاقاً من فكر ومشاريع كلّ من كوامي نكروما، وباتريس لومومبا، وتوماس سانكارا، وجمال عبد الناصر، ومعمّر القذافي، وبالاستناد إلى الإسهامات النظرية لسمير أمين وفرانز فانون وغيرهما، تتناول هذه المقالة الوحدة الإفريقية بوصفها مشروعاً تعددياً ومناهضاً للاستعمار، تشكّل عبر تصوّرات مختلفة للوحدة والسيادة والتضامن الدولي.\n\nوتطرح المقالة تمييزاً بين التضامن السلبي والتضامن الإيجابي، بغية استكشاف إمكانات هذا المخيال السياسي وحدوده. وينبثق التضامن السلبي من إدراك حالة مشتركة من الهيمنة، ووجود خصم مشترك، بما في ذلك الإمبريالية والاستغلال الاقتصادي الرأسمالي. أما التضامن الإيجابي، فيتعلّق ببناء آفاق سياسية واقتصادية بديلة، من خلال تقرير المصير الجماعي، والسيادة على الموارد، والتأميم، وإعادة التوزيع، والتعاون الاقتصادي.\n\nوهنا يبرز التساؤل عمّا إذا كان من الممكن قيام تضامن إيجابي من دون نضال مشترك، من غير أن ينحدر إلى مجرّد عمل خيري. وتجادل المقالة بأن الأهمية المستمرة للوحدة الإفريقية تكمن في محاولتها تجاوز حدود الوحدة القائمة على المقاومة، باتجاه بناء ترتيبات سياسية واقتصادية ودولية بديلة. وفي نهاية المطاف، تتناول المقالة التضامن بوصفه مشروعاً غير مكتمل للتحرّر الجماعي وإعادة تشكيل العالم سياسياً، لا مجرّد التزام أخلاقي أو تحالف مؤقت في مواجهة عدو مشترك.',
      en: 'The Pan-African Movement was a movement by and for people of African descent, starting in the midnineteenth century (Brittanica). It brought together people on the African continent as well as persons of African descent in the Americas and in Europe. At the core, it emerged from the realisation that liberation of colonialism could not be achieved through isolated national struggles. In that sense, Pan-Africanism constituted more than a movement for African unity or the formal end to colonisation. It has also been a political and emancipatory imaginary through which different peoples, movements, and political leaders sought to envision collective liberation beyond the divisions and dependencies produced by imperialism in its various forms. In the words of De Bois, the Pan-Africanists realised that “the problem of the twentieth century is the problem of the colour line”. In this sense the concern was liberation, and a different thinking about politics and economics.\n\nDrawing on the thought and political projects of Kwame Nkrumah, Patrice Lumumba, Thomas Sankara, Gamal Abdel Nasser, and Muammar Gaddafi, alongside the theoretical insights of Samir Amin, Frantz Fanon and others, this article examines Pan-Africanism as a plural and anti-colonial project, shaped by different imaginaries of unity, sovereignty, and international solidarity.\n\nThe article develops a distinction between negative and positive solidarity to examine the possibilities and limitations of this political imaginary. Negative solidarity emerges from the recognition of a common condition of domination and a shared adversary, including imperialism and capitalist economic exploitation. Positive solidarity, by contrast, concerns the construction of alternative political and economic futures through collective self-determination, resource sovereignty, nationalisation, redistribution, and economic cooperation.\n\nThe question then arises whether positive solidarity can exist without a common struggle while not becoming mere philanthropy. The article argues that the enduring significance of Pan-Africanism lies in its attempt to move beyond the unity of resistance towards the construction of alternative political, economic, and international arrangements. It ultimately approaches solidarity as an unfinished project of collective liberation and political world-making, not merely as an ethical commitment or temporary alliance against a common enemy.',
    } },
  { id: 'sultany', name: 'Nimer Sultany', lang: 'en',
    title: { ar: 'التضامن وخطاب حقوق الإنسان في زمن الإبادة: رافعة للتحرر؟', en: 'Solidarity and Human Rights Discourse Amid Genocide: A Lever for Liberation?' },
    gist: null,
    abstract: {
      ar: 'تم توظيف خطاب الحقوق في تاريخ حركات التحرر ضد الاستعمار بشكل خلاق، ولكن تقزيم هذا الخطاب منذ السبعينيات، والذي رافقه تغيير في مفهوم التضامن ومكانة حركات التحرر، يستدعي تحريره منه إسار النظرة الليبرالية الضيقة لكي يكون بالامكان احياء امكانياته التحريرية. ومع ذلك، فمن اللافت أنه منذ شروع اسرائيل في حرب الابادة في غزة شهدنا تصاعدا في مركزية الخطاب الحقوقي والنقاش القانوني في تحليل الابادة وفي خطاب التضامن ضدها. تتطرق هذه المداخلة الى ضرورة توظيف الحقوق في التعبير عن تنظيم التضامن ومحاذيره، مؤكدة على الترابط بين مفهوم الحقوق ومفهوم التضامن.',
      en: 'The discourse of rights has been ingeniously mobilised throughout the history of anti-colonial liberation movements. However, the narrowing of this discourse since the 1970s, accompanied by a shift in the meaning of solidarity and the status accorded to liberation movements, calls for its emancipation from the confines of a restrictive liberal framework in order to revive its emancipatory potential. Yet, notably, since Israel started its genocidal war on Gaza, we have witnessed a renewed centrality of rights-based discourse and legal debate in the analysis of genocide and in the articulation of solidarity against it. This paper examines the need to mobilise the discourse of rights as a framework for articulating and organising solidarity, while also addressing the limitations and potential pitfalls of such an approach. It emphasises, in particular, the intrinsic relationship between the concept of rights and that of solidarity.',
    } },
];

// A paper's title in the given language (falls back to the other one)
const titleIn = (a, lang) => {
  const t = a.title || {};
  if (t[lang]) return { text: t[lang], lang };
  const other = lang === 'ar' ? 'en' : 'ar';
  return t[other] ? { text: t[other], lang: other } : null;
};

// Optional profile details, keyed by the person's name exactly as written above (one entry per person,
// so co-authors of the same paper each get their own). Bios are per language: the popup shows the one
// matching the page language, and falls back to the other if only one is available.
//   'Name': { photo: 'assets/people/name.webp', bio: { ar: '...', en: '...' } }
// Participants who are not presenting a paper (e.g. hosts, chairs). They appear in Participants with their
// bio, but not under Abstracts or in the Programme, and their popup has no "Speaking on" part.
const OTHER_PARTICIPANTS = [
  // Opening remarks: the President of Birzeit University, then the Director of Muwatin
  'طلال شهوان',
  'مضر قسيس',
  // Keynote speakers
  'Andrea Sangiovanni', 'Salim Vally',
  // Session chairs, in programme order
  'Basem Izbidi', 'George Giacaman', 'Basil Farraj', 'Lena Meari', 'Rahaf Salahat',
  // Additional participants
  'Joyce Kashou',
];
// People kept off the page for now: no participant card, and their name is left out wherever their paper
// is listed (Abstracts, the abstract popup, the Programme). Their paper and entries stay. Delete the
// name from this list to show them again.
// رفعت قسيس withdrew from the conference (2026-11-28); his co-authored paper stays under Munther Isaac.
const HIDDEN = new Set(['رفعت قسيس']);
const ALL_ENTRIES = [
  ...OTHER_PARTICIPANTS.map((name) => ({ id: null, name, lang: 'ar', noPaper: true })), // listed first (hosts)
  ...ABSTRACTS,
];

const PROFILES = {
  'مضر قسيس': {
    name: { ar: 'مضر قسيس', en: 'Mudar Kassis' },
    photo: 'assets/people/kassis.webp',
    cutout: true,
    bio: {
      ar: 'مدير معهد مواطن للديمقراطيّة وحقوق الإنسان، ومدير مبادرة كرامة البحثيّة، وعضو الهيئة الأكاديميّة لدائرة الفلسفة والدراسات الثقافيّة، ومدير برنامج الماجستير في الديمقراطيّة وحقوق الإنسان. تقع اهتماماته البحثيّة الراهنة ضمن تراث فلسفة الممارسة، وتشمل: التحوُّل الديمقراطيّ؛ ونزع الاستعمار، والتحرُّر؛ ومفهوم الكرامة، والحياة اليوميّة؛ وأخلاق البحث العلميّ؛ والفساد السياسيّ؛ والشعبويّة.',
      en: 'Director of Muwatin Institute for Democracy and Human Rights, director of the Dignity Initiative, faculty member at Department of Philosophy and Cultural Studies, and director of the MA Programme in Democracy and Human Rights at Birzeit University. His current research interests, embedded in the tradition of praxis, include democratisation, decolonisation and emancipation, the concept of dignity, the everyday, research ethics, political corruption, and populism.',
    },
  },
  'خالدة جرار': {
    name: { ar: 'خالدة جرار', en: 'Khalida Jarrar' },
    photo: 'assets/people/jarrar.webp?v=2',
    cutout: true,
    bio: {
      ar: 'باحثة متطوعة في معهد مواطن للديمقراطية وحقوق الإنسان، تعمل على بحث بعنوان "الأبعاد الطبقية والنوع اجتماعية للحركة الأسيرة وانعكاساتها في المشروع التحرري،" وأسيرة سابقة.',
      en: 'A volunteer researcher at the Muwatin Institute, working on a study titled “The Class and Gender Dimensions of the Prisoner Movement and Their Reflections on the Liberation Project.” She is a former detainee in Israeli prisons.',
    },
  },
  'أسيل حسين': {
    name: { ar: 'أسيل حسين', en: 'Aseel Hussein' },
    photo: 'assets/people/hussein.webp',
    cutout: true,
    bio: {
      ar: 'باحثة متدربة في معهد مواطن للديمقراطية وحقوق الإنسان، وطالبة ماجستير في برنامج الديمقراطية وحقوق الإنسان في جامعة بيرزيت. تعمل حالياً على إعداد دراسة بعنوان: "مستقبل منظومة حقوق الإنسان وإمكاناتها في سياق التحولات والأزمات المعاصرة للنظام العالمي"، التي تبحث في التحديات التي تواجه منظومة حقوق الإنسان في ظل التحولات الجيوسياسية والأزمات المتصاعدة في النظام العالمي، وإمكانات إعادة التفكير في أدوارها ووظائفها ضمن نظام عالمي متغير ومتحول.',
      en: 'Trainee Researcher at Muwatin Institute for Democracy and Human Rights and Master’s student in the Democracy and Human Rights Program at Birzeit University. She is currently preparing a study entitled "The Future of the Human Rights System and Its Possibilities in the Context of Contemporary Transformations and Crises in the World Order." The study examines the challenges facing the human rights system amid ongoing geopolitical transformations and escalating crises, and explores possibilities for rethinking its roles and functions within a changing global order.',
    },
  },
  'Tareq Sadeq': {
    name: { ar: 'طارق صادق', en: 'Tareq Sadeq' },
    photo: 'assets/people/sadeq.webp',
    cutout: true,
    bio: {
      ar: 'عميد كلية الأعمال والاقتصاد وعضو الهيئة الأكاديمية في جامعة بيرزيت.',
      en: 'Dean of Faculty of Business and Economics and Faculty member at Birzeit University.',
    },
  },
  'Bayan M. Arqawi': {
    name: { ar: 'بيان عرقاوي', en: 'Bayan M. Arqawi' },
    photo: 'assets/people/arqawi.webp',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في دائرة العلوم المالية والمصرفية في جامعة بيرزيت منذ عام 2015. حاصلة على درجة الدكتوراه من جامعة بوند في أستراليا، حيث تناولت في أطروحتها نظريات القانون والتطور المالي. وقبل التحاقها بالعمل الأكاديمي، عملت مديرةً للتحليل المالي في قطاع تكنولوجيا المعلومات والاتصالات. تتمحور اهتماماتها البحثية حول الاقتصاد السياسي والتمويل والحوكمة والتنمية. وهي أيضاً ناشطة في حقوق الحيوان.',
      en: 'Faculty member in the Department of Banking and Finance at Birzeit University since 2015. She holds a PhD from Bond University, Australia, where her doctoral research examined Legal Theories of Financial Development. Before joining academia, she worked as a Financial Analysis Manager in the ICT sector. Her research interests span political economy, finance, governance, and development. Beyond academia, Bayan is an animal rights activist.',
    },
  },
  'Thalia Kruger': {
    name: { ar: 'ثاليا كروجر', en: 'Thalia Kruger' },
    photo: 'assets/people/kruger.webp',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الاكاديمية في القانون الدولي الخاص في مجموعة أبحاث القانون والتنمية في جامعة أنتويرب. تتركز اهتماماتها حول القضايا القانونية العابرة للحدود والدور الذي يمكن أن يلعبه القانون لتعزيز حماية حقوق الإنسان للأشخاص في المواقف المهمشة أو تعريضها للخطر. وفي هذا السياق، عملت في مجال قانون الدولي للأسرة، والعقود الدولية، وقانون الإجراءات الدولي.',
      en: 'Professor of Private International Law at the Law & Development Research Group of the University of Antwerp. Her interests are cross-border legal issues and the role the law can play to enhance or endanger the protection of human rights for people in marginalised positions. In this context she has worked in international family law as well as international contracts and international procedural law.',
    },
  },
  'Salim Vally': {
    photo: 'assets/people/vally.webp',
    cutout: true,
    bio: {
      ar: 'يشغل كرسي المؤسسة الوطنية الجنوب أفريقية للبحوث في مجال تعليم المجتمع والكبار والعمال، ويعمل أستاذاً في كلية التربية بجامعة جوهانسبرغ. ومن أحدث الكتب التي شارك في تحريرها أربع مؤلفات هي: Education, Economy and Society، وReflections on Knowledge, Learning and Social Movements: History’s Schools، وThe University and Social Justice Across the Globe، وAgainst Racial Capitalism: The Selected Writings of Neville Alexander. وهو عضو في مجالس إدارة عدد من المؤسسات المهنية المحلية والمنظمات غير الحكومية، وناشط في حركات اجتماعية ومؤسسات تضامن مختلفة. كما أنه عضو مؤسس في حملة التضامن مع فلسطين وائتلاف حركة المقاطعة وسحب الاستثمارات وفرض العقوبات (BDS) في جنوب أفريقيا. ويولي اهتماماً خاصاً بالربط بين البحث الأكاديمي والقضايا المجتمعية، والمشاركة المجتمعية، والتضامن العالمي.',
      en: 'South African National Research Foundation Chair in Community, Adult and Workers’ Education and a Professor in the University of Johannesburg\'s Education Faculty. His last four co-edited books are: Education, Economy and Society, Reflections on Knowledge, Learning and Social Movements: History’s Schools, The University and Social Justice Across the Globe and Against Racial Capitalism: The Selected Writings of Neville Alexander. Vally serves on the boards of various local professional and non-governmental organisations and is active in various social movements and solidarity organisations. He is a founding member of the Palestine Solidarity Campaign and the SA BDS Coalition. He has an abiding interest in linking academic scholarship with societal concerns, community participation and global solidarity.',
    },
  },
  // Links in a bio are written [text](url): they open in the popup; the short bio on a card shows the text only
  'Jannis Julien Grimm': {
    photo: 'assets/people/grimm.webp',
    cutout: true,
    bio: {
      ar: 'مدير مجموعة البحث "الفضاءات الراديكالية" في مركز INTERACT للأبحاث متعددة التخصصات في السلام والنزاعات بجامعة برلين الحرة، وباحث مشارك في معهد دراسة الاحتجاج والحركات الاجتماعية (ipb) في برلين. تركز أبحاثه على ديناميات العنف السياسي وقمع الدولة، وظروف وتأثيرات السياسات الراديكالية وأشكال المقاومة العنيفة وغير العنيفة، إضافة إلى عمليات التعبئة العابرة للحدود استجابةً للعنف.',
      en: 'Director of the Research Group Radical Spaces at the INTERACT Center for Interdisciplinary Peace and Conflict Research at Freie Universität Berlin and an associate researcher at the Institute for the Study of Protest and Social Movements (ipb) in Berlin. His work focuses on the dynamics of political violence and state repression, the condition and effects of radical politics and (non)violent resistance as well as transnational mobilization processes in response to violence.',
    },
  },
  'Diego Checa Hidalgo': {
    photo: 'assets/people/checa-hidalgo.webp',
    cutout: true,
    bio: {
      ar: 'محاضر في التاريخ المعاصر بجامعة غرناطة، ورئيس [معهد السلام والنزاعات](http://www.ugr.es/en/staff/diego-checa-hidalgo) في غرناطة، إسبانيا. وهو عضو في مجموعة البحث "شبكة العمل التدريبي للجنوب في مجال إنهاء الاستعمار" (STAND)، وعضو في المجموعة الخاصة المعنية بفلسطين وأمريكا اللاتينية التابعة لمجلس أمريكا اللاتينية للعلوم الاجتماعية (CLACSO). تتركز اهتماماته البحثية على تاريخ المقاومة المدنية والعمل اللاعنفي، وبناء السلام وحل النزاعات، والتاريخ المعاصر للعالم العربي.',
      en: 'Lecturer in Contemporary History at the University of Granada. Head of the [Peace and Conflict Institute](http://www.ugr.es/en/staff/diego-checa-hidalgo) (Granada, Spain), a member of the South Training Action Network of Decoloniality (STAND) research group and a member of the CLACSO Special Group on Palestine and Latin America. His main research areas are History of Civil Resistance and Nonviolent Action, Peacebuilding and Conflict Resolution, and Contemporary History of the Arab World.',
    },
  },
  'Tamara Tamimi': {
    photo: 'assets/people/tamimi.webp',
    cutout: true,
    bio: {
      ar: 'باحثة متعددة التخصصات في المجالين الاجتماعي والقانوني، حاصلة على درجة الدكتوراه في القانون من جامعة كوينز بلفاست. تستند أبحاثها إلى تخصصات العلوم السياسية والعلاقات الدولية وعلم الاجتماع والتاريخ. كما تعمل مستشارة مستقلة في مجالات تحليل الاقتصاد السياسي، والبحث، والتطوير المؤسسي.',
      en: 'Interdisciplinary sociolegal researcher with a PhD in Law from Queen’s University Belfast, whose work draws on political science, international relations, sociology and history. She also works as an independent consultant in political economy analysis, research and organisational development.',
    },
  },
  'Andrea Sangiovanni': {
    photo: 'assets/people/sangiovanni.webp',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في دائرة الفلسفة في كلية كينغز لندن، متخصص في الفلسفة الأخلاقية والقانونية والسياسية المعاصرة. شغل مناصب أكاديمية في جامعة كامبريدج والمعهد الجامعي الأوروبي. تتركز أبحاثه على التضامن، والمساواة الأخلاقية، وحقوق الإنسان. وهو مؤلف كتابي [Humanity without Dignity: Moral Equality, Respect, and Human Rights](http://www.hup.harvard.edu/catalog.php?isbn=9780674049215&content=reviews) (منشورات جامعة هارفارد، 2017)، وSolidarity: Nature, Grounds, and Value (منشورات جامعة مانشستر، 2024).',
      en: 'Professor of Philosophy at King’s College London, specializing in contemporary moral, legal, and political philosophy. held positions at the University of Cambridge and the European University Institute. His research focuses on solidarity, moral equality, and human rights. He is the author of [Humanity without Dignity: Moral Equality, Respect, and Human Rights](http://www.hup.harvard.edu/catalog.php?isbn=9780674049215&content=reviews) (Harvard University Press, 2017) and Solidarity: Nature, Grounds, and Value (Manchester University Press, 2024).',
    },
  },
  'القسيس منذر اسحق': {
    photo: 'assets/people/isaac.webp',
    cutout: true,
    bio: {
      ar: 'راعي كنيسة الرجاء الإنجيلية اللوثرية في رام الله، عضو مجلس إدارة المبادرة المسيحية الفلسطينية "كايروس فلسطين." نال شهادة الدكتوراة في دراسات الكتاب المقدس من مركز أوكسفورد للدراسات الارسالية في بريطانيا، وكتب أطروحته عن موضوع لاهوت أرض الميعاد. من أحدث منشوراته "المسيح بين الأنقاض: الإيمان والكتاب المقدس والإبادة الجماعية في غزة (2025)."',
      en: 'Pastor of the Evangelical Lutheran Church of Hope in Ramallah and a board member of the Palestinian Christian initiative Kairos Palestine. He holds a PhD in Biblical Studies from the Oxford Centre for Mission Studies in the United Kingdom, where his dissertation focused on the theology of the Promised Land. His recent publications include Christ in the Rubble: Faith, the Bible, and the Genocide in Gaza (2025).',
    },
  },
  'رفعت قسيس': {
    photo: 'assets/people/rifat-kassis.webp',
    cutout: true,
    bio: {
      ar: 'ناشط حقوقي فلسطيني وكاتب ومدافع عن المقاومة الشعبية السلمية. أسّس الحركة العالمية للدفاع عن الأطفال – فرع فلسطين، وشغل لاحقاً منصب رئيس الحركة على المستوى الدولي. وهو أحد مؤلفي وثيقة كايروس فلسطين، ومنسق حركة كايروس فلسطين وائتلاف كايروس العالمي من أجل العدالة.',
      en: 'Palestinian human rights activist, author, and advocate for nonviolent resistance. He founded Defence for Children International–Palestine (DCI) and served as President of its international movement. He is a co-author of the Kairos Palestine document and Coordinator of Kairos Palestine and the Global Kairos for Justice coalition.',
    },
  },
  'Sardar Saadi': {
    photo: 'assets/people/saadi.webp',
    cutout: true,
    bio: {
      ar: 'عالم أنثروبولوجيا ثقافية اجتماعية، تتركز أبحاثه على السياسة الكردية، وحركات المقاومة، والحكم الذاتي الديمقراطي، والنضالات المناهضة للاستعمار في الشرق الأوسط. تتناول أعماله التنظيم السياسي القاعدي، والتضامن العابر للحدود الوطنية، وأشكال التعليم البديلة وإنتاج المعرفة، ولا سيما في كردستان وروج آفا.',
      en: 'Sociocultural anthropologist whose research focuses on Kurdish politics, resistance movements, democratic autonomy, and decolonial struggles in the Middle East. His work explores grassroots political organizing, transnational solidarity, and alternative forms of education and knowledge production, particularly in Kurdistan and Rojava.',
    },
  },
  'Nadia Hindi Mediavilla': {
    photo: 'assets/people/hindi-mediavilla.webp',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في قسم الدراسات السامية بجامعة غرناطة. تناولت أطروحتها للدكتوراه العلاقة بين النسوية والقومية في العراق. وهي عضو في مجموعة البحث "الدراسات العربية المعاصرة،" وباحثة في مشروع "التغييرات التشريعية في المغرب العربي." كما شاركت في حركات التضامن مع فلسطين والعراق، وهي عضو في الشبكة الجامعية من أجل فلسطين (RUxP) في إسبانيا.',
      en: 'Senior Lecturer in the Department of Semitic Studies at the University of Granada. Her doctoral thesis examined the relationship between feminisms and nationalisms in Iraq. She is a member of the research group Contemporary Arab Studies (HUM-108) and a researcher on the project Legislative Changes in the Maghreb. She has been involved in solidarity movements with Palestine and Iraq and is a member of the University Network for Palestine (RUxP) in the Spanish State.',
    },
  },
  'حسن ايوب': {
    photo: 'assets/people/ayoub.webp',
    cutout: true,
    bio: {
      ar: 'باحث محلل في الشأن الفلسطيني والسياسة الأمريكية والعلاقات الدولية. منسق برنامج دكتوراه العلوم السياسية ومنسق وحدة دراسات الهجرة واللجوء في جامعة النجاح الوطنية. حاصل على درجة الدكتوراه في السياسة الدولية والسياسات المقارنة من جامعة دنفر في الولايات المتحدة الأمريكية. أستاذ زائر في جامعة دنفر 2020 وفي جامعة ألينوي-شامبين 2023.',
      en: 'A researcher analyst specializing in Palestinian affairs, U.S. politics, and international relations. He serves as the coordinator of the Ph.D. program in Political Science and the Migration and Refugee Studies Unit at An-Najah National University. He holds a Ph.D. in International Politics and Comparative Politics from the University of Denver in the United States. He was a visiting professor at the University of Denver in 2020 and at the University of Illinois Urbana-Champaign in 2023.',
    },
  },
  'Belén Habboob Martos': {
    photo: 'assets/people/habboob-martos.webp',
    cutout: true,
    bio: {
      ar: 'طالبة دكتوراه وباحثة وعضو الهيئة الأكاديمية في مرحلة ما قبل الدكتوراه بقسم الأنثروبولوجيا الاجتماعية في [جامعة غرناطة](http://www.ugr.es/en/staff/belen-habboob-martos). تتركز اهتماماتها البحثية في الأنثروبولوجيا النسوية، مع التركيز على الفاعلية السياسية للمرأة الفلسطينية، والتهجير، والهوية. وهي عضو في مجموعة البحث (OTRAS) "المنظورات النسوية في البحث الاجتماعي" (SEJ-430)، وناشطة في الحركات الاجتماعية المدافعة عن الحقوق الفلسطينية منذ أكثر من عقد.',
      en: 'PhD Candidate and Predoctoral Teaching and Research Associate in the Department of Social Anthropology at the [University of Granada](http://www.ugr.es/en/staff/belen-habboob-martos). Her research interests lie in feminist anthropology, focusing on Palestinian women’s political agency, displacement and identity. She is a member of the research group OTRAS: Feminist Perspectives in Social Research (SEJ-430) and has been involved in social movements advocating for Palestinian rights for over a decade.',
    },
  },
  'Basil Farraj': {
    photo: 'assets/people/farraj.webp',
    cutout: true,
    bio: {
      ar: 'مدير معهد إبراهيم أبو لغد للدراسات الدولية، وعضو الهيئة الاكاديمية في دائرة الفلسفة والدراسات الثقافية في جامعة بيرزيت. تركز أبحاثه على السجناء السياسيين وعنف السجون وممارسات السجناء لمواجهة أنظمة السجون، كما يتطرق إلى تبادل الخبرات بين الأنظمة السجنيّة عالميًا.',
      en: 'The director of the Ibrahim Abu-Lughod Institute of International Studies and Faculty member in Philosophy and Cultural Studies at Birzeit University. His research focuses on political prisoners, carceral violence, and prisoners’ confrontation practices against carceral regimes. His work also investigates the circulation of knowledge and practices across various carceral regimes.',
    },
  },
  'Lena Meari': {
    photo: 'assets/people/meari.webp?v=2',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في دائرة العلوم الاجتماعية والسلوكية ومعهد دراسات المرأة في جامعة بيرزيت، والرئيسة السابقة لنقابة أساتذة وموظفي الجامعة. يتركز تدريسها وأبحاثها على الحركات المناهضة للاستعمار، والنظرية والمنهجية النسوية المتحررة من الاستعمار، وعلم النفس التحرري. وينصب تركيز بحثها الأساسي على فحص فلسفة وممارسة "الصمود" الفلسطيني في السجون الاستعمارية، وكيف تربك ممارسة الصمود النظام الاستعماري وعلاقات القوة. وتنظِّر من خلال عملها للصمود باعتباره ذاتية علائقية، سياسية-نفسية-عاطفية، تصوغ إمكانات جديدة للممارسة السياسية خارج الأطر السياسية المطبَّعة.',
      en: 'Faculty member at the Department of Social and Behavioral Sciences and the Institute of Women’s Studies at Birzeit University, and the former head of its Union of Professors and Employees. Her teaching and research centers on anti-colonial movements, de-colonial feminist theory and methodology and liberation psychology. Her focus has been to examine the philosophy and practice of Palestinian Sumud (steadfastness) in colonial prisons and how it disrupts the colonial order and power relation. Through her work, she theorizes this Sumud as a relational, political-psycho-affective subjectivity that forges new possibilities for political praxis outside normalized political frameworks.',
    },
  },
  'George Giacaman': {
    photo: 'assets/people/giacaman.webp',
    cutout: true,
    bio: {
      ar: 'عضو هيئة تدريس معتمد في جامعة بيرزيت. عمل سابقا كرئيس لدائرة الفلسفة والدراسات الثقافية وكعميد لكلية الآداب، وكعميد مؤسس لكلية الدراسات العليا في نفس الجامعة. متخصص في الفلسفة وتاريخها بما في ذلك الفلسفة الإسلامية مع اهتمام خاص بالغزالي وابن رشد. له عدة دراسات منشورة في دوريات متخصصة ومؤلف و/او محرر لأربعة كتب، ويكتب التحليل السياسي وحول قضايا مجتمعية لعدد من وسائل الإعلام الفلسطينية والعربية والأجنبية.',
      en: 'Faculty member at Birzeit University. Served in the past as Chair of the Department of Philosophy and Cultural Studies, and Dean of the Faculty of Arts, and Founding Dean, Faculty of Graduate Studies at BZU. Specializes in Philosophy and its history including Islamic Philosophy with special interest in Ghazali and Averroes. He has published several studies in specialized journals, and author and/or editor of four books, and writes on current issues for Palestinian, Arab and international papers and media outlets.',
    },
  },
  'طلال شهوان': {
    photo: 'assets/people/shahwan.webp',
    cutout: true,
    bio: {
      ar: 'رئيس جامعة بيرزيت. حاصل على درجة الدكتوراه في الكيمياء من جامعة بيلكنت. شغل سابقاً عدة مناصب في جامعة بيرزيت، منها نائب الرئيس للشؤون الأكاديمية، وعميد كلية الدراسات العليا ورئيس لجنة البحث العلمي، ورئيس دائرة الكيمياء. تشمل أنشطته البحثية التطبيقات البيئية لتقنية الحديد النانوي، وامتزاز الملوثات المائية على المواد الطبيعية والمصنعة، والتشكيل المورفولوجي للكربونات. حصل على عدد من المنح والجوائز، وتم تصنيفه بانتظام في قوائم تحليل ستانفورد-إلسيفيير لأفضل 2٪ من باحثي العالم الأكثر اقتباساً.',
      en: 'President of Birzeit University. He obtained his PhD degree in Chemistry from Bilkent University. Previously served at Birzeit University as Vice President for Academic Affairs, Dean of the Faculty of Graduate Studies and Head of Scientific Research Committee, and Chairperson of the Department of Chemistry. His research involves surface chemistry, radiochemistry, and physical chemistry. He received a number of honours, scholarships and awards, and was constantly ranked in the Stanford-Elsevier analysis lists of the top 2% of the most cited world scientists.',
    },
  },
  'Bram J. De Smet': {
    photo: 'assets/people/de-smet.webp',
    cutout: true,
    bio: {
      ar: 'حاصل على درجة الدكتوراه في دراسات السلام والنزاعات. تناولت أبحاثه للدكتوراه المحو التدريجي لهوية الشعوب الأصلية وفاعليتها ومعارفها، محللاً هذه العمليات بوصفها أشكالاً من الإبادة الجماعية بالاستنزاف، التي تتكرس من خلال سياسات الجسد والسلطة الحيوية. ويركز مشروعه لما بعد الدكتوراه على كيفية تعامل حركات التضامن مع الإرهاق واليأس والقمع، مع الحفاظ على منظومات الرعاية والدعم، وعلى أثر تواطؤ الدولة في إعادة تشكيل الرؤى السياسية للناشطين وتصوراتهم للديمقراطية.',
      en: 'Holds a PhD in Peace and Conflict Studies. His PhD research delved into the slow erasure of Indigenous peoples’ identity, agency and episteme, examining these processes as forms of genocide by attrition sustained through body politics and biopower. His postdoctoral project looks at how solidarity navigates exhaustion, despair and oppression while maintaining infrastructures of care and how state complicity reshaped activists’ political perspectives and democratic imaginaries.',
    },
  },
  'Basem Izbidi': {
    photo: 'assets/people/izbidi.webp?v=2',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في دائرة العلوم السياسية في جامعة بيرزيت. عمل مديراً لبرنامج الماجستير في الديمقراطية وحقوق الإنسان في معهد مواطن. كما عمل سابقاً مديراً لقسم التنمية السياسية والتخطيط في جامعة النجاح الوطنية.',
      en: 'Faculty Member at the Department of Political Science at Birzeit University. Served as the director of the MA Programme of Democracy and Human Rights. He previously served as director of the MA programme in Planning & Political Development at An-Najah National University.',
    },
  },
  'ياسمين الجعبة': {
    photo: 'assets/people/jubeh.webp?v=2',
    cutout: true,
    bio: {
      ar: 'باحثة متدربة في معهد مواطن للديمقراطية وحقوق الإنسان، وطالبة ماجستير في برنامج الديمقراطية وحقوق الإنسان.',
      en: 'Trainee Researcher at Muwatin Institute for Democracy and Human Rights and Master’s student in the Democracy and Human Rights Program at Birzeit University.',
    },
  },
  'Santosh Kumar': {
    photo: 'assets/people/kumar.webp?v=2',
    cutout: true,
    bio: {
      ar: 'باحث في مركز الدراسات العربية والأفريقية، وكلية دراسات اللغات والآداب والدراسات الثقافية، بجامعة جواهر لال نهرو، نيودلهي. يعمل في مجال الأدب المقارن ما بعد الاستعمار في الهند وفلسطين، مع التركيز على روايات غسان كنفاني والكاتب الهندي الماركسي بهيشام ساهني',
      en: 'Research Scholar at the Centre of Arabic and African Studies, and the School of Language, Literature and Culture Studies, in Jawaharlal Nehru University, New Delhi, India. Works in the field of postcolonial comparative literature, focusing on India and Palestine, with particular emphasis on the novels of Ghassan Kanafani and Indian Marxist writer Bhisham Sahni.',
    },
  },
  'Rahaf Salahat': {
    photo: 'assets/people/salahat.webp',
    cutout: true,
    bio: {
      ar: 'عضو الهيئة الأكاديمية في دائرة الفلسفة والدراسات الثقافية في جامعة بيرزيت، وحاصلة على درجة الماجستير في دراسات الشرق الأدنى من جامعة نيويورك.',
      en: 'Faculty member at the Department of Philosophy and Cultural Studies at Birzeit University. She holds a Master’s in Near Eastern Studies from New York University.',
    },
  },
  'Mohammad Allahham': {
    photo: 'assets/people/allahham.webp',
    cutout: true,
    bio: {
      ar: 'طالب دكتوراه في السنة الثانية في برنامج حقوق الإنسان والسياسة العالمية والاستدامة: المنظورات القانونية والفلسفية، في المدرسة الجامعية العليا سانت آنا للدراسات المتقدمة، بيزا، إيطاليا',
      en: 'Second-year PhD Candidate in Human Rights, Global Politics and Sustainability: Legal and Philosophical Perspectives at Sant\'Anna School of Advanced Studies, Pisa, Italy.',
    },
  },
  'حياة الطويل': {
    photo: 'assets/people/altaweel.webp',
    cutout: true,
    bio: {
      ar: 'خريجة علوم سياسية من جامعة الخليل بتقدير امتياز، لدي خبرة في إعداد أوراق السياسات والعمل المجتمعي مع مؤسسات فلسطينية. أهتم بقضايا النيوليبرالية وتحولات النظام الدولي وحركات التضامن والعدالة الاجتماعية.',
      en: 'A political science graduate from Hebron University, with distinction. Has experience in drafting policy papers and engaging in community work with Palestinian organizations. My interests lie in issues surrounding neoliberalism, shifts in the international order, solidarity movements, and social justice.',
    },
  },
  'إسلام نصر': {
    photo: 'assets/people/islam.webp',
    cutout: true,
    bio: {
      ar: 'باحث في العلوم الاجتماعية، وحاصل على درجة الماجستير في علم الاجتماع من جامعة بيرزيت.',
      en: 'A social science researcher holding a Master’s degree in Sociology from Birzeit University.',
    },
  },
  'Eman AlAsah': {
    photo: 'assets/people/alasah.webp',
    cutout: true,
    bio: {
      ar: 'باحثة مساعدة ومنسقة في مبادرة كرامة، وعضو هيئة أكاديمية في دائرة الفلسفة والدراسات الثقافية في جامعة بيرزيت، متخصصة في دراسات ما بعد الاستعمار والدراسات الثقافية. حاصلة على درجة الماجستير من جامعة دورهام، ودرجة الدكتوراه في دراسات ما بعد الاستعمار من جامعة نورثمبريا في نيوكاسل. تتركز اهتماماتها البحثية على قضايا الاستعمار وما بعد الاستعمار وإنتاج المعرفة.',
      en: 'Assistant researcher and coordinator at the Dignity Initiative and an adjunct faculty member in the Department of Philosophy and Cultural Studies at Birzeit University. She specializes in postcolonial and cultural studies. She holds a Master’s degree from Durham University and a PhD in Postcolonial Studies from Northumbria University in Newcastle. Her research interests focus on colonialism and post-colonialism and the production of knowledge.',
    },
  },
  'Nimer Sultany': {
    photo: 'assets/people/sultany.webp',
    cutout: true,
    bio: {
      ar: 'باحث قانوني وأكاديمي ومؤلف، وبروفيسور في القانون في كلية الدراسات الشرقية والأفريقية (سواس) بجامعة لندن. كما يرأس مركز الدراسات الفلسطينية في جامعة سواس، ويتولى منصب رئيس تحرير كتاب فلسطين السنوي للقانون الدولي.',
      en: 'Legal scholar, academic, and author, he is a professor of law at the School of Oriental and African Studies (SOAS), University of London. He also directs the Centre for Palestine Studies at SOAS and serves as editor-in-chief of the "Palestine Yearbook of International Law."',
    },
  },
  'Joyce Kashou': {
    photo: 'assets/people/kashou.webp',
    cutout: true,
    bio: {
      ar: 'مسؤولة البرامج في معهد مواطن للديمقراطية وحقوق الإنسان في جامعة بيرزيت. حاصلة على درجة الماجستير في المساواة وحقوق الإنسان من جامعة غلاسغو ودرجة ماجستير ثانية في التنمية والنوع الاجتماعي من جامعة بيرزيت.',
      en: 'Programmes Officer at Muwatin Institute for Democracy and Human Rights – Birzeit University. Holds two MA degrees in Equality and Human Rights from the University of Glasgow, and Gender and Development from Birzeit University. Ms. Kashou has previously worked as a researcher focusing on social and political research.',
    },
  },
  'Yara Al Hindi': {
    bio: {
      ar: 'باحثة مهتمة بتقديم العلوم ضمن سياقاتها المختلفة. حاصلة على درجة البكالوريوس في التمويل الاكتواري من جامعة بيرزيت، ولديها خبرة مهنية في قطاع التكنولوجيا المالية.',
      en: 'Researcher with an interest in contextualizing science. Holds a bachelor’s degree in Actuarial Finance from Birzeit University and has professional experience in the financial technology industry',
    },
  },
  'Stefania Vlachou': {
    photo: 'assets/people/vlachou.webp',
    cutout: true,
    bio: {
      ar: 'حاصلة على شهادة في القانون ودرجة الماجستير في القانون الدولي العام من الجامعة الوطنية والكابوديسترية في أثينا، وماجستير في القانون من جامعة ماكغيل، وهي حالياً طالبة دكتوراه في جامعة ماكغيل، حيث يركز بحثها على استمرارية العلاقة بين الليبرالية والفاشية، وعلى القانون بوصفه أداة للمقاومة.',
      en: 'Holds a Law degree and an LL.M. in Public International Law from the National & Kapodistrian University of Athens, a Master of Laws from McGill University and is currently a PhD student at McGill University focusing on the continuity between liberalism and fascism and on the law as resistance.',
    },
  },
};

// Bio text with [text](url) links: as HTML links (popup), or as plain text (cards)
const BIO_LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
const bioPlain = (s) => String(s).replace(BIO_LINK, '$1');
const bioLinked = (s) => escName(s).replace(BIO_LINK, '<a href="$2" target="_blank" rel="noopener">$1</a>');

// Everyone's name in both languages, spelt as in the final programme. Keys are the names used above.
const NAMES = {
  'مضر قسيس': ['مضر قسّيس', 'Mudar Kassis'],
  'طلال شهوان': ['طلال شهوان', 'Talal Shahwan'],
  'Andrea Sangiovanni': ['أندريا سانجوفاني', 'Andrea Sangiovanni'],
  'Salim Vally': ['سليم فالي', 'Salim Vally'],
  'Basem Izbidi': ['باسم الزبيدي', 'Basem Ezbidi'],   // spelt Ezbidi in the final programme (EN 261119)
  'George Giacaman': ['جورج جقمان', 'George Giacaman'],
  'Basil Farraj': ['باسل فرّاج', 'Basil Farraj'],
  'Lena Meari': ['لينة ميعاري', 'Lena Meari'],
  'Rahaf Salahat': ['رهف صلاحات', 'Rahaf Salahat'],
  'Jannis Julien Grimm': ['يانيس جوليان غريم', 'Jannis Julien Grimm'],
  'Bram J. De Smet': ['برام دي سميت', 'Bram J. De Smet'],
  'ياسمين الجعبة': ['ياسمين جعبة', 'Yasmeen Jubeh'],
  'Santosh Kumar': ['سانتوش كمار', 'Santosh Kumar'],
  'Sardar Saadi': ['سردار سعدي', 'Sardar Saadi'],
  'Yara Al Hindi': ['يارا الهندي', 'Yara Al Hindi'],
  'Bayan M. Arqawi': ['بيان عرقاوي', 'Bayan M. Arqawi'],
  'Tareq Sadeq': ['طارق صادق', 'Tareq Sadeq'],
  'حسن ايوب': ['حسن أيّوب', 'Hasan Ayoub'],
  'Stefania Vlachou': ['ستيفانيا ڤلاخو', 'Stefania Vlachou'],
  'خالدة جرار': ['خالدة جرّار', 'Khalida Jarrar'],
  'Mohammad Allahham': ['محمد اللحّام', 'Mohammad Allahham'],
  'أسيل حسين': ['أسيل حسين', 'Aseel Hussain'],
  'حياة الطويل': ['حياة الطويل', 'Hayat AlTaweel'],
  'Diego Checa Hidalgo': ['دييغو تشيكا إيدالغو', 'Diego Checa Hidalgo'],
  'Belén Habboob Martos': ['بيلين حبّوب مارتوس', 'Belén Habboob Martos'],
  'Nadia Hindi Mediavilla': ['نادية هندي ميدياڤيا', 'Nadia Hindi Mediavilla'],
  'Tamara Tamimi': ['تمارا تميمي', 'Tamara Tamimi'],
  'القسيس منذر اسحق': ['منذر اسحق', 'Munther Isaac'],
  'رفعت قسيس': ['رفعت قسّيس', 'Rifat Kassis'],
  'Thalia Kruger': ['ثاليا كروجر', 'Thalia Kruger'],
  'Eman AlAsah': ['إيمان العصا', 'Eman AlAsah'],
  'إسلام نصر': ['إسلام نصر', 'Islam Nasr'],
  'Nimer Sultany': ['نمر سلطاني', 'Nimer Sultany'],
  'Joyce Kashou': ['جويس قشوع', 'Joyce Kashou'],
};
for (const [key, [ar, en]] of Object.entries(NAMES)) {
  PROFILES[key] = PROFILES[key] || {};
  PROFILES[key].name = { ar, en };
}

// A person's name: if PROFILES gives it in both languages, both are written and the language toggle shows one
const escName = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nameHtml = (person) => {
  const n = PROFILES[person] && PROFILES[person].name;
  if (!n || !n.ar || !n.en) return escName(person);
  return `<span data-i18n="ar" lang="ar" dir="rtl">${escName(n.ar)}</span><span data-i18n="en" lang="en" dir="ltr">${escName(n.en)}</span>`;
};
const nameIn = (person, lang) => (PROFILES[person] && PROFILES[person].name && PROFILES[person].name[lang]) || person;

// Sorting participants by family name, in the page language. The key is the last part of the written
// name (minus any leading title); a few compound surnames get an explicit key so they sort on the
// right part (e.g. the first of two Spanish surnames). For Arabic, tashkeel and a leading "ال" are
// dropped so names sort by the root letter.
const SORT_FAMILY = {
  'Bram J. De Smet': { ar: 'دي سميت', en: 'De Smet' },
  'Diego Checa Hidalgo': { ar: 'تشيكا', en: 'Checa' },
  'Belén Habboob Martos': { ar: 'حبوب', en: 'Habboob' },
  'Nadia Hindi Mediavilla': { ar: 'هندي', en: 'Hindi' },
};
const stripTashkeel = (s) => s.replace(/[ً-ْٰـ]/g, '');
const familyKey = (person, lang) => {
  const ov = SORT_FAMILY[person];
  let key = (ov && ov[lang]) || nameIn(person, lang).trim().split(/\s+/).pop();
  if (lang === 'ar') key = stripTashkeel(key).replace(/^ال/, '').replace(/^[أإآ]/, 'ا');
  return key;
};
const byFamily = (lang) => (p, q) =>
  familyKey(p.person, lang).localeCompare(familyKey(q.person, lang), lang === 'ar' ? 'ar' : 'en');

// The opening of a bio for a card: cut at a word boundary so it fits beside the photo (the popup has the rest)
const cardSnippet = (text, max = 85) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s،,.;:]+$/, '') + '…';
};
const cardBio = (p) => {
  if (!p.bio) return '';
  const one = (lang) => {
    const b = typeof p.bio === 'string' ? { text: p.bio, lang: null } : bioFor(p, lang);
    return b ? `<span class="card-bio" data-i18n="${lang}"${b.lang ? ` lang="${b.lang}" dir="${b.lang === 'ar' ? 'rtl' : 'ltr'}"` : ''}>${escName(cardSnippet(bioPlain(b.text)))}</span>` : '';
  };
  return one('ar') + one('en');
};

// Picks the bio in the page language, or the other language if that is all there is
const bioFor = (p, lang) => {
  if (!p || !p.bio) return null;
  if (typeof p.bio === 'string') return { text: p.bio, lang: null };
  const other = lang === 'ar' ? 'en' : 'ar';
  if (p.bio[lang]) return { text: p.bio[lang], lang };
  if (p.bio[other]) return { text: p.bio[other], lang: other };
  return null;
};

(() => {
  const abstractsEl = document.getElementById('abstracts-list');
  const participantsEl = document.getElementById('participants-list');
  const dirOf = (lang) => (lang === 'ar' ? 'rtl' : 'ltr');
  const T = {
    ar: { speaking: 'المداخلة', abstract: 'الملخص', close: 'إغلاق', prev: 'السابق', next: 'التالي', readAbstract: 'الملخص', back: 'العودة إلى', prevAbs: 'الملخص السابق', nextAbs: 'الملخص التالي', share: 'مشاركة الرابط', copied: 'تم نسخ الرابط' },
    en: { speaking: 'Intervention', abstract: 'Abstract', close: 'Close', prev: 'Previous participant', next: 'Next participant', readAbstract: 'Abstract', back: 'Back to', prevAbs: 'Previous abstract', nextAbs: 'Next abstract', share: 'Share link', copied: 'Link copied' },
  };
  const uiLang = () => document.body.dataset.lang || 'ar';
  const esc = escName; // same escaping as the name helpers above
  const pendingLabel = { ar: 'العنوان قيد الإعداد', en: 'Title to be announced' };
  const pendingGist = { ar: 'الملخص قيد الإعداد.', en: 'Abstract to be announced.' };
  const authorsOf = (a) => (a.authors || [a.name]).filter((p) => !HIDDEN.has(p));

  // The avatar shows the first letter of the name itself, not of a title such as القسيس
  const initialOf = (name) => name.replace(/^القسيس\s+/, '').trim().charAt(0);

  // Floating card (native <dialog>: Esc, backdrop and focus handling come for free); used for people and abstracts
  const dlg = document.createElement('dialog');
  dlg.className = 'profile-dialog';
  document.body.appendChild(dlg);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // ----- Links to a single abstract or person -----
  // An open popup puts its own link in the address bar (#abstract-<id> / #participant-<name>), so copying
  // the address or pressing the share button gives a link that opens the same popup. Closing it puts back
  // the address the page had before.
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const personSlug = (person) => slug(nameIn(person, 'en')) || encodeURIComponent(person);
  const linkFor = (hash) => `${location.origin}${location.pathname}?lang=${uiLang()}#${hash}`;
  const POPUP_HASH = /^#(abstract|participant)-/;
  let homeUrl = null; // the address before a popup replaced it
  const setUrl = (hash) => {
    if (homeUrl === null) {
      // Arrived through a shared link: closing the popup leaves the reader on that section, not on the link
      const h = location.hash.replace(/^#abstract-.*/, '#abstracts').replace(/^#participant-.*/, '#participants');
      homeUrl = location.pathname + location.search + h;
    }
    history.replaceState(null, '', linkFor(hash));
  };
  dlg.addEventListener('close', () => {
    if (homeUrl !== null) history.replaceState(null, '', homeUrl);
    homeUrl = null;
  });
  const shareIcon = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/></svg>';
  const shareBtn = (ui) => `<button class="profile-share" type="button" aria-label="${ui.share}" title="${ui.share}">${shareIcon}<span class="profile-share-done" role="status">${ui.copied}</span></button>`;
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return; } catch (_) { /* older browsers: fall through */ }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    dlg.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  };
  // Phones and tablets get their own share sheet; elsewhere the link is copied
  const bindShare = (title) => {
    const btn = dlg.querySelector('.profile-share');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const url = location.href;
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        try { await navigator.share({ title, url }); } catch (_) { /* dismissed */ }
        return;
      }
      await copyText(url);
      btn.classList.add('is-done');
      clearTimeout(btn.doneTimer);
      btn.doneTimer = setTimeout(() => btn.classList.remove('is-done'), 2000);
    });
  };

  // Previous / next arrows; `list` is the sequence to step through
  const addNav = (labels, go) => {
    dlg.insertAdjacentHTML('beforeend', `
      <button class="profile-nav profile-prev" type="button" aria-label="${labels[0]}"><span aria-hidden="true" dir="ltr">${uiLang() === 'ar' ? '›' : '‹'}</span></button>
      <button class="profile-nav profile-next" type="button" aria-label="${labels[1]}"><span aria-hidden="true" dir="ltr">${uiLang() === 'ar' ? '‹' : '›'}</span></button>`);
    dlg.querySelector('.profile-prev').addEventListener('click', () => go(-1));
    dlg.querySelector('.profile-next').addEventListener('click', () => go(1));
    dlg.onkeydown = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      // In Arabic, "next" is to the left
      const forward = uiLang() === 'ar' ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
      go(forward ? 1 : -1);
    };
  };
  const show = () => {
    dlg.querySelector('.profile-close').addEventListener('click', () => dlg.close());
    if (!dlg.open) dlg.showModal();
    dlg.focus();
  };

  // A person's card. `a` is their paper (or { noPaper: true } for hosts, chairs and keynote speakers).
  const openProfile = (person, a = { noPaper: true, lang: 'ar' }) => {
    const p = PROFILES[person] || {};
    const lang = uiLang();
    const ui = T[lang];
    const bio = bioFor(p, lang);
    const shown = nameIn(person, lang);
    dlg.className = 'profile-dialog';
    dlg.classList.toggle('has-cutout', !!p.cutout);
    const avatar = p.photo
      ? `<img class="profile-photo" src="${esc(p.photo)}" alt="">`
      : `<div class="profile-photo profile-initial" aria-hidden="true">${esc(initialOf(shown))}</div>`;
    const nameLang = p.name ? lang : a.lang;
    const nameTag = `<h3 class="profile-name" lang="${nameLang}" dir="${dirOf(nameLang)}">${esc(shown)}</h3>`;
    const bioTag = bio ? `<p class="profile-bio"${bio.lang ? ` lang="${bio.lang}" dir="${dirOf(bio.lang)}"` : ''}>${bioLinked(bio.text)}</p>` : '';
    // "Intervention": the paper title, which opens its abstract
    const t = a.noPaper ? null : titleIn(a, lang);
    const role = a.noPaper ? roleOf(person, lang) : null;
    const paperTag = a.noPaper ? (role ? `
      <div class="profile-paper-card is-role">
        <span class="profile-kicker">${ui.speaking}</span>
        <span class="profile-paper-quote">${esc(role)}</span>
      </div>` : '') : `
      <a class="profile-paper-card" href="#abs-${a.id}">
        <span class="profile-kicker">${ui.speaking}</span>
        <span class="profile-paper-quote" lang="${t ? t.lang : lang}" dir="${dirOf(t ? t.lang : lang)}">${esc(t ? t.text : pendingLabel[lang])}</span>
        <span class="profile-paper-go">${ui.readAbstract}</span>
      </a>`;
    dlg.innerHTML = p.cutout
      ? `
      <button class="profile-close" type="button" aria-label="${ui.close}">×</button>
      ${shareBtn(ui)}
      ${nameTag}
      <div class="profile-body">
        <span class="profile-float-spacer"></span>
        <img class="profile-cutout" src="${esc(p.photo)}" alt="" style="shape-outside: url('${esc(p.photo)}')">
        ${bioTag}
        ${paperTag}
      </div>`
      : `
      <button class="profile-close" type="button" aria-label="${ui.close}">×</button>
      ${shareBtn(ui)}
      ${avatar}
      ${nameTag}
      ${bioTag}
      ${paperTag}`;
    // Previous / next participant (in the order they are listed on the page); not for people outside that list
    const idx = PEOPLE.findIndex((x) => x.person === person);
    if (idx >= 0) {
      addNav([ui.prev, ui.next], (step) => {
        const n = PEOPLE[(idx + step + PEOPLE.length) % PEOPLE.length];
        openProfile(n.person, n.a);
      });
    } else {
      dlg.onkeydown = null;
    }
    dlg.querySelector('.profile-paper-card')?.addEventListener('click', (e) => { e.preventDefault(); openAbstract(a, person); });
    setUrl(`participant-${personSlug(person)}`);
    bindShare(shown);
    show();
    const img = dlg.querySelector('.profile-body .profile-cutout');
    if (img) { fitFloat(); if (!img.complete) img.addEventListener('load', fitFloat, { once: true }); }
  };

  // What someone without a paper does at the conference, read from the programme below
  // (opening remarks, a keynote, or chairing a session), in the given language
  const roleOf = (person, lang) => {
    const tag = `{{${person}}}`;
    for (const day of DAYS) {
      for (const item of day.items) {
        if (item.chair === person) {
          const s = item[lang];
          return lang === 'ar'
            ? `رئاسة ${s.label.replace(/:$/, '')}: ${s.title}`
            : `Chair, ${s.label.replace(/:$/, '')}: ${s.title}`;
        }
        if (item.keynote && item.ar.includes(tag)) {
          return lang === 'ar' ? item.ar.replace(`كلمة ${tag} `, 'الكلمة ') : item.en.replace(` by ${tag}`, '');
        }
        if (item.lines && item.lines.ar.some((l) => l.includes(tag))) return lang === 'ar' ? 'كلمة افتتاحيّة' : item.en;
      }
    }
    return null;
  };

  // An abstract's card: title, the authors (each opens their card), and the abstract itself.
  // `from` is the person whose card it was opened from; the sheet then offers a way back to that card.
  const openAbstract = (a, from = null) => {
    const lang = uiLang();
    const ui = T[lang];
    const t = titleIn(a, lang);
    // The full abstract in the page language (falling back to the other one), else the gist
    const full = a.abstract && (typeof a.abstract === 'string'
      ? { text: a.abstract, lang: a.lang }
      : a.abstract[lang] ? { text: a.abstract[lang], lang }
      : { text: a.abstract[lang === 'ar' ? 'en' : 'ar'], lang: lang === 'ar' ? 'en' : 'ar' });
    const text = full ? full.text : a.gist;
    const textLang = full ? full.lang : a.lang;
    const body = text
      ? `<div class="abstract-text" lang="${textLang}" dir="${dirOf(textLang)}">${text.split(/\n\s*\n/).map((para) => `<p>${esc(para)}</p>`).join('')}</div>`
      : `<div class="abstract-text is-empty">${pendingGist[lang]}</div>`;
    dlg.className = 'profile-dialog abstract-dialog';
    // A sheet of paper on the backdrop: long abstracts lengthen the sheet and the whole view scrolls, like a page
    dlg.innerHTML = `
      <article class="abstract-sheet">
        <button class="profile-close" type="button" aria-label="${ui.close}">×</button>
        ${shareBtn(ui)}
        ${from ? `<button class="abstract-back" type="button"><span aria-hidden="true" dir="ltr">${lang === 'ar' ? '›' : '‹'}</span> ${ui.back} ${esc(nameIn(from, lang))}</button>` : ''}
        <header class="abstract-head">
          <span class="profile-kicker">${ui.abstract}</span>
          <h3 class="abstract-title" lang="${t ? t.lang : lang}" dir="${dirOf(t ? t.lang : lang)}">${esc(t ? t.text : pendingLabel[lang])}</h3>
          <p class="abstract-names">${speakersHtml(a, lang)}</p>
        </header>
        ${body}
      </article>`;
    dlg.scrollTop = 0;
    dlg.querySelectorAll('.abstract-names .person-link').forEach((b) => {
      b.addEventListener('click', () => openProfile(b.dataset.person, a));
    });
    dlg.querySelector('.abstract-back')?.addEventListener('click', () => openProfile(from, a));
    const idx = ABSTRACTS.indexOf(a);
    addNav([ui.prevAbs, ui.nextAbs], (step) => openAbstract(ABSTRACTS[(idx + step + ABSTRACTS.length) % ABSTRACTS.length]));
    setUrl(`abstract-${a.id}`);
    bindShare(t ? t.text : document.title);
    show();
  };

  // A clickable name, written in the given language
  const personLink = (person, lang) =>
    `<button class="person-link" type="button" data-person="${esc(person)}">${esc(nameIn(person, lang))}</button>`;
  // A paper's speakers, joined the way the programme writes them ("A وB وC" / "A, B, and C")
  const speakersHtml = (a, lang) => {
    const names = authorsOf(a).map((p) => personLink(p, lang));
    if (lang === 'ar') return names.join(' و');
    if (names.length < 3) return names.join(' and ');
    return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
  };

  // The photo sits in the bottom-left corner and the text flows around the person's outline, using the space above the head.
  // A float can't be pinned to the bottom, so an invisible spacer above it is sized to push it down
  // until its bottom lines up with the end of the text.
  const fitFloat = () => {
    const body = dlg.querySelector('.profile-body');
    if (!body) return;
    const sp = body.querySelector('.profile-float-spacer');
    const img = body.querySelector('.profile-cutout');
    if (window.matchMedia('(max-width: 640px)').matches || !img.offsetHeight) { sp.style.height = '0px'; return; }
    const ph = img.offsetHeight;
    const textEnd = () => {
      const last = body.lastElementChild;
      return last.offsetTop + last.offsetHeight + parseFloat(getComputedStyle(last).marginBottom || 0) - body.offsetTop;
    };
    let h = 0;
    sp.style.height = '0px';
    for (let i = 0; i < 8; i++) {
      const next = Math.max(0, textEnd() - ph);
      if (Math.abs(next - h) < 1) break;
      h = next;
      sp.style.height = `${h}px`;
    }
    if (textEnd() > h + ph) sp.style.height = `${textEnd() - ph}px`;
  };
  window.addEventListener('resize', () => { if (dlg.open) fitFloat(); });
  const PEOPLE = []; // the participants in display order; filled (and re-sorted) by renderParticipants
  const participantCards = [];
  const seenPerson = new Set();

  for (const a of ALL_ENTRIES) {
    if (participantsEl) {
      for (const person of authorsOf(a)) {
        if (seenPerson.has(person)) continue;
        seenPerson.add(person);
        const card = document.createElement('div');
        card.className = 'participant-card';
        const prof = PROFILES[person];
        if (prof && prof.cutout) {
          // Photo card: the photo floats under the name and the bio wraps around the person's outline
          card.classList.add('has-cutout');
          // Deferred: the photos are the page's heaviest asset and Participants is its last section,
          // so they load as the reader approaches instead of competing with the first screen.
          const media = `<img class="cutout" src="${esc(prof.photo)}" alt="" loading="lazy" decoding="async" style="shape-outside: url('${esc(prof.photo)}')">`;
          card.innerHTML = `
            <button class="person-btn" type="button">
              <span class="name" lang="${a.lang}" dir="${dirOf(a.lang)}">${nameHtml(person)}</span>
              <span class="card-figure">${media}${cardBio(prof)}${prof.bio ? `<span class="card-more"><span data-i18n="ar">المزيد</span><span data-i18n="en" lang="en" dir="ltr">Read more</span></span>` : ''}</span>
            </button>`;
        } else {
          // Placeholder card (no photo yet): a large initial and the name, centred, the same size as a
          // photo card, so the list stays one even alphabetical grid. It becomes a photo card once added.
          card.classList.add('is-placeholder');
          const av = prof && prof.photo
            ? `<img class="ph-avatar ph-photo" src="${esc(prof.photo)}" alt="" loading="lazy">`
            : `<span class="ph-avatar" aria-hidden="true"><span data-i18n="ar">${esc(initialOf(nameIn(person, 'ar')))}</span><span data-i18n="en">${esc(initialOf(nameIn(person, 'en')))}</span></span>`;
          card.innerHTML = `
            <button class="person-btn" type="button">
              ${av}
              <span class="name" lang="${a.lang}" dir="${dirOf(a.lang)}">${nameHtml(person)}</span>
            </button>`;
        }
        card.querySelector('.person-btn').addEventListener('click', () => openProfile(person, a));
        participantCards.push({ person, a, card, photo: !!(prof && prof.cutout) });
      }
    }

    // Abstract cards: just the title and the speakers; the card opens the abstract
    if (abstractsEl && !a.noPaper) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'abstract-card';
      card.id = `abs-${a.id}`;
      card.innerHTML = ['ar', 'en'].map((lang) => {
        const t = titleIn(a, lang);
        const names = authorsOf(a).map((p) => esc(nameIn(p, lang)));
        const joined = lang === 'ar' ? names.join(' و') : names.length < 3 ? names.join(' and ') : `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
        return `<span class="abstract-card-inner" data-i18n="${lang}" lang="${lang}" dir="${dirOf(lang)}">
          <span class="paper-title"${t && t.lang !== lang ? ` lang="${t.lang}" dir="${dirOf(t.lang)}"` : ''}>${esc(t ? t.text : pendingLabel[lang])}</span>
          <span class="name">${joined}</span>
        </span>`;
      }).join('');
      card.addEventListener('click', () => openAbstract(a));
      abstractsEl.appendChild(card);
    }
  }

  // Participants: one even grid ordered alphabetically by family name, in the page language (re-sorting on
  // toggle), with people who have no photo yet at the end. The popup's previous / next step through the same order.
  if (participantsEl) {
    const renderParticipants = (lang) => {
      const alpha = byFamily(lang);
      const ordered = participantCards.slice().sort((p, q) => (q.photo - p.photo) || alpha(p, q));
      participantsEl.replaceChildren(...ordered.map((x) => x.card));
      PEOPLE.length = 0;
      for (const x of ordered) PEOPLE.push({ person: x.person, a: x.a });
    };
    renderParticipants(uiLang());
    document.addEventListener('langchange', (e) => renderParticipants(e.detail || uiLang()));
  }

  // ----- Programme: the final programme (Programme AR/EN, final version of 24 Nov 2026), followed exactly in each language -----
  // {{key}} in a line is a person's name (a key of NAMES), written in that language and opening their card.
  const byId = Object.fromEntries(ABSTRACTS.map((a) => [a.id, a]));
  const DAYS = [
    {
      ar: 'اليوم الأوّل - الثلاثاء، 15 كانون الأوّل/ديسمبر 2026',
      en: 'First Day - Tuesday, 15 December 2026',
      items: [
        { time: '9:00', ar: 'تسجيل', en: 'Morning Coffee and Registration' },
        { time: '9:30', ar: 'كلمات افتتاحيّة', en: 'Opening Remarks',
          lines: {
            ar: ['كلمة {{طلال شهوان}} رئيس جامعة بيرزيت', 'كلمة {{مضر قسيس}} مدير معهد مواطن للديمقراطيّة وحقوق الإنسان'],
            en: ['Address by the President of Birzeit University', 'Address by the Director of Muwatin Institute of Democracy and Human Rights'],
          } },
        { time: '10:00', keynote: true, ar: 'كلمة {{Andrea Sangiovanni}} المفتاحيّة حول قيمة التضامن', en: 'Keynote Address by {{Andrea Sangiovanni}} on The Value of Solidarity' },
        { time: '10:45', ar: 'استراحة', en: 'Break' },
        { time: '11:00', chair: 'Basem Izbidi',
          ar: { label: 'الجلسة الأولى:', title: 'كيف نفهم التضامن وكيف يعمل؟', chairLabel: 'رئيس الجلسة:' },
          en: { label: 'Session I:', title: 'How to Understand Solidarity and How it Works', chairLabel: 'Chair:' },
          papers: ['grimm', 'de-smet', 'jaaba'] },
        { time: '12:30', chair: 'George Giacaman',
          ar: { label: 'الجلسة الثانية:', title: 'أنماط تضامنيّة متجدّدة', chairLabel: 'رئيس الجلسة:' },
          en: { label: 'Session II:', title: 'Emerging Forms of Solidarity', chairLabel: 'Chair:' },
          papers: ['sultany', 'kumar', 'kruger'] },
        { time: '14:00', ar: 'غداء', en: 'Lunch' },
        { time: '14:45', chair: 'Basil Farraj',
          ar: { label: 'الجلسة الثالثة:', title: 'إرهاصات وتداعيات التضامن', chairLabel: 'رئيس الجلسة:' },
          en: { label: 'Session III:', title: 'The Precursors and Repercussions of Solidarity', chairLabel: 'Chair:' },
          papers: ['saadi', 'vlachou', 'jarrar', 'ayoub'] },
      ],
    },
    {
      ar: 'اليوم الثاني - الأربعاء، 16 كانون الأوّل/ديسمبر 2026',
      en: 'Second Day - Wednesday, 16 December 2026',
      items: [
        { time: '10:00', ar: 'قهوة', en: 'Morning Coffee and Registration' },
        { time: '10:30', keynote: true,
          ar: 'كلمة {{Salim Vally}} المفتاحيّة: أكثر من انجذاب فطريّ: فلسطين، وانكشاف الليبراليّة، وواجب المقاومة العالميّة',
          en: 'Keynote Address by {{Salim Vally}}: More Than a Visceral Tug: Palestine, the Unravelling of Liberalism and the Imperative for Global Resistance' },
        { time: '11:15', chair: 'Lena Meari',
          ar: { label: 'الجلسة الرابعة:', title: 'التضامن حول الحقوق', chairLabel: 'رئيسة الجلسة:' },
          en: { label: 'Session IV:', title: 'Solidarity Around Rights', chairLabel: 'Chair:' },
          papers: ['allahham', 'husein', 'tawil', 'hindi-arqawi-sadeq'] },
        { time: '13:15', ar: 'غداء', en: 'Lunch' },
        { time: '14:00', chair: 'Rahaf Salahat',
          ar: { label: 'الجلسة الخامسة:', title: 'وقائع تضامنيّة', chairLabel: 'رئيسة الجلسة:' },
          en: { label: 'Session V:', title: 'Acts of Solidarity', chairLabel: 'Chair:' },
          papers: ['habboob-hindi', 'checa-hidalgo',  'ishaq-qassis', 'tamimi'] },
      ],
    },
  ];

  // The abstracts are listed in the programme's session order. Taking the order from DAYS
  // rather than from the order of ABSTRACTS keeps the two in step on their own: change a
  // session's papers above and the Abstracts section follows. A paper that is not on the
  // programme (a withdrawn one) keeps its card and is listed after the others.
  if (abstractsEl) {
    const order = DAYS.flatMap((d) => d.items.flatMap((i) => i.papers || []));
    const rank = new Map(order.map((id, i) => [id, i]));
    const rankOf = (el) => (rank.has(el.id.slice(4)) ? rank.get(el.id.slice(4)) : Infinity);
    [...abstractsEl.children]
      .sort((a, b) => rankOf(a) - rankOf(b))
      .forEach((el) => abstractsEl.appendChild(el));
  }

  const withNames = (line, lang) => esc(line).replace(/\{\{(.+?)\}\}/g, (_, key) => personLink(key.replace(/&amp;/g, '&'), lang));

  const rowHtml = (item, lang) => {
    const time = typeof item.time === 'string' ? item.time : item.time[lang];
    let body;
    let kind;
    if (item.papers) {
      const s = item[lang];
      kind = 'session';
      const papers = item.papers.map((id) => {
        const a = byId[id];
        const t = titleIn(a, lang);
        return `
          <li class="tt-paper">
            <button class="tt-paper-title" type="button" data-abs="${a.id}">${esc(t ? t.text : pendingLabel[lang])}</button>
            <span class="tt-speakers">${speakersHtml(a, lang)}</span>
          </li>`;
      }).join('');
      body = `
        <div class="tt-session-head">
          <span class="tt-session-name"><span class="tt-session-label">${esc(s.label)}</span> ${esc(s.title)}</span>
          <span class="tt-chair">${esc(s.chairLabel)} ${personLink(item.chair, lang)}</span>
        </div>
        <ul class="tt-papers">${papers}</ul>`;
    } else if (item.keynote) {
      kind = 'keynote';
      body = `<p class="tt-keynote-text">${withNames(item[lang], lang)}</p>`;
    } else {
      kind = item.lines ? 'opening' : 'break';
      body = `<p class="tt-label">${esc(item[lang])}</p>${item.lines ? `<div class="tt-lines">${item.lines[lang].map((l) => `<p>${withNames(l, lang)}</p>`).join('')}</div>` : ''}`;
    }
    return `<li class="tt-row tt-${kind}"><span class="tt-time">${time}</span><div class="tt-body">${body}</div></li>`;
  };

  const root = document.getElementById('program-days');
  if (root) {
    for (const day of DAYS) {
      const el = document.createElement('div');
      el.className = 'accordion program-day';
      el.innerHTML = `
        <button class="accordion-trigger program-day-trigger" type="button" aria-expanded="false">
          <span data-i18n="ar">${day.ar}</span>
          <span data-i18n="en" lang="en" dir="ltr">${day.en}</span>
        </button>
        <div class="accordion-panel">
          <div class="accordion-inner">
            <ol class="timetable" data-i18n="ar" lang="ar" dir="rtl">${day.items.map((it) => rowHtml(it, 'ar')).join('')}</ol>
            <ol class="timetable" data-i18n="en" lang="en" dir="ltr">${day.items.map((it) => rowHtml(it, 'en')).join('')}</ol>
          </div>
        </div>`;
      root.appendChild(el);
    }
    initAccordions(root);
    // Names open the person's card; titles open the abstract
    root.addEventListener('click', (e) => {
      const person = e.target.closest('.person-link');
      if (person) {
        const paper = ALL_ENTRIES.find((a) => authorsOf(a).includes(person.dataset.person));
        openProfile(person.dataset.person, paper || undefined);
        return;
      }
      const title = e.target.closest('.tt-paper-title');
      if (title) openAbstract(byId[title.dataset.abs]);
    });
  }

  // A shared link (#abstract-<id> or #participant-<name>): take the page to that section and open the popup,
  // so closing it leaves the reader beside the card. Also handles a link pasted into an already open tab.
  const openFromHash = () => {
    if (!POPUP_HASH.test(location.hash)) return;
    const [, kind, key] = decodeURIComponent(location.hash).match(/^#(abstract|participant)-(.+)$/);
    let card = null;
    let open = null;
    if (kind === 'abstract' && byId[key]) {
      card = document.getElementById(`abs-${key}`);
      open = () => openAbstract(byId[key]);
    } else if (kind === 'participant') {
      const x = participantCards.find((c) => personSlug(c.person) === key);
      if (x) { card = x.card; open = () => openProfile(x.person, x.a); }
    }
    if (!open) return;
    card?.scrollIntoView({ block: 'center', behavior: 'instant' });
    open();
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();

initAccordions(document);

// Hero: threads gather into a twisted cable that runs across the screen; the copy comes forward alongside.
// Drawn on a canvas and driven by a time-based spring on the scroll position, so it stays fluid at any frame rate.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileQuery = window.matchMedia('(max-width: 820px)');
  const hero = document.querySelector('.hero');
  const canvas = document.getElementById('threads');
  const visual = document.querySelector('.visual');
  const ctx = canvas.getContext('2d');

  const COLORS = ['#6B1E2E', '#1F2F4D', '#5E7A8C', '#7A8F7A', '#1B8A3F', '#C9962E'];
  const K = COLORS.length;
  const N = 36;
  const STEP = 5; // horizontal spacing between samples, in px
  const CHUNK = 10; // samples per depth-sorted piece of the cable

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);

  const rnd = (i, k) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  // Every thread is a smooth function y(x) across the whole screen, with gentle curvature only.
  // Scattered: a slow, wide drift. Gathered: one long taper into the middle that runs straight into the
  // twist (no flat stretch in between). The gathering sweeps left to right, blending the two.
  let W = 0;
  let H = 0;
  let M = 0;
  let xs = [];
  let threads = [];
  let pieces = [];
  let ambient = false;
  let lite = false; // switched on automatically if frames get expensive
  let costEma = 0;

  const build = () => {
    W = visual.clientWidth;
    H = visual.clientHeight;
    if (!W || !H) return false;
    const dpr = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(3.4e6 / (W * H)));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = mobileQuery.matches;
    ambient = !reduce;

    const Y0 = H * (mobile ? 0.5 : 0.62); // keep in step with --cable-y in the CSS
    const band = H * (mobile ? 0.36 : 0.17);
    const X0 = W * (mobile ? 0.5 : 0.46); // where the threads have fully gathered
    const XA = X0 - W * 0.14; // the twist begins to appear here, while the taper is still closing
    const XB = X0 + W * 0.1; // ...and is fully formed here
    const XS = -40;
    const XE = W + 60;
    const AMP = clamp(H * 0.05, 14, 42);
    const LAMBDA = clamp(W * 0.12, 96, 170);
    const RIB = AMP * 0.3; // half-width of a strand's ribbon of threads
    // Loose threads stay below the title: above the cable they may only rise as far as the gap to the title
    const up = mobile ? band : Math.min(band, clamp(H * 0.11, 68, 104) - 6);
    const lim = (dy) => (dy < 0 ? dy * (up / band) : dy);

    M = Math.ceil((XE - XS) / STEP) + 1;
    xs = Array.from({ length: M }, (_, j) => XS + j * STEP);
    const jRamp = Math.floor((XA - XS) / STEP);

    // Each strand orbits the cable's axis: y is its height, z (depth) decides who is in front
    const angle = (k, x) => ((x - X0) / LAMBDA) * Math.PI * 2 + (k / K) * Math.PI * 2;

    threads = [];
    pieces = [];

    for (let i = 0; i < N; i++) {
      const k = i % K;
      const off = (rnd(i, 12) - 0.5) * 2 * RIB;
      const yStart = Y0 + (rnd(i, 1) - 0.5) * 2 * band;

      // Scattered: slow drift, no small wiggles
      const base = Y0 + (rnd(i, 7) - 0.5) * 2 * band * 0.85;
      const tilt = (rnd(i, 3) - 0.5) * 2 * band * 0.8;
      const a1 = band * (0.15 + rnd(i, 5) * 0.25);
      const w1 = W * (1.4 + rnd(i, 6) * 1.2);
      const p1 = rnd(i, 4) * Math.PI * 2;

      const sc = new Float32Array(M); // scattered
      const fn = new Float32Array(M); // gathered into the middle, no twist yet
      const tw = new Float32Array(M); // the twist, added once the threads have gathered
      const Z = new Float32Array(M);
      for (let j = 0; j < M; j++) {
        const x = xs[j];
        sc[j] = Y0 + lim(base + tilt * (x / W - 0.5) + a1 * Math.sin((2 * Math.PI * x) / w1 + p1) - Y0);

        const u = smooth(clamp((x - XS) / (X0 - XS)));
        const ramp = smooth(clamp((x - XA) / (XB - XA)));
        const z = Math.cos(angle(k, x));
        Z[j] = z;
        fn[j] = Y0 + lim(yStart - Y0) * (1 - u);
        tw[j] = AMP * ramp * Math.sin(angle(k, x)) + off * ramp * (0.55 + 0.45 * z); // the ribbon narrows as the strand turns away
      }

      const th = {
        sc,
        fn,
        tw,
        Z,
        py: new Float32Array(M),
        cc: new Float32Array(M),
        jmax: 0,
        color: COLORS[k],
        width: 1.3 + rnd(i, 6) * 1.0,
        alpha: 0.82 + rnd(i, 10) * 0.18,
        ph: rnd(i, 15) * Math.PI * 2,
        delay: 0.12 * rnd(i, 16),
        dur: 0.28 + rnd(i, 17) * 0.2,
        stag: rnd(i, 11) * 0.05,
      };
      threads.push(th);

      // The approach is one piece; the cable is cut into short chunks that are depth-sorted across threads
      pieces.push({ th, j0: 0, j1: jRamp, z: -2, cable: false });
      for (let j0 = jRamp; j0 < M - 1; j0 += CHUNK) {
        const j1 = Math.min(M - 1, j0 + CHUNK);
        let z = 0;
        for (let j = j0; j <= j1; j++) z += Z[j];
        pieces.push({ th, j0, j1, z: z / (j1 - j0 + 1), cable: true });
      }
    }

    pieces.sort((a, b) => a.z - b.z);
    return true;
  };

  const draw = (p, now) => {
    ctx.clearRect(0, 0, W, H);
    const t = ambient ? now * 0.001 : 0;

    for (const th of threads) {
      const h = smooth(clamp((p - th.delay) / th.dur));
      th.jmax = Math.floor(h * (M - 1));
      for (let j = 0; j <= th.jmax; j++) {
        const f = j / (M - 1);
        // 1) the threads gather, sweeping left to right; 2) only then does the twist unwind out of the bundle
        const gather = smooth(clamp((p - 0.1 - th.stag - 0.26 * f) / 0.28));
        const twist = smooth(clamp((p - 0.42 - 0.26 * f) / 0.26));
        th.cc[j] = twist;
        let y = th.sc[j] + (th.fn[j] - th.sc[j]) * gather + th.tw[j] * twist;
        // A faint sway while the threads are still loose; it settles as they gather
        if (ambient) y += (1 - gather) * 4 * Math.sin(t * 0.6 + xs[j] * 0.003 + th.ph);
        th.py[j] = y;
      }
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const trace = (th, j0, end) => {
      const path = new Path2D();
      path.moveTo(xs[j0], th.py[j0]);
      for (let j = j0 + 1; j <= end; j++) path.lineTo(xs[j], th.py[j]);
      return path;
    };

    // Soft sheen under the loose part of each thread
    ctx.globalAlpha = 0.09;
    for (const pc of pieces) {
      if (lite || pc.cable) continue;
      const end = Math.min(pc.j1, pc.th.jmax);
      if (end - pc.j0 < 1) continue;
      ctx.strokeStyle = pc.th.color;
      ctx.lineWidth = pc.th.width * 3.4;
      ctx.stroke(trace(pc.th, pc.j0, end));
    }

    // Threads. In the cable, depth decides who is in front: nearer pieces are fuller and brighter and cast
    // a faint shadow on what they cross, so the strands read as turning around each other.
    for (const pc of pieces) {
      const { th } = pc;
      const end = Math.min(pc.j1, th.jmax);
      if (end - pc.j0 < 1) continue;
      const path = trace(th, pc.j0, end);

      let width = th.width;
      let alpha = th.alpha;
      if (pc.cable) {
        const s = th.cc[Math.min(end, pc.j0 + (pc.j1 - pc.j0 >> 1))];
        const z = pc.z;
        width = th.width * (1 + s * 0.28 * z);
        alpha = th.alpha * (1 - s * 0.22 * (1 - z) * 0.5);
        const edge = s * (z + 1) * 0.5;
        if (!lite && edge > 0.12) {
          ctx.globalAlpha = 0.16 * edge;
          ctx.strokeStyle = '#1E1B17';
          ctx.lineWidth = width + 1.8;
          ctx.stroke(path);
        }
      }
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = th.color;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
    ctx.globalAlpha = 1;
  };

  const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
  const REVEAL_AT = [-0.12, -0.08, -0.04, 0]; // edition, title, dates, how to attend (all fully shown on the first screen)

  // Copy comes forward out of the screen
  const updateCopy = (p) => {
    reveals.forEach((node) => {
      const t = smooth(clamp((p - REVEAL_AT[Number(node.dataset.reveal) || 0]) / 0.3));
      node.style.opacity = t;
      node.style.transform = t >= 1 ? '' : `translateY(${(1 - t) * 14}px) scale(${0.84 + 0.16 * t})`;
      node.style.filter = t >= 1 ? '' : `blur(${(1 - t) * 10}px)`;
    });
  };

  let heroTotal = 0;
  const measure = () => {
    heroTotal = hero.offsetHeight - window.innerHeight;
  };
  const INTRO_DELAY = 250;
  const INTRO_LEN = 3600;
  const progress = () => {
    if (reduce) return 1;
    // The threads play on their own when the page opens, on every screen size; the
    // homepage is pinned and the sections scroll over it rather than driving the draw.
    return clamp((performance.now() - loadedAt - INTRO_DELAY) / INTRO_LEN);
  };

  let current = 0;
  let lastDrawn = -1;
  const loadedAt = performance.now();

  const redraw = (now = performance.now()) => {
    const t0 = performance.now();
    draw(current, now);
    // If drawing costs more than ~9 ms for a while, drop the sheen and edge strokes
    costEma = costEma ? costEma * 0.9 + (performance.now() - t0) * 0.1 : performance.now() - t0;
    if (!lite && costEma > 9) lite = true;
    if (current !== lastDrawn) updateCopy(current);
    lastDrawn = current;
  };

  if (reduce) {
    hero.classList.add('static');
    document.querySelectorAll('.reveal').forEach((node) => node.classList.add('static', 'in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );
    document.querySelectorAll('.reveal').forEach((node) => io.observe(node));

    // Cards enter one by one as they come into view (see "Entrance choreography" in the CSS).
    // Cards that arrive in the same moment ripple in 70 ms apart, at most four steps.
    const cardIo = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, k) => {
            const card = e.target;
            const delay = Math.min(k, 4) * 70;
            card.style.setProperty('--d', `${delay}ms`);
            card.classList.add('shown');
            cardIo.unobserve(card);
            setTimeout(() => { card.classList.add('settled'); card.style.removeProperty('--d'); }, delay + 550);
          });
      },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' }
    );
    document.querySelectorAll('.reveal .participant-card, .reveal .abstract-card').forEach((card) => cardIo.observe(card));
  }

  // A time-based spring carries the drawing towards the intro's progress, so the motion stays
  // fluid at any frame rate. The loop runs only while something is still moving: see `frame`.
  let last = performance.now();
  let lastSway = 0;
  let running = false;
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const target = progress();
    const tau = now - loadedAt < 2600 ? 0.5 : 0.2; // a slower, softer arrival during the intro
    current += (target - current) * (1 - Math.exp(-dt / tau));
    if (Math.abs(target - current) < 0.0003) current = target;

    const onScreen = window.scrollY < heroTotal + window.innerHeight * 2;
    const swaying = ambient && current < 0.72 && now - lastSway > 33;
    if (onScreen && (current !== lastDrawn || swaying)) {
      if (swaying) lastSway = now;
      redraw(now);
    }

    // The intro is the only thing that moves the threads. Once it has played out and the drawing
    // has caught up, nothing can change again, so the loop stops rather than waking the main
    // thread on every frame for the rest of the visit — that is what makes scrolling feel heavy.
    if (target >= 1 && current === target) {
      if (current !== lastDrawn) redraw(now); // land on the finished frame before stopping
      running = false;
      return;
    }
    requestAnimationFrame(frame);
  };
  const run = () => {
    if (running || reduce) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      measure();
      if (build()) {
        current = progress();
        redraw();
        run(); // the rebuild may land mid-intro, so pick the motion back up
      }
    }, 120);
  });

  measure();
  if (!build()) return;
  current = reduce ? progress() : 0; // ease in from empty on load
  redraw();
  run();
})();

// Accompanying activities: the book covers drift past in one continuous loop, and can be dragged
// either way to bring round a cover that has not arrived yet. The six covers are duplicated so the
// end of the row meets its own beginning. main.js moves the row itself, frame by frame, rather than
// handing it to a CSS animation, because an animation cannot be dragged. Hovering or tabbing in
// stops the drift; a flick carries on and settles; reduced motion means no drift, drag only.
(() => {
  const track = document.querySelector(".books-track");
  if (!track) return;
  const marquee = track.closest(".books-marquee");
  const PIXELS_A_SECOND = 22;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  [...track.children].forEach((li) => {
    const copy = li.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");   // six books to a screen reader, not twelve
    track.appendChild(copy);
  });
  track.querySelectorAll("img").forEach((img) => { img.draggable = false; });

  let half = 0;
  const measure = () => { half = track.scrollWidth / 2; };
  measure();
  window.addEventListener("resize", measure);
  // The row the covers live in starts closed, so they are measured again the moment it opens
  if (window.ResizeObserver) new ResizeObserver(measure).observe(marquee);
  track.querySelectorAll("img").forEach((img) => img.addEventListener("load", measure, { once: true }));

  let offset = 0;
  let paused = false;
  let dragging = false;
  let lastX = 0;
  let lastMoveAt = 0;
  let fling = 0;        // pixels a second left over from a drag
  let lastFrame = 0;

  const frame = (now) => {
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0;
    lastFrame = now;
    if (!dragging) {
      if (Math.abs(fling) > 2) {
        offset += fling * dt;
        fling *= 0.90;                          // a flick runs on, then settles
      } else if (!paused && !reduced.matches) {
        offset -= PIXELS_A_SECOND * dt;         // the slow drift
      }
    }
    if (half > 0) {
      offset %= half;                           // one copy along is the very same picture
      if (offset > 0) offset -= half;
    }
    track.style.transform = "translateX(" + offset + "px)";
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  marquee.addEventListener("pointerenter", () => { paused = true; });
  marquee.addEventListener("pointerleave", () => { paused = false; });
  marquee.addEventListener("focusin", () => { paused = true; });
  marquee.addEventListener("focusout", () => { paused = false; });

  marquee.addEventListener("pointerdown", (e) => {
    dragging = true;
    fling = 0;
    lastX = e.clientX;
    lastMoveAt = e.timeStamp;
    marquee.classList.add("is-dragging");
    e.preventDefault();   // dragging the covers must not start selecting the text around them
    try { marquee.setPointerCapture(e.pointerId); } catch (_) { /* a pointer the browser has let go of */ }
  });
  marquee.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    offset += dx;
    // the flick is how fast the hand was actually moving, in pixels a second, capped so that one
    // long sweep cannot send the covers spinning
    const seconds = Math.max(0.008, (e.timeStamp - lastMoveAt) / 1000);
    lastMoveAt = e.timeStamp;
    fling = Math.max(-1100, Math.min(1100, dx / seconds));
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false;
    marquee.classList.remove("is-dragging");
    try { marquee.releasePointerCapture(e.pointerId); } catch (_) { /* the pointer is already gone */ }
  };
  marquee.addEventListener("pointerup", release);
  marquee.addEventListener("pointercancel", release);
})();

// Campus map: "Birzeit University" in the attend row opens the campus map as a picture, with the
// conference venue marked on it, rather than sending the reader off the site. Esc, the backdrop and
// focus handling come from <dialog>; the link still points at the image itself if this never runs.
(() => {
  const links = document.querySelectorAll(".attend-map");
  if (!links.length) return;
  const TEXT = {
    ar: { close: "إغلاق", directions: "الاتجاهات على خرائط جوجل", full: "فتح الخريطة في صفحة خاصّة بها", alt: "خريطة حرم جامعة بيرزيت، وعليها موقع قاعة المؤتمر" },
    en: { close: "Close", directions: "Directions on Google Maps", full: "Open the map on its own page", alt: "Map of the Birzeit University campus with the conference venue marked" },
  };
  const uiLang = () => (document.body.dataset.lang === "en" ? "en" : "ar");
  let dlg = null;

  const fill = () => {
    const ui = TEXT[uiLang()];
    dlg.innerHTML = `
      <button class="profile-close" type="button" aria-label="${ui.close}" title="${ui.close}">×</button>
      <a class="map-full" href="assets/campus-map.jpg" target="_blank" rel="noopener" title="${ui.full}"><img class="map-image" src="assets/campus-map.jpg" width="641" height="641" alt="${ui.alt}"></a>
      <a class="map-directions" href="https://www.google.com/maps?q=31.959278,35.182583" target="_blank" rel="noopener">${ui.directions}</a>`;
    dlg.querySelector(".profile-close").addEventListener("click", () => dlg.close());
  };

  const open = () => {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "profile-dialog map-dialog";
      document.body.appendChild(dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    }
    fill();
    if (!dlg.open) dlg.showModal();
  };

  links.forEach((a) => a.addEventListener("click", (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;  // leave "open in new tab" alone
    e.preventDefault();
    open();
  }));

  // Follow the language toggle while the popup is open
  document.addEventListener("langchange", () => { if (dlg && dlg.open) fill(); });
})();
