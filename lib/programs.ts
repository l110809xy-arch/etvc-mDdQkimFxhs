/**
 * 专业介绍页内容：平面设计与媒体设计（Graphic and Media Design）
 *
 * 事实来源：老挝教育与体育部《高等职业教育课程标准（12+3）平面设计与媒体设计专业》
 * 中文分册一（原 PDF 第 1—10 页）。学时、模块数、入学条件、文凭名称全部取自
 * 该文件第 2、7、8、10 节，不引入官网其他页面没有的承诺（学费、名额、截止日）。
 *
 * 口径说明：文件第 6 节出现「中等职业教育文凭（第 4 级）」字样，与封面及第 1 节
 * 的「第 5 级（12+3）」矛盾。这里统一按封面与第 1 节取第 5 级，避免对外自相矛盾。
 */

import { L, type Localized } from "./i18n";

export type ProgramStat = {
  value: string;
  unit: Localized;
  label: Localized;
};

export type ProgramOutcome = { label: Localized; text: Localized };

export const programUi = {
  breadcrumbHome: L("返回首页", "Back to home", "ກັບໜ້າຫຼັກ", "홈으로"),
  apply: L("在线报名", "Apply online", "ສະໝັກອອນໄລນ໌", "온라인 지원"),
  consult: L("招生咨询", "Talk to admissions", "ປຶກສາການຮັບສະໝັກ", "입학 상담"),
  download: L("下载 PDF", "Download PDF", "ດາວໂຫຼດ PDF", "PDF 다운로드"),
  viewProgram: L(
    "了解专业详情",
    "View programme",
    "ເບິ່ງຂໍ້ມູນສາຂາວິຊາ",
    "전공 자세히 보기",
  ),
  programmeLabel: L("专业介绍", "PROGRAMME", "ຂໍ້ມູນສາຂາວິຊາ", "전공 소개"),
  fileNote: L(
    "本册为中文节选译文（原文共 132 页），完整老挝语原文可向招生办索取。",
    "This is an abridged Chinese translation; the complete Lao original (132 pages) is available from the admissions office.",
    "ເອກະສານນີ້ເປັນສະບັບແປພາສາຈີນບາງສ່ວນ (ຕົ້ນສະບັບ 132 ໜ້າ). ສະບັບລາວເຕັມ ສາມາດຂໍໄດ້ທີ່ຫ້ອງຮັບສະໝັກ.",
    "중국어 발췌 번역본입니다(원문 132쪽). 라오어 원문 전체는 입학 담당자에게 요청하실 수 있습니다.",
  ),
};

export const graphicMediaDesign = {
  slug: "graphic-media-design",

  /** 页面标题与副标题 */
  title: L(
    "平面设计与媒体设计",
    "Graphic and Media Design",
    "ການອອກແບບກຣາຟິກ ແລະ ສື່",
    "그래픽·미디어 디자인",
  ),
  level: L(
    "高等职业教育第 5 级（12+3）· 三年制",
    "Higher vocational education, Level 5 (12+3) · three years",
    "ອຸດົມສຶກສາຊັ້ນສູງ ລະດັບ 5 (12+3) · 3 ປີ",
    "고등직업교육 5급(12+3) · 3년제",
  ),
  lead: L(
    "本专业按老挝教育与体育部国家职业教育课程标准开设，学制三年，共 26 个教学模块、4,096 学时，其中企业实习 1,152 学时。培养能够独立完成摄影、印刷媒体设计、二维动画、展览与网页设计、应用程序界面设计、网络广告设计与包装设计的第 5 级技术员。",
    "This three-year programme follows the national TVET curriculum standard of Lao PDR's Ministry of Education and Sports. It runs 26 modules and 4,096 study hours, including 1,152 hours of in-company internship, and trains Level 5 technicians able to deliver photography, print media design, 2D animation, exhibition and web design, app interfaces, online advertising and packaging design on their own.",
    "ຫຼັກສູດນີ້ຈັດຕັ້ງຕາມມາດຕະຖານຫຼັກສູດອຸດົມສຶກສາວິຊາຊີບແຫ່ງຊາດ ຂອງກະຊວງສຶກສາທິການ ແລະ ກິລາ, ໄລຍະເວລາຮຽນ 3 ປີ, ມີ 26 ມອດູນ ແລະ 4.096 ຊົ່ວໂມງ ໃນນັ້ນຝຶກງານຢູ່ວິສາຫະກິດ 1.152 ຊົ່ວໂມງ. ຝຶກຊ່າງລະດັບ 5 ທີ່ສາມາດຖ່າຍຮູບ, ອອກແບບສື່ສິ່ງພິມ, ອານິເມຊັນ 2 ມິຕິ, ອອກແບບນິທັດສະການ ແລະ ເວັບໄຊ, ອອກແບບໜ້າຈໍແອັບພລິເຄຊັນ, ໂຄສະນາອອນໄລນ໌ ແລະ ບັນຈຸພັນ ໄດ້ດ້ວຍຕົນເອງ.",
    "본 전공은 라오스 교육체육부의 국가 직업교육 교육과정 기준에 따라 개설된 3년제 과정입니다. 26개 모듈, 총 4,096시간(현장 실습 1,152시간 포함)으로 운영되며, 사진, 인쇄 매체 디자인, 2D 애니메이션, 전시·웹 디자인, 앱 인터페이스, 온라인 광고, 패키지 디자인을 스스로 수행할 수 있는 5급 기술자를 양성합니다.",
  ),

  /** 关键数字 */
  stats: [
    {
      value: "3",
      unit: L("年", "years", "ປີ", "년"),
      label: L("学制", "Duration", "ໄລຍະເວລາ", "수업 연한"),
    },
    {
      value: "26",
      unit: L("个", "modules", "ມອດູນ", "개"),
      label: L("教学模块", "Modules", "ມອດູນຮຽນ", "교육 모듈"),
    },
    {
      value: "4,096",
      unit: L("学时", "hours", "ຊົ່ວໂມງ", "시간"),
      label: L("总学时", "Total hours", "ຊົ່ວໂມງທັງໝົດ", "총 이수 시간"),
    },
    {
      value: "1,152",
      unit: L("学时", "hours", "ຊົ່ວໂມງ", "시간"),
      label: L("企业实习", "Internship", "ຝຶກງານວິສາຫະກິດ", "현장 실습"),
    },
  ] as ProgramStat[],

  /** 培养目标 */
  goals: {
    title: L("培养目标", "Programme aims", "ເປົ້າໝາຍຂອງຫຼັກສູດ", "교육 목표"),
    paragraphs: [
      L(
        "本课程着重发展学习者在第 5 级平面设计与媒体设计方面的知识、技能和素质，强调职业能力和工作质量，满足国家当前及未来经济社会发展的人才需求。",
        "The programme develops learners' knowledge, skills and attributes in Level 5 graphic and media design, with an emphasis on occupational competence and quality of work, so that graduates meet the country's present and future labour needs.",
        "ຫຼັກສູດນີ້ເນັ້ນພັດທະນາຄວາມຮູ້, ທັກສະ ແລະ ຄຸນສົມບັດຂອງຜູ້ຮຽນ ໃນລະດັບ 5 ສາຂາການອອກແບບກຣາຟິກ ແລະ ສື່, ເນັ້ນຄວາມສາມາດທາງວິຊາຊີບ ແລະ ຄຸນນະພາບຂອງວຽກ, ໃຫ້ຕອບສະໜອງຄວາມຕ້ອງການກຳລັງຄົນ ຂອງການພັດທະນາເສດຖະກິດ-ສັງຄົມ ໃນປັດຈຸບັນ ແລະ ອະນາຄົດ.",
        "본 과정은 5급 그래픽·미디어 디자인 분야의 지식, 기술, 소양을 발전시키는 데 중점을 두며, 직업 능력과 작업 품질을 강조하여 국가의 현재와 미래 산업 인력 수요에 부응합니다.",
      ),
      L(
        "培养具有专业知识、技能、职业素质、团队合作能力、职业道德与职业伦理的人才，使其将所学应用于实践，为个人、社会和国家创造最大效益。",
        "It prepares graduates with professional knowledge, skills, work ethic, teamwork and professional integrity, able to put what they learn into practice for the benefit of themselves, society and the country.",
        "ບຳລຸງສ້າງຜູ້ຮຽນ ໃຫ້ມີຄວາມຮູ້ວິຊາຊີບ, ທັກສະ, ຄຸນສົມບັດວິຊາຊີບ, ຄວາມສາມາດເຮັດວຽກເປັນທີມ, ຈັນຍາບັນ ແລະ ຄຸນທຳທາງວິຊາຊີບ, ສາມາດນຳໄປໃຊ້ໃນຕົວຈິງ ເພື່ອຜົນປະໂຫຍດສູງສຸດ ຕໍ່ຕົນເອງ, ສັງຄົມ ແລະ ປະເທດຊາດ.",
        "전문 지식, 기술, 직업 소양, 팀워크, 직업 윤리를 갖춘 인재를 길러 배운 것을 실무에 적용하고 개인·사회·국가에 최대의 이익을 창출하도록 합니다.",
      ),
      L(
        "依据职业标准增加学习者的知识、职业技能与必要经验，使其符合老挝现有企业的用人需求；毕业后能够自主就业，或在相关企业从事职业工作。",
        "It builds the knowledge, vocational skills and hands-on experience required by occupational standards, so that graduates meet the needs of Lao enterprises and can either work for themselves or take up employment in the sector.",
        "ເພີ່ມຄວາມຮູ້, ທັກສະວິຊາຊີບ ແລະ ປະສົບການທີ່ຈຳເປັນ ຕາມມາດຕະຖານອາຊີບ ໃຫ້ຜູ້ຮຽນຕອບສະໜອງຄວາມຕ້ອງການຂອງວິສາຫະກິດໃນລາວ; ຫຼັງຮຽນຈົບ ສາມາດປະກອບອາຊີບດ້ວຍຕົນເອງ ຫຼື ເຮັດວຽກໃນວິສາຫະກິດທີ່ກ່ຽວຂ້ອງ.",
        "직업 기준에 따라 지식, 직업 기술, 필요한 경험을 쌓아 라오스 기업의 인력 수요에 부응하도록 하며, 졸업 후 자영업 또는 관련 기업 취업이 가능합니다.",
      ),
    ],
  },

  /** 预期学习成果 */
  outcomes: {
    title: L("预期学习成果", "Learning outcomes", "ຜົນການຮຽນຮູ້ທີ່ຄາດຫວັງ", "기대 학습 성과"),
    items: [
      {
        label: L("知识", "Knowledge", "ຄວາມຮູ້", "지식"),
        text: L(
          "掌握摄影、印刷媒体设计、二维动画制作、展览模拟设计、网页设计、应用程序界面设计、网络广告设计及包装设计的技术原理与方法。",
          "Master the principles and methods of photography, print media design, 2D animation, exhibition design, web design, app interface design, online advertising design and packaging design.",
          "ມີຄວາມຮູ້ດ້ານຫຼັກການ ແລະ ວິທີການ ຂອງການຖ່າຍຮູບ, ການອອກແບບສື່ສິ່ງພິມ, ການຜະລິດອານິເມຊັນ 2 ມິຕິ, ການອອກແບບນິທັດສະການຈຳລອງ, ການອອກແບບເວັບໄຊ, ການອອກແບບໜ້າຈໍແອັບພລິເຄຊັນ, ການອອກແບບໂຄສະນາອອນໄລນ໌ ແລະ ການອອກແບບບັນຈຸພັນ.",
          "사진, 인쇄 매체 디자인, 2D 애니메이션 제작, 전시 시뮬레이션 디자인, 웹 디자인, 앱 인터페이스 디자인, 온라인 광고 디자인, 패키지 디자인의 원리와 방법을 습득합니다.",
        ),
      },
      {
        label: L("能力", "Skills", "ຄວາມສາມາດ", "능력"),
        text: L(
          "能够独立开展摄影、印刷媒体设计、二维动画制作、展览模拟设计、网页设计、应用程序界面设计、网络广告设计与包装设计。",
          "Carry out photography, print media design, 2D animation, exhibition design, web design, app interface design, online advertising design and packaging design independently.",
          "ສາມາດປະຕິບັດການຖ່າຍຮູບ, ການອອກແບບສື່ສິ່ງພິມ, ການຜະລິດອານິເມຊັນ 2 ມິຕິ, ການອອກແບບນິທັດສະການຈຳລອງ, ການອອກແບບເວັບໄຊ, ການອອກແບບໜ້າຈໍແອັບພລິເຄຊັນ, ການອອກແບບໂຄສະນາອອນໄລນ໌ ແລະ ການອອກແບບບັນຈຸພັນ ໄດ້ດ້ວຍຕົນເອງ.",
          "사진, 인쇄 매체 디자인, 2D 애니메이션 제작, 전시 시뮬레이션 디자인, 웹 디자인, 앱 인터페이스 디자인, 온라인 광고 디자인, 패키지 디자인을 독립적으로 수행할 수 있습니다.",
        ),
      },
      {
        label: L("素质与劳动纪律", "Conduct and work discipline", "ຄຸນສົມບັດ ແລະ ວິໄນແຮງງານ", "소양과 노동 규율"),
        text: L(
          "在密切指导和帮助下开展工作；诚实对待同伴与企业；勤奋、耐心、努力；节约并具有高度职业责任感；遵守纪律，真正热爱本职业。",
          "Work under close guidance; deal honestly with colleagues and employers; be diligent, patient and hard-working; be economical and take professional responsibility; observe discipline and genuinely value the trade.",
          "ເຮັດວຽກພາຍໃຕ້ການແນະນຳ ແລະ ຊ່ວຍເຫຼືອຢ່າງໃກ້ຊິດ; ຊື່ສັດຕໍ່ເພື່ອນຮ່ວມງານ ແລະ ວິສາຫະກິດ; ຂະຫຍັນຂັນແຂງ, ອົດທົນ, ພະຍາຍາມ; ປະຢັດ ແລະ ມີຄວາມຮັບຜິດຊອບວິຊາຊີບສູງ; ເຄົາລົບວິໄນ ແລະ ຮັກອາຊີບຢ່າງແທ້ຈິງ.",
          "밀착 지도 아래 업무를 수행하고, 동료와 기업에 성실하며, 근면·인내·노력하고, 절약과 높은 직업 책임감을 가지며, 규율을 지키고 직업을 진심으로 사랑합니다.",
        ),
      },
    ] as ProgramOutcome[],
  },

  /** 课程结构（第 10 节课程内容 + 第 7 节教学组织） */
  structure: {
    title: L("课程结构", "Curriculum structure", "ໂຄງສ້າງຫຼັກສູດ", "교육과정 구조"),
    lead: L(
      "课程共 26 个模块，分为通用模块 4 个、基础模块 14 个、专业模块 8 个，另设企业实习。学时分配如下：",
      "The curriculum has 26 modules — 4 general, 14 foundation and 8 professional — plus an in-company internship. Study hours are distributed as follows:",
      "ຫຼັກສູດມີ 26 ມອດູນ: ມອດູນທົ່ວໄປ 4, ມອດູນພື້ນຖານ 14, ມອດູນວິຊາຊີບ 8, ແລະ ການຝຶກງານຢູ່ວິສາຫະກິດ. ການແບ່ງຊົ່ວໂມງດັ່ງນີ້:",
      "교육과정은 총 26개 모듈(일반 4, 기초 14, 전공 8)과 현장 실습으로 구성됩니다. 시간 배분은 다음과 같습니다.",
    ),
    head: [
      L("模块类别", "Module group", "ປະເພດມອດູນ", "모듈 구분"),
      L("理论", "Theory", "ທິດສະດີ", "이론"),
      L("实践", "Practice", "ປະຕິບັດ", "실습"),
      L("自学", "Self-study", "ຮຽນດ້ວຍຕົນເອງ", "자습"),
      L("理论+实践", "Theory + practice", "ທິດສະດີ+ປະຕິບັດ", "이론+실습"),
      L("总计", "Total", "ລວມ", "합계"),
    ],
    rows: [
      [
        L("通用模块（4 个）", "General (4)", "ມອດູນທົ່ວໄປ (4)", "일반 모듈(4)"),
        L("96", "96", "96", "96"),
        L("48", "48", "48", "48"),
        L("64", "64", "64", "64"),
        L("144", "144", "144", "144"),
        L("208", "208", "208", "208"),
      ],
      [
        L("基础模块（14 个）", "Foundation (14)", "ມອດູນພື້ນຖານ (14)", "기초 모듈(14)"),
        L("209", "209", "209", "209"),
        L("441", "441", "441", "441"),
        L("454", "454", "454", "454"),
        L("650", "650", "650", "650"),
        L("1,104", "1,104", "1,104", "1,104"),
      ],
      [
        L("专业模块（8 个）", "Professional (8)", "ມອດູນວິຊາຊີບ (8)", "전공 모듈(8)"),
        L("560", "560", "560", "560"),
        L("864", "864", "864", "864"),
        L("208", "208", "208", "208"),
        L("1,424", "1,424", "1,424", "1,424"),
        L("1,632", "1,632", "1,632", "1,632"),
      ],
      [
        L("企业实习", "Internship", "ຝຶກງານວິສາຫະກິດ", "현장 실습"),
        L("0", "0", "0", "0"),
        L("1,152", "1,152", "1,152", "1,152"),
        L("0", "0", "0", "0"),
        L("1,152", "1,152", "1,152", "1,152"),
        L("1,152", "1,152", "1,152", "1,152"),
      ],
      [
        L("合计", "Total", "ລວມທັງໝົດ", "합계"),
        L("865", "865", "865", "865"),
        L("2,505", "2,505", "2,505", "2,505"),
        L("726", "726", "726", "726"),
        L("3,370", "3,370", "3,370", "3,370"),
        L("4,096", "4,096", "4,096", "4,096"),
      ],
    ] as Localized[][],
    caption: L(
      "单位：学时。数据取自课程标准第 10 节「课程内容」。",
      "Unit: study hours. Figures from section 10 of the curriculum standard.",
      "ໜ່ວຍ: ຊົ່ວໂມງ. ຂໍ້ມູນຈາກຂໍ້ 10 ຂອງມາດຕະຖານຫຼັກສູດ.",
      "단위: 시간. 교육과정 기준 제10조의 수치입니다.",
    ),
    org: {
      title: L("教学组织", "How it is taught", "ການຈັດການຮຽນ-ການສອນ", "교육 운영"),
      items: [
        L(
          "学习时间 3,370 小时（理论 865 + 实践 2,505）。",
          "3,370 contact hours (865 theory + 2,505 practice).",
          "ເວລາຮຽນ 3.370 ຊົ່ວໂມງ (ທິດສະດີ 865 + ປະຕິບັດ 2.505).",
          "이수 시간 3,370시간(이론 865 + 실습 2,505).",
        ),
        L(
          "采用能力本位教学（CBT）或双元制教学，全日制按课程标准规定的总学时组织教学。",
          "Taught through competency-based training (CBT) or dual training; full-time study follows the total hours set by the standard.",
          "ຈັດການຮຽນການສອນແບບອີງຄວາມສາມາດ (CBT) ຫຼື ແບບຄູ່ຮ່ວມ (Dual); ຮຽນເຕັມເວລາ ຕາມຈຳນວນຊົ່ວໂມງທີ່ກຳນົດ.",
          "역량 기반 훈련(CBT) 또는 이원화(dual) 방식으로 운영하며, 전일제 과정은 기준에 정해진 총 시간을 따릅니다.",
        ),
        L(
          "按各模块规定实施教学测量与评价，遵循能力本位培训（CBT）的评价条件。",
          "Assessment follows each module's requirements and the CBT assessment conditions.",
          "ການວັດແທກ ແລະ ປະເມີນຜົນ ຕາມຂໍ້ກຳນົດຂອງແຕ່ລະມອດູນ ແລະ ເງື່ອນໄຂການປະເມີນແບບ CBT.",
          "각 모듈의 규정과 CBT 평가 조건에 따라 평가를 실시합니다.",
        ),
      ] as Localized[],
    },
  },

  /** 8 个专业模块 */
  modules: {
    title: L("八个专业模块", "Eight professional modules", "8 ມອດູນວິຊາຊີບ", "8개 전공 모듈"),
    lead: L(
      "专业模块集中训练本专业的八项核心技能，配合企业实习形成完整的岗位能力。",
      "The professional modules build the eight core skills of the trade and, together with the internship, form full occupational competence.",
      "ມອດູນວິຊາຊີບ ຝຶກທັກສະຫຼັກ 8 ດ້ານຂອງສາຂານີ້ ແລະ ຮ່ວມກັບການຝຶກງານ ເພື່ອສ້າງຄວາມສາມາດໃນອາຊີບຢ່າງຄົບຖ້ວນ.",
      "전공 모듈은 이 분야의 8가지 핵심 기술을 훈련하며, 현장 실습과 함께 완전한 직무 역량을 형성합니다.",
    ),
    items: [
      L("摄影", "Photography", "ການຖ່າຍຮູບ", "사진"),
      L("印刷媒体设计", "Print media design", "ການອອກແບບສື່ສິ່ງພິມ", "인쇄 매체 디자인"),
      L("二维动画", "2D animation", "ອານິເມຊັນ 2 ມິຕິ", "2D 애니메이션"),
      L("展览模拟设计", "Exhibition design", "ການອອກແບບນິທັດສະການຈຳລອງ", "전시 시뮬레이션 디자인"),
      L("网页设计", "Web design", "ການອອກແບບເວັບໄຊ", "웹 디자인"),
      L("应用程序界面设计", "App interface design", "ການອອກແບບໜ້າຈໍແອັບພລິເຄຊັນ", "앱 인터페이스 디자인"),
      L("网络广告设计", "Online advertising design", "ການອອກແບບໂຄສະນາອອນໄລນ໌", "온라인 광고 디자인"),
      L("包装设计", "Packaging design", "ການອອກແບບບັນຈຸພັນ", "패키지 디자인"),
    ] as Localized[],
  },

  /** 入学条件 */
  entry: {
    title: L("入学条件", "Entry requirements", "ເງື່ອນໄຂການເຂົ້າຮຽນ", "입학 조건"),
    items: [
      L(
        "不限性别。",
        "Open to all applicants regardless of gender.",
        "ບໍ່ຈຳກັດເພດ.",
        "성별 제한 없음.",
      ),
      L(
        "高中毕业（ม.7）或具有同等及以上学历。",
        "Completed upper secondary school (M.7) or an equivalent or higher qualification.",
        "ຈົບມັດທະຍົມປາຍ (ມ.7) ຫຼື ລະດັບການສຶກສາເທົ່າກັນ ຫຼື ສູງກວ່າ.",
        "고등학교(М.7) 졸업 또는 동등 이상의 학력.",
      ),
      L(
        "年满 17 岁。",
        "Aged 17 or above.",
        "ອາຍຸ 17 ປີຂຶ້ນໄປ.",
        "만 17세 이상.",
      ),
      L(
        "身体健康，适合从事本职业。",
        "Medically fit for the trade.",
        "ສຸຂະພາບແຂງແຮງ ເໝາະສົມກັບອາຊີບນີ້.",
        "직업 수행에 적합한 건강 상태.",
      ),
    ] as Localized[],
  },

  /** 文凭与依据 */
  diploma: {
    title: L("文凭与课程标准依据", "Diploma and legal basis", "ປະກາດສະນີຍະບັດ ແລະ ພື້ນຖານຫຼັກສູດ", "학위와 근거"),
    paragraphs: [
      L(
        "完成全部模块并通过考核者，获颁职业教育文凭（TVET 技术员文凭），第 5 级（12+3），平面设计与媒体设计专业。",
        "Graduates who complete all modules and pass assessment receive the Vocational Education Diploma (TVET technician diploma), Level 5 (12+3), major in Graphic and Media Design.",
        "ຜູ້ຮຽນຈົບທຸກມອດູນ ແລະ ຜ່ານການປະເມີນ ຈະໄດ້ຮັບປະກາດສະນີຍະບັດອຸດົມສຶກສາວິຊາຊີບ (TVET) ລະດັບ 5 (12+3) ສາຂາການອອກແບບກຣາຟິກ ແລະ ສື່.",
        "모든 모듈을 이수하고 평가를 통과하면 직업교육 학위(TVET 기술자 학위) 5급(12+3) 그래픽·미디어 디자인 전공을 받습니다.",
      ),
      L(
        "本课程标准依据老挝教育与体育部 2021 年 4 月 9 日第 1413 号国家职业教育课程标准制定，并获老挝重点技能促增长项目（Lao PDR Priority Skills for Growth）支持。",
        "The curriculum was developed under the national TVET curriculum standard (No. 1413, 9 April 2021) of Lao PDR's Ministry of Education and Sports, with support from the Lao PDR Priority Skills for Growth project.",
        "ມາດຕະຖານຫຼັກສູດນີ້ ສ້າງຂຶ້ນຕາມມາດຕະຖານຫຼັກສູດອຸດົມສຶກສາວິຊາຊີບແຫ່ງຊາດ ສະບັບເລກທີ 1413 ລົງວັນທີ 9 ເມສາ 2021 ຂອງກະຊວງສຶກສາທິການ ແລະ ກິລາ ແລະ ໄດ້ຮັບການສະໜັບສະໜູນຈາກໂຄງການ Priority Skills for Growth.",
        "본 교육과정은 라오스 교육체육부의 2021년 4월 9일자 제1413호 국가 직업교육 교육과정 기준에 따라 개발되었으며, 라오스 Priority Skills for Growth 사업의 지원을 받았습니다.",
      ),
    ] as Localized[],
  },

  /** 原始文件下载 */
  download: {
    title: L("课程标准原文", "Curriculum document", "ເອກະສານຫຼັກສູດ", "교육과정 원문"),
    fileLabel: L(
      "平面设计与媒体设计课程标准（中文分册一）",
      "Graphic and Media Design curriculum standard (Chinese part 1)",
      "ມາດຕະຖານຫຼັກສູດ ການອອກແບບກຣາຟິກ ແລະ ສື່ (ພາສາຈີນ ພາກທີ 1)",
      "그래픽·미디어 디자인 교육과정 기준(중국어 1부)",
    ),
    fileMeta: L(
      "PDF · 第 1—10 页（原文共 132 页）· 中文",
      "PDF · pages 1–10 of 132 · Chinese",
      "PDF · ໜ້າ 1–10 (ຕົ້ນສະບັບ 132 ໜ້າ) · ຈີນ",
      "PDF · 1–10쪽(원문 132쪽) · 중국어",
    ),
    href: "/docs/etvc-graphic-media-design-curriculum-zh-part1.pdf",
  },
};
