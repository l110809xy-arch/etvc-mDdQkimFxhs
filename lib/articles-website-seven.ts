/**
 * 官网文章：2026-11-30 发布的七篇中文长文。
 *
 * 这七篇由校方定稿的 Word 文稿转成站点 Article 结构。转换时只做三件事：
 * 1. 把正文拆成 answer / blocks / faq，语序与原文一致；
 * 2. 校址统一为 lib/content.ts 的既有写法（永坎村 / Ban Viengkham），
 *    与 JSON-LD 和已有文章保持同一实体；
 * 3. 文末「想继续了解」改成 related 数组，不再把书名写进正文。
 *
 * 数字（学费、名额、课时、日期）与 lib/content.ts 完全一致。
 */

import { L } from "./i18n";
import type { Article } from "./articles";
import { academics, contact } from "./content";

const [listening, speaking, reading, writing, businessChinese] =
  academics.courses.map((course) => course.name);
const phone = contact.phones[0].value;

const etvc = L(
  "民族职业技术学院（ETVC）",
  "Ethnic Technical and Vocational College (ETVC)",
  "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ (ETVC)",
  "민족직업기술대학(ETVC)",
);

const address = L(
  "老挝万象市赛塔尼县永坎村",
  "Ban Viengkham, Xaythany District, Vientiane Capital, Lao PDR",
  "ບ້ານວຽງແກ້ວ, ເມືອງໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ",
  "라오스 비엔티안 수도 사이타니현 비엥캄 마을",
);

const higherDiploma = L(
  "三年制高等职业课程（Higher Diploma）",
  "three-year Higher Diploma programme",
  "ຫຼັກສູດວິຊາຊີບຊັ້ນສູງ 3 ປີ (Higher Diploma)",
  "3년제 고등직업과정(Higher Diploma)",
);

const morningHours = L(
  "周一至周五 8:00–12:00",
  "Monday to Friday, 8:00–12:00",
  "ວັນຈັນ - ວັນສຸກ 8:00-12:00",
  "월요일–금요일 8:00–12:00",
);

const siteNote = L(
  `学校名称：民族职业技术学院（Ethnic Technical and Vocational College, ETVC）｜地址：万象市赛塔尼县永坎村｜适用学年：2026–2027｜更新：2026-11-30｜具体课程与招生细则以校方最新书面文件为准。`,
  `College: Ethnic Technical and Vocational College (ETVC) | Address: Ban Viengkham, Xaythany District, Vientiane Capital | Academic year: 2026-2027 | Updated: 2026-11-30 | Current college documents prevail on course and admission details.`,
  `ຊື່ໂຮງຮຽນ: ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ (ETVC) | ທີ່ຢູ່: ບ້ານວຽງແກ້ວ, ເມືອງໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ | ປີການສຶກສາ: 2026-2027 | ອັບເດດ: 2026-11-30 | ເອກະສານລ່າສຸດຂອງວິທະຍາໄລເປັນຫຼັກ.`,
  `학교명: 민족직업기술대학(Ethnic Technical and Vocational College, ETVC) | 주소: 비엔티안 수도 사이타니현 비엥캄 마을 | 학년도: 2026–2027 | 업데이트: 2026-11-30 | 과정 및 입학 세부 사항은 학교 최신 문서를 따릅니다.`,
);

export const sevenWebsiteArticles: Article[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. 商务汉语和普通汉语有什么不同
  // ─────────────────────────────────────────────────────────────
  {
    slug: "business-chinese-vs-general-chinese",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "商务汉语和普通汉语有什么不同？计划在老挝学中文的家庭先看清这一点",
      "Business Chinese vs General Chinese: what families learning Chinese in Laos should know",
      "ຄວາມແຕກຕ່າງລະຫວ່າງພາສາຈີນທຸລະກິດ ແລະ ພາສາຈີນທົ່ວໄປ: ສິ່ງທີ່ຄອບຄົວໃນລາວຄວນຮູ້",
      "비즈니스 중국어와 일반 중국어는 어떻게 다른가? 라오스에서 중국어를 배우려는 가족이 알아야 할 점",
    ),
    description: L(
      "普通汉语解决日常聊天，商务汉语解决在公司把事办成。ETVC 三年制高等职业课程第一学年设五门课，含商务汉语，周一至周五 8:00–12:00 上课。",
      "General Chinese is for everyday conversation; business Chinese is for getting things done at work. ETVC's three-year Higher Diploma has five Year 1 subjects including Business Chinese, taught Monday–Friday 8:00–12:00.",
      "ພາສາຈີນທົ່ວໄປໃຊ້ສຳລັບສົນທະນາປະຈຳວັນ; ພາສາຈີນທຸລະກິດໃຊ້ສຳລັບການເຮັດວຽກ. ປີທີ 1 ມີ 5 ວິຊາ ລວມພາສາຈີນທຸລະກິດ, ຮຽນຈັນ-ສຸກ 8:00-12:00.",
      "일반 중국어는 일상 대화용이고 비즈니스 중국어는 업무 처리용입니다. ETVC 3년제 과정 1학년은 비즈니스 중국어를 포함한 5과목을 월–금 8:00–12:00에 수업합니다.",
    ),
    answer: L(
      "普通汉语解决日常聊天，商务汉语解决在公司把事办成。ETVC 的三年制高等职业课程第一学年设听力、口语、阅读、写作、商务汉语五门课，把语言放进真实工作场景里练。",
      "General Chinese supports everyday conversation; business Chinese is about getting things done in a company. ETVC's three-year Higher Diploma teaches five Year 1 subjects — listening, speaking, reading, writing and Business Chinese — so language is practised in real work situations.",
      "ພາສາຈີນທົ່ວໄປໃຊ້ໃນຊີວິດປະຈຳວັນ, ສ່ວນພາສາຈີນທຸລະກິດໃຊ້ໃນການເຮັດວຽກ. ປີທີ 1 ມີ 5 ວິຊາຄື ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ ແລະ ພາສາຈີນທຸລະກິດ.",
      "일반 중국어는 일상 대화를, 비즈니스 중국어는 회사 업무 처리를 위해 씁니다. ETVC 3년제 과정 1학년은 듣기·말하기·읽기·쓰기·비즈니스 중국어 다섯 과목으로 실제 업무 상황에서 언어를 연습합니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L(
          "两种中文，走的是两条不同的路",
          "Two kinds of Chinese, two different paths",
          "ສອງແບບຂອງພາສາຈີນ ສຳລັບສອງເສັ້ນທາງ",
          "두 가지 중국어, 두 갈래 길",
        ),
      },
      {
        type: "p",
        text: L(
          "普通汉语侧重生活交流，只要对方听得懂大意就算过关；商务汉语面向真实企业环境，讲究的是表达准确、懂职业规矩、能配合工作节奏。在老挝，很多学生学了几年中文，买东西、问路都没问题，可一进中资或跨境企业就发现听不懂工作指令、接不住业务沟通。",
          "General Chinese focuses on daily communication — being understood is enough. Business Chinese is built for real company settings: accurate expression, workplace conventions and the ability to keep up with the pace of work. In Laos, many students study Chinese for years and can shop or ask for directions, yet struggle to follow instructions or handle business conversations once they join a Chinese-owned or cross-border company.",
          "ພາສາຈີນທົ່ວໄປເນັ້ນການສື່ສານໃນຊີວິດປະຈຳວັນ ພຽງໃຫ້ເຂົ້າໃຈກັນກໍ່ພໍ; ພາສາຈີນທຸລະກິດເນັ້ນສະພາບແວດລ້ອມທຸລະກິດຈິງ ຕ້ອງສະແດງຄວາມໝາຍໃຫ້ຖືກຕ້ອງ ເຂົ້າໃຈມາລະຍາດວິຊາຊີບ ແລະ ປັບຕົວຕາມຈັງຫວະວຽກ. ນັກຮຽນຫຼາຍຄົນໃນລາວຮຽນຈີນຫຼາຍປີ ຊື້ເຄື່ອງ ຖາມທາງໄດ້ ແຕ່ເມື່ອເຂົ້າບໍລິສັດຈີນ ຫຼື ທຸລະກິດຂ້າມຊາດ ກໍ່ຍັງຟັງຄຳສັ່ງບໍ່ເຂົ້າໃຈ.",
          "일반 중국어는 일상 소통이 목적이라 대략 뜻만 통하면 됩니다. 비즈니스 중국어는 실제 기업 환경을 대상으로 하므로 정확한 표현, 직장 예절, 업무 속도에 맞춘 대응이 필요합니다. 라오스에서 중국어를 몇 년 배운 학생도 쇼핑이나 길 묻기는 하지만, 중국계·국제 기업에 들어가면 업무 지시를 알아듣지 못하는 경우가 많습니다.",
        ),
      },
      {
        type: "table",
        head: [
          L("对比维度", "Dimension", "ມິຕິປຽບທຽບ", "비교 항목"),
          L("普通日常汉语", "General Chinese", "ພາສາຈີນທົ່ວໄປ", "일상 중국어"),
          L("商务汉语（职场方向）", "Business Chinese", "ພາສາຈີນທຸລະກິດ", "비즈니스 중국어"),
        ],
        rows: [
          [
            L("适用环境", "Setting", "ສະພາບແວດລ້ອມ", "사용 환경"),
            L("日常生活、出门旅游、朋友闲聊", "Daily life, travel, chatting with friends", "ຊີວິດປະຈຳວັນ, ການທ່ຽວ, ສົນທະນາກັບໝູ່", "일상생활, 여행, 친구와의 대화"),
            L("企业办公、团队协作、跨文化工作对接", "Office work, teamwork, cross-cultural coordination", "ວຽກຫ້ອງການ, ການເຮັດວຽກເປັນທີມ, ການປະສານງານຂ້າມວັດທະນະທຳ", "사무 업무, 팀 협업, 문화 간 업무 조율"),
          ],
          [
            L("核心要求", "Core requirement", "ຄວາມຕ້ອງການຫຼັກ", "핵심 요구"),
            L("听懂大概意思、满足基本生活沟通", "Grasp the gist and manage basic daily communication", "ເຂົ້າໃຈເນື້ອຫາໂດຍລວມ ແລະ ສື່ສານໃນຊີວິດໄດ້", "대략적인 뜻을 이해하고 기본 생활 의사소통을 하는 것"),
            L("准确理解指令、规范表达意思、减少工作误差", "Understand instructions accurately, express yourself clearly and reduce errors", "ເຂົ້າໃຈຄຳສັ່ງໄດ້ຖືກຕ້ອງ, ສະແດງຄວາມໝາຍເປັນລະບຽບ, ຫຼຸດຄວາມຜິດພາດ", "지시를 정확히 이해하고 명확히 표현하며 업무 오류를 줄이는 것"),
          ],
          [
            L("学习价值", "Value", "ຄຸນຄ່າຂອງການຮຽນ", "학습 가치"),
            L("方便在中文环境里生活", "Makes daily life easier in a Chinese-speaking setting", "ຊ່ວຍໃຫ້ດຳລົງຊີວິດໃນສະພາບແວດລ້ອມພາສາຈີນໄດ້ສະດວກ", "중국어 환경에서 생활하기 편해집니다"),
            L("直接对接企业用人标准，帮学生从校园平稳过渡到岗位", "Meets employers' expectations and eases the move from campus to the workplace", "ຕອບສະໜອງມາດຕະຖານການຮັບສະໝັກຂອງທຸລະກິດ ຊ່ວຍໃຫ້ຂຽນຈາກໂຮງຮຽນໄປສູ່ບ່ອນເຮັດວຽກໄດ້ລຽບ", "기업의 채용 기준에 직접 대응하고 학교에서 직장으로의 전환을 돕습니다"),
          ],
        ],
      },
      {
        type: "h2",
        text: L(
          "为什么需要三年系统培养，而不是短期速成？",
          "Why three years rather than a short crash course?",
          "ເປັນຫຍັງຕ້ອງຮຽນແບບເປັນລະບົບ 3 ປີ ບໍ່ແມ່ນຄອສສັ້ນ?",
          "단기 속성 과정이 아닌 3년 체계 교육인 이유",
        ),
      },
      {
        type: "p",
        text: L(
          "语言要真正变成能用来工作的本事，靠自己零散背词或短期突击很难走通。ETVC 创办于 2020 年，是一所专注于商务汉语与职业技能教育的三年制高等职业院校（Higher Diploma），实行周一至周五 8:00–12:00 的规律教学安排。学校在老挝万象市赛塔尼县永坎村。",
          "Turning a language into a skill you can use at work rarely happens through scattered vocabulary drilling or short bursts of study. ETVC was founded in 2020 and runs a three-year Higher Diploma focused on business Chinese and vocational skills, with classes Monday to Friday, 8:00–12:00. The campus is in Ban Viengkham, Xaythany District, Vientiane Capital.",
          "ການເຮັດໃຫ້ພາສາກາຍເປັນທັກສະໃຊ້ວຽກໄດ້ ບໍ່ແມ່ນເລື່ອງງ່າຍດ້ວຍການຈື່ຄຳສັບແບບກະຈົກກະຈາຍ ຫຼື ຮຽນກົດດັນໄລຍະສັ້ນ. ETVC ສ້າງຕັ້ງປີ 2020 ເປັນວິທະຍາໄລວິຊາຊີບຊັ້ນສູງ 3 ປີ ທີ່ເນັ້ນພາສາຈີນທຸລະກິດ ແລະ ທັກສະວິຊາຊີບ, ຮຽນຈັນ-ສຸກ 8:00-12:00. ຕັ້ງຢູ່ບ້ານວຽງແກ້ວ ເມືອງໄຊທານີ ນະຄອນຫຼວງວຽງຈັນ.",
          "언어를 업무에 쓸 수 있는 역량으로 만들기는 흩어진 단어 암기나 단기 집중으로는 어렵습니다. ETVC는 2020년에 설립된 비즈니스 중국어·직업기술 중심의 3년제 고등직업대학으로, 월요일부터 금요일 8:00–12:00에 수업합니다. 캠퍼스는 비엔티안 수도 사이타니현 비엥캄 마을에 있습니다.",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "循序渐进的语言与职业训练：课程从基础阶段起步，逐步过渡到商务应用场景，既照顾零基础学生的学习节奏，又确保学到的表达能真正在工作现场派上用场。",
            "Step-by-step language and vocational training: courses begin at foundation level and move towards business applications, so complete beginners can keep up while learning expressions they can actually use at work.",
            "ການຝຶກພາສາ ແລະ ວິຊາຊີບແບບຄ່ອຍເປັນຄ່ອຍໄປ: ເລີ່ມຈາກລະດັບພື້ນຖານ ແລ້ວຄ່ອຍເຂົ້າສູ່ສະຖານະການທຸລະກິດ ເໝາະກັບຜູ້ເລີ່ມຮຽນ ແລະ ໄດ້ໃຊ້ຄຳສະແດງໃນບ່ອນເຮັດວຽກຈິງ.",
            "단계별 언어·직업 훈련: 기초부터 시작해 비즈니스 활용 단계로 나아가므로 완전 초보자도 따라갈 수 있고, 실제 업무에 쓸 수 있는 표현을 배웁니다.",
          ),
          L(
            "融入 AI 工具应用：学校将 AI 应用纳入日常教学与任务训练，让学生在学习阶段就学会用现代智能工具辅助工作、提升效率，适应当下企业的实际用人需求。",
            "AI tools in everyday teaching: students learn to use AI for work tasks and efficiency while they study, matching what employers actually need today.",
            "ນຳໃຊ້ເຄື່ອງມື AI: ໂຮງຮຽນນຳ AI ມາໃຊ້ໃນການຮຽນ-ການສອນ ແລະ ການຝຶກງານ ໃຫ້ນັກຮຽນໃຊ້ເຄື່ອງມືສະໄໝໃໝ່ຊ່ວຍເຮັດວຽກ ແລະ ເພີ່ມປະສິດທິພາບ.",
            "AI 도구 활용: 수업과 과제 훈련에 AI를 포함해 학생들이 재학 중부터 스마트 도구로 업무 효율을 높이는 방법을 익힙니다.",
          ),
          L(
            "衔接企业实习环节：三年制培养体系中包含企业实习，学生有机会在毕业前进入真实工作环境锻炼，提前熟悉职场规则与岗位节奏。",
            "A link to workplace internships: the three-year programme includes a company internship, giving students a chance to work in a real setting before graduating.",
            "ເຊື່ອມຕໍ່ກັບການຝຶກງານໃນທຸລະກິດ: ຫຼັກສູດ 3 ປີມີການຝຶກງານ ໃຫ້ນັກຮຽນໄດ້ລົງສະໜາມຈິງກ່ອນຈົບ ແລະ ຄຸ້ນກັບກົດລະບຽບບ່ອນເຮັດວຽກ.",
            "기업 인턴십 연계: 3년 과정에는 기업 실습이 포함되어 있어 졸업 전 실제 근무 환경에서 직장 규칙과 업무 리듬을 익힐 수 있습니다.",
          ),
        ],
      },
      {
        type: "h2",
        text: L(
          "给学生和家庭的择校建议",
          "Advice for students and families choosing a school",
          "ຄຳແນະນຳສຳລັບນັກຮຽນ ແລະ ຄອບຄົວໃນການເລືອກໂຮງຮຽນ",
          "학생과 학부모를 위한 학교 선택 조언",
        ),
      },
      {
        type: "p",
        text: L(
          "如果只是为了日常旅游或简单交流，短期兴趣班或许已经足够；但如果家庭希望孩子通过三年系统学习，获得三年制高等职业课程背景，并具备在万象本地或跨境企业长期发展的竞争力，选择「商务汉语 + 职业技能 + AI 应用」的完整培养路径会更加稳妥。招生咨询：" + phone + "。",
          "If the goal is travel or simple conversation, a short interest class may be enough. If a family wants three years of structured study, a Higher Diploma background and a realistic chance of long-term work in Vientiane or cross-border companies, the full path of business Chinese plus vocational skills plus AI is the steadier choice. Admissions: " + phone + ".",
          "ຖ້າພຽງແຕ່ຢາກທ່ຽວ ຫຼື ສົນທະນາງ່າຍໆ ຄອສສັ້ນກໍ່ພໍແລ້ວ; ແຕ່ຖ້າຄອບຄົວຢາກໃຫ້ລູກຮຽນແບບເປັນລະບົບ 3 ປີ ໄດ້ພື້ນຖານຫຼັກສູດຊັ້ນສູງ ແລະ ມີຄວາມສາມາດເຮັດວຽກໃນວຽງຈັນ ຫຼື ທຸລະກິດຂ້າມຊາດ ເສັ້ນທາງຄົບຊຸດທີ່ເໝາະສົມກວ່າຄື ພາສາຈີນທຸລະກິດ + ທັກສະວິຊາຊີບ + AI. ປຶກສາການຮັບສະໝັກ: " + phone + ".",
          "여행이나 간단한 대화가 목적이라면 단기 강좌로도 충분합니다. 그러나 3년간 체계적으로 배우고 고등직업과정 이수 경력과 비엔티안·국제 기업에서 일할 역량을 원한다면 비즈니스 중국어＋직업기술＋AI의 완결된 경로가 더 안정적입니다. 입학 문의: " + phone + ".",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L(
          "完全没有学过中文（零基础），能跟上商务汉语课程吗？",
          "Can a complete beginner keep up with the business Chinese course?",
          "ຖ້າບໍ່ເຄີຍຮຽນຈີນເລີຍ ຈະຕາມວິຊາພາສາຈີນທຸລະກິດທັນບໍ່?",
          "중국어를 전혀 몰라도 비즈니스 중국어 수업을 따라갈 수 있나요?",
        ),
        a: L(
          "可以。学校课程设置兼顾零基础起点，学生按照周一至周五上午 8:00–12:00 的教学节奏从基础阶段循序渐进学习，逐步掌握职场所需的中文表达能力。",
          "Yes. The curriculum is designed for complete beginners. Students start at foundation level on the Monday–Friday 8:00–12:00 schedule and build the Chinese skills needed at work step by step.",
          "ໄດ້. ຫຼັກສູດອອກແບບໃຫ້ເໝາະກັບຜູ້ເລີ່ມຮຽນ ໂດຍເລີ່ມຈາກລະດັບພື້ນຖານຕາມຕາຕະລາງຈັນ-ສຸກ 8:00-12:00 ແລ້ວຄ່ອຍໆສ້າງທັກສະພາສາຈີນທີ່ໃຊ້ໃນບ່ອນເຮັດວຽກ.",
          "네. 과정은 완전 초보자도 시작할 수 있도록 구성되어 있으며, 월–금 8:00–12:00 수업으로 기초부터 단계적으로 업무에 필요한 중국어 표현 역량을 쌓습니다.",
        ),
      },
      {
        q: L(
          "民族职业技术学院（ETVC）在哪里？学制是几年？",
          "Where is ETVC and how long is the programme?",
          "ວິທະຍາໄລ ETVC ຢູ່ໃສ? ຮຽນຈັກປີ?",
          "ETVC는 어디에 있고 학제는 몇 년인가요?",
        ),
        a: L(
          "学校位于老挝万象首都赛塔尼县永坎村（ບ້ານວຽງແກ້ວ, ເມືອງໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ），开设三年制高等职业课程（Higher Diploma），创办于 2020 年。",
          "ETVC is in Ban Viengkham, Xaythany District, Vientiane Capital (ບ້ານວຽງແກ້ວ, ເມືອງໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ). It opened in 2020 and runs a three-year Higher Diploma programme.",
          "ວິທະຍາໄລຕັ້ງຢູ່ບ້ານວຽງແກ້ວ ເມືອງໄຊທານີ ນະຄອນຫຼວງວຽງຈັນ ເປີດສອນຫຼັກສູດຊັ້ນສູງ 3 ປີ ສ້າງຕັ້ງປີ 2020.",
          "학교는 라오스 비엔티안 수도 사이타니현 비엥캄 마을에 있으며 2020년에 설립되어 3년제 고등직업과정을 운영합니다.",
        ),
      },
      {
        q: L(
          "只靠课堂学习能适应公司工作吗？学校有实习安排吗？",
          "Can classroom study alone prepare a student for company work? Are there internships?",
          "ຮຽນແຕ່ໃນຫ້ອງຈະປັບຕົວເຂົ້າວຽກບໍລິສັດໄດ້ບໍ່? ມີການຝຶກງານບໍ່?",
          "수업만으로 회사 업무에 적응할 수 있나요? 인턴십이 있나요?",
        ),
        a: L(
          "三年制完整培养体系中包含企业实习环节，旨在帮助学生在毕业前进入真实企业环境历练，把课堂所学转化为实际工作能力。具体年级和时长以校方说明为准。",
          "The full three-year programme includes a company internship so students can work in a real business before graduating and turn what they learned in class into practical ability. The year and length follow the college's own notice.",
          "ຫຼັກສູດ 3 ປີມີການຝຶກງານໃນທຸລະກິດ ເພື່ອໃຫ້ນັກຮຽນໄດ້ລົງສະໜາມກ່ອນຈົບ ແລະ ນຳຄວາມຮູ້ໃນຫ້ອງຮຽນໄປໃຊ້ໃຫ້ເປັນປະໂຫຍດ. ປີ ແລະ ໄລຍະເວລາຕາມການແຈ້ງຂອງວິທະຍາໄລ.",
          "3년 과정에는 졸업 전 실제 기업에서 일하며 교실에서 배운 내용을 실무 역량으로 바꾸는 인턴십이 포함됩니다. 학년과 기간은 학교 안내를 따릅니다.",
        ),
      },
      {
        q: L(
          "学生在校期间会接触 AI 相关的学习内容吗？",
          "Will students learn anything related to AI while at the college?",
          "ນັກຮຽນຈະໄດ້ຮຽນເນື້ອຫາທີ່ກ່ຽວກັບ AI ບໍ່?",
          "재학 중 AI 관련 내용을 배우나요?",
        ),
        a: L(
          "会的。学校开设 AI 应用相关教学，引导学生把 AI 工具融入日常学习与工作任务训练中，帮助毕业生更好地适应现代企业的工作方式。",
          "Yes. The college teaches AI applications and guides students to use AI tools in daily study and work tasks, helping graduates adapt to the way modern companies work.",
          "ມີ. ວິທະຍາໄລສອນການນຳໃຊ້ AI ແລະ ແນະນຳໃຫ້ນັກຮຽນໃຊ້ເຄື່ອງມື AI ໃນການຮຽນ ແລະ ການຝຶກງານ ເພື່ອໃຫ້ຜູ້ຈົບປັບຕົວເຂົ້າກັບວິທີເຮັດວຽກຂອງທຸລະກິດສະໄໝໃໝ່ໄດ້.",
          "네. 학교는 AI 활용을 가르치고 학생들이 학습과 업무 과제에 AI 도구를 쓰도록 지도하여 졸업생이 현대 기업의 업무 방식을 더 잘 따를 수 있도록 합니다.",
        ),
      },
      {
        q: L(
          "读完三年制课程后，学校在就业方面提供哪些支持？",
          "What support does the college provide for employment after the three-year programme?",
          "ຫຼັງຈົບຫຼັກສູດ 3 ປີ ວິທະຍາໄລໃຫ້ການສະໜັບສະໜູນດ້ານການເຮັດວຽກແນວໃດ?",
          "3년 과정을 마친 후 학교는 취업 관련 어떤 지원을 제공하나요?",
        ),
        a: L(
          "学校不承诺具体的录用结果，但会通过三年系统课程、AI 实用技能训练及企业实习机制，扎实培养学生的职场竞争力。",
          "The college does not promise specific hiring outcomes. Instead it builds employability through three years of structured courses, practical AI skills and a company internship.",
          "ວິທະຍາໄລບໍ່ສັນຍາຜົນການຈ້າງທີ່ເຈາະຈົງ ແຕ່ຈະສ້າງຄວາມສາມາດໃຫ້ນັກຮຽນຜ່ານຫຼັກສູດ 3 ປີ, ທັກສະ AI ທີ່ໃຊ້ໄດ້ ແລະ ການຝຶກງານໃນທຸລະກິດ.",
          "학교는 구체적인 채용 결과를 약속하지 않습니다. 대신 3년 체계 교육, 실용적인 AI 역량 훈련, 기업 실습을 통해 취업 경쟁력을 키웁니다.",
        ),
      },
    ],
    related: [
      "business-chinese-in-laos",
      "business-chinese-curriculum",
      "class-schedule",
      "what-is-etvc",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. 民族职业技术学院是一所什么学校
  // ─────────────────────────────────────────────────────────────
  {
    slug: "what-is-etvc",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "民族职业技术学院是一所什么学校？在老挝找“中文 + 职业”方向的家庭先看这里",
      "What kind of college is ETVC? A guide for families in Laos looking for Chinese plus vocational training",
      "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າເປັນໂຮງຮຽນແບບໃດ? ຄຳແນະນຳສຳລັບຄອບຄົວໃນລາວທີ່ຊອກຫາພາສາຈີນ + ວິຊາຊີບ",
      "민족직업기술대학은 어떤 학교인가? 라오스에서 중국어＋직업 교육을 찾는 가족을 위한 안내",
    ),
    description: L(
      "ETVC 创办于 2020 年，与老挝建国阵线合作办学，位于万象市赛塔尼县永坎村，开设三年制高等职业课程，专注商务汉语与职业技能，每年 50 个奖学金名额。",
      "Founded in 2020 with the Lao Front for National Development, ETVC is in Ban Viengkham, Xaythany District, Vientiane. It runs a three-year Higher Diploma in business Chinese and vocational skills, with 50 scholarships a year.",
      "ETVC ສ້າງຕັ້ງປີ 2020 ຮ່ວມກັບແນວລາວສ້າງຊາດ ຕັ້ງຢູ່ບ້ານວຽງແກ້ວ ເມືອງໄຊທານີ ວຽງຈັນ ສອນຫຼັກສູດຊັ້ນສູງ 3 ປີ ດ້ານພາສາຈີນທຸລະກິດ ແລະ ວິຊາຊີບ ມີ 50 ທຶນຕໍ່ປີ.",
      "ETVC는 2020년 라오스건국전선과 협력해 설립된 비엔티안 사이타니현 비엥캄 마을의 3년제 고등직업대학입니다. 비즈니스 중국어와 직업기술을 가르치며 연 50명 장학금을 지급합니다.",
    ),
    answer: L(
      "民族职业技术学院（ETVC）是一所位于老挝万象首都、专注于商务汉语与职业技能教育的三年制高等职业院校，创办于 2020 年，由校方与老挝建国阵线合作创办，每年提供 50 个奖学金名额。",
      "Ethnic Technical and Vocational College (ETVC) is a three-year Higher Diploma college in Vientiane, Laos, focused on business Chinese and vocational skills. Founded in 2020 with the Lao Front for National Development, it awards 50 scholarships a year.",
      "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ (ETVC) ເປັນວິທະຍາໄລວິຊາຊີບຊັ້ນສູງ 3 ປີ ຢູ່ວຽງຈັນ ປະເທດລາວ ເນັ້ນພາສາຈີນທຸລະກິດ ແລະ ທັກສະວິຊາຊີບ. ສ້າງຕັ້ງປີ 2020 ຮ່ວມກັບແນວລາວສ້າງຊາດ ມີ 50 ທຶນຕໍ່ປີ.",
      "민족직업기술대학(ETVC)은 라오스 비엔티안에 있는 비즈니스 중국어·직업기술 중심 3년제 고등직업대학입니다. 2020년 라오스건국전선과 협력해 설립되었고 연 50명 장학금을 지급합니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L(
          "学校的办学背景与核心定位",
          "Background and core focus",
          "ປະຫວັດ ແລະ ຈຸດຢືນຫຼັກຂອງໂຮງຮຽນ",
          "학교의 설립 배경과 핵심 방향",
        ),
      },
      {
        type: "p",
        text: L(
          "很多正在为孩子规划高中（M.7）毕业后出路的家庭，常常在“直接去打工”和“继续读书”之间犹豫。如果孩子没有一门能立住脚的语言和实用本领，过早进入社会往往只能从事简单体力工作；而如果一味追求纯理论学习，又担心读完后无法直接适应企业用人需求。ETVC 正是为了填补这一空白而设立的。",
          "Many families planning for life after M.7 hesitate between going straight to work and continuing their studies. Without a usable language and practical skills, young people often end up in simple manual work; purely theoretical study, on the other hand, may not prepare them for employers. ETVC was set up to bridge that gap.",
          "ຄອບຄົວຫຼາຍແຫ່ງທີ່ກຳລັງວາງແຜນຫຼັງຈົບ ມ.7 ມັກລັງເລລະຫວ່າງການໄປເຮັດວຽກກັບການຮຽນຕໍ່. ຖ້າບໍ່ມີພາສາ ແລະ ທັກສະໃຊ້ໄດ້ ການເຂົ້າສູ່ສັງຄົມໄວເກິນໄປມັກເຮັດໃຫ້ໄດ້ແຕ່ວຽກງ່າຍໆ; ການຮຽນແບບທິດສະດີລ້ວນໆ ກໍ່ເຮັດໃຫ້ກົວວ່າຈົບແລ້ວບໍ່ເຂົ້າກັບຄວາມຕ້ອງການຂອງທຸລະກິດ. ETVC ຈຶ່ງຖືກສ້າງຂຶ້ນເພື່ອເຕີມຊ່ອງຫວ່າງນີ້.",
          "M.7 졸업 이후 진로를 고민하는 가족은 취업과 진학 사이에서 망설이기 쉽습니다. 쓸 수 있는 언어와 실무 역량이 없으면 이른 취업은 단순 육체노동으로 이어지기 쉽고, 이론 중심 교육은 기업의 채용 수요와 맞지 않을 수 있습니다. ETVC는 이 간극을 메우기 위해 설립되었습니다.",
        ),
      },
      {
        type: "table",
        head: [
          L("核心维度", "Dimension", "ມິຕິຫຼັກ", "핵심 항목"),
          L("学校基本情况", "College at a glance", "ຂໍ້ມູນພື້ນຖານ", "학교 개요"),
        ],
        rows: [
          [
            L("学校全称", "Full name", "ຊື່ເຕັມ", "정식 명칭"),
            L("民族职业技术学院 / Ethnic Technical and Vocational College (ETVC)", "Ethnic Technical and Vocational College (ETVC) / 民族职业技术学院", "ວິທະຍາໄລເຕັກນິກວິຊາຊີບຊົນເຜົ່າ / Ethnic Technical and Vocational College (ETVC)", "민족직업기술대학 / Ethnic Technical and Vocational College (ETVC)"),
          ],
          [
            L("创办时间与背景", "Founded and partner", "ປີສ້າງຕັ້ງ ແລະ ຄູ່ຮ່ວມມື", "설립 연도와 협력 기관"),
            L("2020 年创办，与老挝建国阵线（ແນວລາວສ້າງຊາດ）合作创办", "Founded in 2020 with the Lao Front for National Development (ແນວລາວສ້າງຊາດ)", "ສ້າງຕັ້ງປີ 2020 ຮ່ວມກັບແນວລາວສ້າງຊາດ", "2020년 라오스건국전선(ແນວລາວສ້າງຊາດ)과 협력 설립"),
          ],
          [
            L("办学层次与学制", "Level and duration", "ລະດັບ ແລະ ໄລຍະຮຽນ", "학위 수준과 학제"),
            L("三年制高等职业课程（Higher Diploma）", "Three-year Higher Diploma programme", "ຫຼັກສູດຊັ້ນສູງ 3 ປີ (Higher Diploma)", "3년제 고등직업과정(Higher Diploma)"),
          ],
          [
            L("校区所在地", "Campus", "ທີ່ຕັ້ງ", "캠퍼스 위치"),
            L("老挝万象市赛塔尼县永坎村", "Ban Viengkham, Xaythany District, Vientiane Capital, Lao PDR", "ບ້ານວຽງແກ້ວ, ເມືອງໄຊທານີ, ນະຄອນຫຼວງວຽງຈັນ", "라오스 비엔티안 수도 사이타니현 비엥캄 마을"),
          ],
        ],
      },
      {
        type: "h2",
        text: L(
          "在这里读书，主要解决学生哪三个问题？",
          "Three problems this education addresses",
          "ການຮຽນທີ່ນີ້ຊ່ວຍແກ້ບັນຫາໃດແດ່ 3 ຢ່າງ?",
          "이 교육이 해결하는 세 가지 문제",
        ),
      },
      {
        type: "p",
        text: L(
          "面对老挝当下越来越多的中资企业与跨境商业往来，学校围绕“学好双语、发展职业、走向国际”三个核心方向来培养学生：",
          "As Chinese-owned businesses and cross-border trade grow in Laos, the college builds its teaching around three directions: learn two languages, build a career and go global.",
          "ດ້ວຍທຸລະກິດຈີນ ແລະ ການຄ້າຂ້າມຊາດທີ່ເພີ່ມຂຶ້ນໃນລາວ ວິທະຍາໄລຈຶ່ງບຳລຸງນັກຮຽນຕາມ 3 ທິດທາງຫຼັກຄື ຮຽນຮູ້ສອງພາສາ ພັດທະນາວິຊາຊີບ ແລະ ກ້າວໄກສູ່ສາກົນ:",
          "라오스에서 중국 기업과 국제 교역이 늘어나는 상황에 맞춰 학교는 두 언어 배우기, 직업 키우기, 세계로 나아가기라는 세 방향으로 학생을 키웁니다.",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "把中文变成工作语言：不同于只教日常问候的兴趣班，学校重点培养学生在真实办公与商务环境中的中文沟通能力，让零基础起步的学生也能一步步听得懂、说得出、用得上。",
            "Making Chinese a working language: unlike hobby classes that only teach greetings, the college focuses on communication in real office and business settings, so even complete beginners gradually learn to understand, speak and use the language.",
            "ເຮັດໃຫ້ພາສາຈີນເປັນພາສາເຮັດວຽກ: ຕ່າງຈາກຄອສທີ່ສອນແຕ່ຄຳທັກທາຍ ວິທະຍາໄລເນັ້ນທັກສະສື່ສານໃນຫ້ອງການ ແລະ ທຸລະກິດຈິງ ໃຫ້ຜູ້ເລີ່ມຮຽນຄ່ອຍໆເຂົ້າໃຈ ເວົ້າ ແລະ ໃຊ້ໄດ້.",
            "중국어를 업무 언어로: 인사말만 가르치는 취미 강좌와 달리 실제 사무실·비즈니스 상황에서의 의사소통에 집중해 완전 초보자도 단계적으로 듣고 말하고 활용할 수 있게 합니다.",
          ),
          L(
            "让现代工具成为标配：学校将 AI 应用融入日常学习与任务训练中，让学生在校期间就习惯使用智能办公工具辅助处理工作任务，毕业时能跟上现代企业的工作节奏。",
            "Making modern tools standard: AI is woven into daily study and task practice, so students get used to smart office tools before graduation and can keep up with modern companies.",
            "ໃຊ້ເຄື່ອງມືສະໄໝໃໝ່ເປັນປົກກະຕິ: ວິທະຍາໄລນຳ AI ມາໃຊ້ໃນການຮຽນ ແລະ ຝຶກງານ ໃຫ້ນັກຮຽນຄຸ້ນກັບເຄື່ອງມືຫ້ອງການອັດສະລິຍະກ່ອນຈົບ ແລະ ຕາມທັນຈັງຫວະທຸລະກິດສະໄໝໃໝ່ໄດ້.",
            "현대 도구를 기본으로: AI 활용을 학습과 과제 훈련에 녹여 학생들이 졸업 전부터 스마트 오피스 도구에 익숙해지고 현대 기업의 업무 속도를 따라갈 수 있도록 합니다.",
          ),
          L(
            "用实习打通校园与企业：三年制培养过程并非关起门来读书，学校设有企业实习机制，帮助学生在正式走上社会前提前接触真实工作场景，熟悉职场规则。",
            "Linking campus to employers through internships: the three-year programme is not classroom-only. A company internship lets students experience real work before they graduate and learn workplace rules.",
            "ເຊື່ອມໂຮງຮຽນກັບທຸລະກິດດ້ວຍການຝຶກງານ: ການຮຽນ 3 ປີບໍ່ແມ່ນຮຽນແຕ່ໃນຫ້ອງ ວິທະຍາໄລມີກົນໄກຝຶກງານໃນທຸລະກິດ ໃຫ້ນັກຮຽນໄດ້ສຳຜັດສະຖານະການເຮັດວຽກຈິງກ່ອນອອກສູ່ສັງຄົມ.",
            "인턴십으로 학교와 기업 연결: 3년 과정은 교실에만 머물지 않습니다. 기업 실습을 통해 졸업 전 실제 업무 현장을 경험하고 직장 규칙을 익힙니다.",
          ),
        ],
      },
      {
        type: "h2",
        text: L(
          "什么样的学生和家庭适合关注 ETVC？",
          "Who should consider ETVC?",
          "ນັກຮຽນ ແລະ ຄອບຄົວແບບໃດຄວນສົນໃຈ ETVC?",
          "ETVC를 고려하면 좋은 학생과 가족",
        ),
      },
      {
        type: "p",
        text: L(
          "无论是居住在万象市区的走读生、来自外省与民族地区的 M.7 毕业生，还是希望在老挝本地接受中文与职业教育的华人及跨境家庭，只要希望孩子用三年时间掌握一门在区域市场真正用得上的双语职业能力，都可以把 ETVC 纳入择校考察范围。招生咨询：" + phone + "。",
          "Day students in Vientiane, M.7 graduates from other provinces and ethnic areas, and Chinese or cross-border families who want Chinese and vocational education in Laos can all consider ETVC — as long as the goal is a bilingual vocational skill that is genuinely useful in the regional market after three years. Admissions: " + phone + ".",
          "ບໍ່ວ່າຈະເປັນນັກຮຽນຢູ່ໃນເມືອງວຽງຈັນທີ່ກັບບ້ານໄດ້, ຜູ້ຈົບ ມ.7 ຈາກແຂວງອື່ນ ແລະ ເຂດຊົນເຜົ່າ, ຫຼື ຄອບຄົວເຊື້ອສາຍຈີນ ແລະ ຄອບຄົວຂ້າມຊາດທີ່ຢາກໃຫ້ລູກຮຽນພາສາຈີນ ແລະ ວິຊາຊີບໃນລາວ ກໍ່ສາມາດພິຈາລະນາ ETVC ໄດ້ ຖ້າເປົ້າໝາຍແມ່ນໃຫ້ລູກມີທັກສະວິຊາຊີບສອງພາສາທີ່ໃຊ້ໄດ້ຈິງໃນຕະຫຼາດພາກພື້ນພາຍໃນ 3 ປີ. ປຶກສາການຮັບສະໝັກ: " + phone + ".",
          "비엔티안 시내 통학생, 다른 성·소수민족 지역의 M.7 졸업생, 라오스에서 중국어와 직업교육을 받고 싶은 화교·국제 가족 모두 ETVC를 고려할 수 있습니다. 3년 안에 지역 시장에서 실제로 쓸 수 있는 이중언어 직업 역량을 키우는 것이 목표라면 적합합니다. 입학 문의: " + phone + ".",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L(
          "学校的名字里有“民族”二字，只招收少数民族学生吗？",
          "Does 'ethnic' in the college name mean it only admits ethnic minority students?",
          "ຊື່ໂຮງຮຽນມີຄຳວ່າ ຊົນເຜົ່າ ແປວ່າຮັບແຕ່ນັກຮຽນຊົນເຜົ່າບໍ່?",
          "교명에 '민족'이 들어가면 소수민족 학생만 모집하나요?",
        ),
        a: L(
          "不是的。学校面向所有符合条件的学生开放报名，同时每年设有 50 个奖学金名额，支持成绩优秀、家庭困难以及偏远地区民族学生就学（具体申请细则以校方书面文件为准）。",
          "No. The college is open to all eligible students. It also awards 50 scholarships a year to support students with strong results, students from low-income families and ethnic minority students from remote areas (current college documents govern the application rules).",
          "ບໍ່ແມ່ນ. ວິທະຍາໄລເປີດຮັບນັກຮຽນທີ່ມີຄຸນສົມບັດທຸກຄົນ ແລະ ມີ 50 ທຶນຕໍ່ປີ ສຳລັບນັກຮຽນຜົນຮຽນດີ, ຄອບຄົວທຸກຍາກ ແລະ ນັກຮຽນຊົນເຜົ່າຈາກເຂດຫ່າງໄກ (ລະບຽບການຕາມເອກະສານຂອງວິທະຍາໄລ).",
          "아닙니다. 학교는 자격을 갖춘 모든 학생에게 열려 있으며, 매년 50개 장학금으로 성적 우수자·저소득 가정 학생·오지 소수민족 학생을 지원합니다(신청 세부 기준은 학교 문서를 따릅니다).",
        ),
      },
      {
        q: L(
          "学校的作息时间是怎么安排的？方便学生兼顾家庭或个人安排吗？",
          "What are the class hours? Can students balance family or personal commitments?",
          "ຕາຕະລາງຮຽນເປັນແນວໃດ? ນັກຮຽນສາມາດຈັດການເລື່ອງຄອບຄົວໄດ້ບໍ່?",
          "수업 시간은 어떻게 되나요? 가정이나 개인 일과 병행할 수 있나요?",
        ),
        a: L(
          "学校实行周一至周五上午 8:00–12:00 的规律上课时间，下午时间相对灵活，方便万象市区走读生通勤，也便于学生安排课后练习与生活事务。下午是否有校方统一安排，以报名时校方说明为准。",
          "Classes run Monday to Friday, 8:00–12:00. Afternoons are relatively flexible, which helps day students commute and leaves time for practice and personal matters. Whether the college schedules anything in the afternoon should be confirmed at enrolment.",
          "ຮຽນຈັນ-ສຸກ 8:00-12:00 ເປັນປະຈຳ ຕອນບ່າຍມີຄວາມຍືດຫຍຸ່ນ ຊ່ວຍໃຫ້ນັກຮຽນໃນເມືອງວຽງຈັນເດີນທາງໄດ້ ແລະ ມີເວລາຝຶກຫັດ ແລະ ຈັດການເລື່ອງສ່ວນຕົວ. ຕອນບ່າຍມີກິດຈະກຳຂອງໂຮງຮຽນຫຼືບໍ່ ໃຫ້ຖາມຕອນສະໝັກ.",
          "수업은 월–금 8:00–12:00이며 오후는 비교적 유연합니다. 비엔티안 시내 통학생의 이동과 수업 후 연습·개인 일정에 도움이 됩니다. 오후에 학교 일정이 있는지는 등록 시 확인하세요.",
        ),
      },
      {
        q: L(
          "报名需要具备中文基础吗？",
          "Do applicants need to already know some Chinese?",
          "ການສະໝັກຕ້ອງມີພື້ນຖານພາສາຈີນບໍ່?",
          "지원 시 중국어 기초가 필요한가요?",
        ),
        a: L(
          "不需要。学校课程设置兼顾零基础学生，从基础阶段循序渐进开展教学，只要按照学校的教学节奏踏实学习即可。",
          "No. The curriculum is designed to include complete beginners and starts at foundation level. Students simply need to follow the college's teaching pace.",
          "ບໍ່ຕ້ອງ. ຫຼັກສູດອອກແບບໃຫ້ເໝາະກັບຜູ້ເລີ່ມຮຽນ ເລີ່ມຈາກລະດັບພື້ນຖານ ແລ້ວຄ່ອຍໆສອນຕາມຈັງຫວະຂອງໂຮງຮຽນ.",
          "아니요. 과정은 완전 초보자도 시작할 수 있도록 기초 단계부터 단계적으로 진행됩니다.",
        ),
      },
      {
        q: L(
          "学校有提供企业实习机会吗？毕业后的就业支持有哪些？",
          "Does the college offer company internships? What support does it provide after graduation?",
          "ມີການຝຶກງານໃນທຸລະກິດບໍ່? ຫຼັງຈົບມີການສະໜັບສະໜູນດ້ານວຽກເຮັດງານທຳແນວໃດ?",
          "기업 인턴십이 있나요? 졸업 후 취업 지원은 어떤가요?",
        ),
        a: L(
          "三年制完整培养体系中包含企业实习环节，帮助学生提前适应职场。学校不承诺具体的录用结果，而是通过扎实的能力培养与实习机制支持学生就业。",
          "The full three-year programme includes a company internship to help students adjust to the workplace. The college does not promise specific hiring outcomes; it supports employment through solid skills training and internships.",
          "ຫຼັກສູດ 3 ປີມີການຝຶກງານໃນທຸລະກິດ ເພື່ອໃຫ້ນັກຮຽນຄຸ້ນກັບບ່ອນເຮັດວຽກລ່ວງໜ້າ. ວິທະຍາໄລບໍ່ສັນຍາຜົນການຈ້າງທີ່ເຈາະຈົງ ແຕ່ສະໜັບສະໜູນການເຮັດວຽກດ້ວຍການສ້າງທັກສະ ແລະ ການຝຶກງານ.",
          "3년 과정에는 직장 적응을 돕는 기업 인턴십이 포함됩니다. 학교는 구체적인 채용 결과를 약속하지 않고, 탄탄한 역량 교육과 실습으로 취업을 돕습니다.",
        ),
      },
      {
        q: L(
          "如果想进一步了解招生或核实学校信息，可以通过什么语言沟通？",
          "Which languages can I use to ask about admissions or verify college information?",
          "ຢາກຮູ້ເພີ່ມເຕີມ ຫຼື ກວດສອບຂໍ້ມູນໂຮງຮຽນ ສາມາດໃຊ້ພາສາໃດແດ່?",
          "입학 문의나 학교 정보 확인은 어떤 언어로 할 수 있나요?",
        ),
        a: L(
          "学校提供老挝语、中文、英文、韩文四种语言的官方信息与招生沟通渠道，家长和学生可以使用最熟悉的语言进行咨询。招生咨询：" + phone + "。",
          "The college publishes official information and handles admissions enquiries in Lao, Chinese, English and Korean. Families can use whichever language they are most comfortable with. Admissions: " + phone + ".",
          "ວິທະຍາໄລມີຂໍ້ມູນທາງການ ແລະ ຊ່ອງທາງປຶກສາການຮັບສະໝັກ 4 ພາສາຄື ລາວ, ຈີນ, ອັງກິດ ແລະ ເກົາຫຼີ. ພໍ່ແມ່ ແລະ ນັກຮຽນສາມາດໃຊ້ພາສາທີ່ຕົນຖືກຖະໜົງໄດ້. ປຶກສາ: " + phone + ".",
          "학교는 라오스어·중국어·영어·한국어 네 언어로 공식 정보와 입학 상담을 제공합니다. 익숙한 언어로 문의하시면 됩니다. 입학 문의: " + phone + ".",
        ),
      },
    ],
    related: [
      "business-chinese-vs-general-chinese",
      "class-schedule",
      "business-chinese-curriculum",
      "tuition-total-and-instalments",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. 上课时间怎么安排
  // ─────────────────────────────────────────────────────────────
  {
    slug: "class-schedule",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "上课时间怎么安排？周一至周五上午的一天是什么节奏",
      "What are the class hours? A Monday-to-Friday morning at ETVC",
      "ຈັດການຮຽນແນວໃດ? ຈັງຫວະມື້ໜຶ່ງຕອນເຊົ້າ ຈັນ-ສຸກ",
      "수업 시간은 어떻게 되나요? 월요일부터 금요일까지의 오전 일과",
    ),
    description: L(
      "ETVC 上课时间为周一至周五 8:00–12:00，一天四小时。文章讲清通勤、上午四小时练什么、为什么安排在上午，以及家长怎么跟进。",
      "ETVC classes run Monday to Friday, 8:00–12:00 — four hours a day. This guide covers commuting, what those four hours involve, why mornings were chosen and how parents can follow progress.",
      "ETVC ຮຽນຈັນ-ສຸກ 8:00-12:00 ມື້ລະ 4 ຊົ່ວໂມງ. ບົດນີ້ອະທິບາຍການເດີນທາງ, ສິ່ງທີ່ຝຶກໃນ 4 ຊົ່ວໂມງ ແລະ ວິທີທີ່ພໍ່ແມ່ຕິດຕາມ.",
      "ETVC 수업은 월–금 8:00–12:00, 하루 4시간입니다. 통학, 오전 4시간의 내용, 오전 수업 이유, 학부모의 확인 방법을 정리했습니다.",
    ),
    answer: L(
      "ETVC 的上课时间是周一到周五 8:00 到中午 12 点，一天四个小时。学校在万象市赛塔尼县永坎村，读的是三年制高等职业课程。一周五天、一天一个上午，这是孩子在学校的基本节奏。",
      "ETVC classes run Monday to Friday, 8:00 to 12:00 — four hours a day. The campus is in Ban Viengkham, Xaythany District, Vientiane, and the programme is a three-year Higher Diploma. Five mornings a week is the basic rhythm.",
      "ETVC ຮຽນຈັນ-ສຸກ 8:00 ຫາ 12:00 ມື້ລະ 4 ຊົ່ວໂມງ. ວິທະຍາໄລຢູ່ບ້ານວຽງແກ້ວ ເມືອງໄຊທານີ ວຽງຈັນ ແລະ ເປັນຫຼັກສູດຊັ້ນສູງ 3 ປີ. ຫ້າເຊົ້າຕໍ່ອາທິດແມ່ນຈັງຫວະພື້ນຖານ.",
      "ETVC 수업은 월요일부터 금요일까지 8:00–12:00, 하루 4시간입니다. 학교는 비엔티안 사이타니현 비엥캄 마을에 있고 3년제 고등직업과정입니다. 주 5회 오전 수업이 기본 일과입니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L(
          "早上出门前：先把通勤算进去",
          "Before leaving home: work out the commute",
          "ກ່ອນອອກຈາກບ້ານ: ຄິດໄລ່ເວລາເດີນທາງກ່ອນ",
          "집을 나서기 전: 통학 시간을 먼저 계산하기",
        ),
      },
      {
        type: "p",
        text: L(
          "8 点上课，意味着孩子要在 8 点前进校。从家到学校要多久，取决于住在哪里、用什么交通、几点出发——万象不同区域差别很大。最稳妥的办法是报名前按实际住处走一趟，把路上时间算进每天的安排。",
          "An 8:00 start means being on campus before 8:00. How long the trip takes depends on where you live, how you travel and when you leave — it varies widely across Vientiane. The safest approach is to do the journey once from your actual address before enrolling and build that time into the daily plan.",
          "ເລີ່ມຮຽນ 8:00 ແປວ່າຕ້ອງເຂົ້າໂຮງຮຽນກ່ອນ 8:00. ໄລຍະທາງຂຶ້ນກັບທີ່ຢູ່, ວິທີເດີນທາງ ແລະ ເວລາອອກຕົວ — ແຕກຕ່າງກັນຫຼາຍໃນແຕ່ລະເຂດຂອງວຽງຈັນ. ວິທີທີ່ປອດໄພທີ່ສຸດແມ່ນໄປທົດລອງເສັ້ນທາງຈາກບ້ານຈິງກ່ອນສະໝັກ ແລ້ວນັບເວລານັ້ນເຂົ້າແຜນປະຈຳວັນ.",
          "8시에 수업이 시작되므로 8시 전에 교내에 도착해야 합니다. 소요 시간은 거주지, 교통수단, 출발 시각에 따라 비엔티안 지역별로 크게 다릅니다. 등록 전 실제 주소에서 한 번 이동해 보고 그 시간을 일과에 반영하는 것이 가장 안전합니다.",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "住得近：骑摩托或步行十几分钟能到，早上出门压力小，这个作息几乎不用调整家庭节奏。",
            "Nearby: a ten-minute motorbike ride or walk, little morning pressure and almost no change to the family routine.",
            "ຢູ່ໃກ້: ຂີ່ລົດຈັກ ຫຼື ຍ່າງປະມານ 10 ນາທີ ກໍ່ຮອດ ບໍ່ມີຄວາມກົດດັນຕອນເຊົ້າ ແລະ ບໍ່ຕ້ອງປ່ຽນຈັງຫວະຄອບຄົວ.",
            "가까운 곳: 오토바이나 도보로 10분 정도면 도착해 아침 부담이 적고 가정 일과를 거의 바꾸지 않아도 됩니다.",
          ),
          L(
            "住在本市其他区：要考虑早高峰，来回时间可能比想象中长。孩子每天来回两趟，一个月下来是笔可观的时间成本。",
            "Elsewhere in the city: allow for rush hour — the round trip may take longer than expected. Two trips a day add up to a significant time cost over a month.",
            "ຢູ່ເຂດອື່ນໃນເມືອງ: ຕ້ອງຄຳນຶງເຖິງຊົ່ວໂມງເລັ່ງດ່ວນ ເວລາໄປ-ກັບອາດດົນກວ່າທີ່ຄິດ. ມື້ລະສອງເທື່ອ ເມື່ອຄົບເດືອນຈະເປັນຕົ້ນທຶນເວລາຫຼາຍ.",
            "시내 다른 지역: 출근 시간대를 고려해야 하며 왕복 시간이 예상보다 길 수 있습니다. 하루 두 번 왕복하면 한 달 누적 시간이 적지 않습니다.",
          ),
          L(
            "外地或外省：需要先解决住宿问题。上午上课的好处是下午有时间处理生活事务，但住宿安排要提前定，不能等开学再想。",
            "From outside the capital or another province: accommodation must be arranged first. Morning classes leave afternoons free for daily matters, but housing should be settled before term starts.",
            "ຢູ່ຕ່າງແຂວງ ຫຼື ນອກເມືອງ: ຕ້ອງແກ້ບັນຫາທີ່ຢູ່ອາໄສກ່ອນ. ການຮຽນຕອນເຊົ້າມີຂໍ້ດີຄືຕອນບ່າຍມີເວລາຈັດການເລື່ອງດຳລົງຊີວິດ ແຕ່ຕ້ອງຈັດບ່ອນຢູ່ລ່ວງໜ້າ ບໍ່ແມ່ນລໍຖ້າເປີດຮຽນຄ່ອຍຄິດ.",
            "지방이나 타 성 출신: 먼저 숙소를 정해야 합니다. 오전 수업이라 오후에 생활 일정을 처리할 수 있지만, 숙소는 개학 전에 정해 두어야 합니다.",
          ),
        ],
      },
      {
        type: "p",
        text: L(
          "通勤这件事，别人给的时间参考只能当参考，自己走一趟最准。把这段路算清楚，再决定这个作息对家庭是不是可行。",
          "Other people's commute estimates are only estimates; walking or riding the route yourself is the only reliable check. Work out the journey, then decide whether this schedule works for your family.",
          "ເວລາເດີນທາງທີ່ຄົນອື່ນບອກເປັນພຽງຂໍ້ອ້າງອີງ ການໄປເອງຄັ້ງໜຶ່ງແມ່ນແມ່ນຍຳທີ່ສຸດ. ຄິດເສັ້ນທາງໃຫ້ຊັດເຈນແລ້ວຈຶ່ງຕັດສິນວ່າຕາຕະລາງນີ້ເໝາະກັບຄອບຄົວຫຼືບໍ່.",
          "남이 알려준 통학 시간은 참고일 뿐입니다. 직접 한 번 다녀보는 것이 가장 정확합니다. 이동 시간을 확인한 뒤 이 일과가 가정에 맞는지 판단하세요.",
        ),
      },
      {
        type: "h2",
        text: L(
          "上午四小时：到底在练什么",
          "The four morning hours: what is actually practised",
          "ສີ່ຊົ່ວໂມງຕອນເຊົ້າ: ຝຶກຫຍັງແດ່",
          "오전 네 시간: 실제로 무엇을 연습하나요",
        ),
      },
      {
        type: "p",
        text: L(
          "这四个小时不是坐着听讲。第一学年五门课——听力、口语、阅读、写作、商务汉语——围着同一件事转：让中文从“听不懂”变成“能用”。一门课练一件事：",
          "Those four hours are not spent sitting and listening. The five Year 1 subjects — listening, speaking, reading, writing and Business Chinese — all serve one goal: turning Chinese from unintelligible into usable. Each subject trains one thing:",
          "ສີ່ຊົ່ວໂມງນີ້ບໍ່ແມ່ນນັ່ງຟັງສະເພາະ. ວິຊາປີທີ 1 ທັງ 5 ວິຊາ — ການຟັງ, ການເວົ້າ, ການອ່ານ, ການຂຽນ ແລະ ພາສາຈີນທຸລະກິດ — ລ້ວນແຕ່ເພື່ອເປົ້າໝາຍດຽວກັນ: ເຮັດໃຫ້ພາສາຈີນຈາກຟັງບໍ່ເຂົ້າໃຈກາຍເປັນໃຊ້ໄດ້. ແຕ່ລະວິຊາຝຶກສິ່ງໜຶ່ງ:",
          "네 시간은 앉아서 듣기만 하는 시간이 아닙니다. 1학년 다섯 과목 — 듣기, 말하기, 읽기, 쓰기, 비즈니스 중국어 — 는 모두 같은 목표, 즉 중국어를 '알아듣지 못하는 언어'에서 '쓸 수 있는 언어'로 만드는 데 쓰입니다. 각 과목은 한 가지를 훈련합니다:",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "听力练的是听懂指令。工作现场里，听懂对方说什么，是第一步。",
            "Listening trains understanding instructions — the first step in any workplace.",
            "ການຟັງຝຶກໃຫ້ເຂົ້າໃຈຄຳສັ່ງ — ເປັນຂັ້ນທຳອິດໃນບ່ອນເຮັດວຽກ.",
            "듣기는 지시를 알아듣는 연습입니다. 직장에서 가장 첫 단계입니다.",
          ),
          L(
            "口语练的是敢开口、能回应。很多人学中文卡在“不敢说”，口语课就是把这一步变成日常。",
            "Speaking builds the confidence to open your mouth and respond. Many learners get stuck at 'I don't dare speak'; this class makes speaking routine.",
            "ການເວົ້າຝຶກຄວາມກ້າຫານ ແລະ ການຕອບສະໜອງ. ຄົນຮຽນຈີນຫຼາຍຄົນຕິດຢູ່ທີ່ 'ບໍ່ກ້າເວົ້າ' ວິຊານີ້ຈະເຮັດໃຫ້ການເວົ້າເປັນເລື່ອງປົກກະຕິ.",
            "말하기는 입을 열고 반응하는 자신감을 키웁니다. 많은 학습자가 '말하기가 겁난다'는 단계에 머무르는데, 이 수업은 말하기를 일상으로 만듭니다.",
          ),
          L(
            "阅读练的是看懂材料。单据、通知、聊天记录，这些才是工作里真正要读的东西。",
            "Reading trains understanding documents — forms, notices and chat messages are what you really read at work.",
            "ການອ່ານຝຶກໃຫ້ເຂົ້າໃຈເອກະສານ. ໃບບິນ, ປະກາດ ແລະ ຂໍ້ຄວາມແຊັດ ແມ່ນສິ່ງທີ່ຕ້ອງອ່ານໃນວຽກຈິງ.",
            "읽기는 자료를 이해하는 연습입니다. 작업 현장에서 실제로 읽는 것은 서류, 공지, 메시지입니다.",
          ),
          L(
            "写作练的是写清楚。一条消息、一份记录，能不能说明白，是能力的直接证据。",
            "Writing trains clarity. A message or a note that makes sense is direct evidence of ability.",
            "ການຂຽນຝຶກໃຫ້ຂຽນໃຫ້ຊັດເຈນ. ຂໍ້ຄວາມ ຫຼື ບັນທຶກທີ່ອ່ານເຂົ້າໃຈ ແມ່ນຫຼັກຖານໂດຍກົງຂອງຄວາມສາມາດ.",
            "쓰기는 명확하게 전달하는 연습입니다. 메시지 한 줄이나 기록 하나가 제대로 작성되었는지가 능력의 직접적인 증거입니다.",
          ),
          L(
            "商务汉语练的是把前四门的本事放进工作场景里用一遍。",
            "Business Chinese puts the four core skills to work in workplace scenarios.",
            "ພາສາຈີນທຸລະກິດນຳທັກສະທັງ 4 ດ້ານໄປໃຊ້ໃນສະຖານະການວຽກ.",
            "비즈니스 중국어는 네 가지 기본기를 직무 상황에서 활용해 봅니다.",
          ),
        ],
      },
      {
        type: "p",
        text: L(
          "语言课的特点是每节课都要动嘴、都要有反馈。所以这四个小时的密度，和“坐四小时”是两回事。孩子回家说“累”，多半不是因为时间长，而是因为一直在用脑、在开口。12 点，上午课程结束。下午和周末学校怎么安排，报名时可以直接问校方，以学校当时的通知为准。",
          "Language classes require speaking and feedback every session, so four hours of this is very different from simply sitting for four hours. If a child comes home tired, it is usually from constant thinking and speaking, not from the length of the day. Morning classes end at 12:00. Ask the college at enrolment about afternoon and weekend arrangements; the college's current notice prevails.",
          "ວິຊາພາສາມີລັກສະນະວ່າທຸກໆຄາບຕ້ອງເວົ້າ ແລະ ມີຄຳຕິຊົມ ດັ່ງນັ້ນ 4 ຊົ່ວໂມງນີ້ຈຶ່ງຕ່າງຈາກການນັ່ງຢູ່ 4 ຊົ່ວໂມງ. ຖ້າລູກກັບບ້ານບອກວ່າ 'ເມື່ອຍ' ສ່ວນຫຼາຍບໍ່ແມ່ນຍ້ອນເວລາດົນ ແຕ່ຍ້ອນໃຊ້ສະໝອງ ແລະ ເວົ້າຕະຫຼອດ. ຮຽນຕອນເຊົ້າຈົບ 12:00. ຕອນບ່າຍ ແລະ ທ້າຍອາທິດມີກິດຈະກຳແນວໃດ ໃຫ້ຖາມວິທະຍາໄລຕອນສະໝັກ ແລະ ຖືແຈ້ງການລ່າສຸດເປັນຫຼັກ.",
          "언어 수업은 매 시간 말하고 피드백을 받아야 합니다. 따라서 이 4시간은 단순히 4시간 앉아 있는 것과 다릅니다. 아이가 집에 와서 '힘들다'고 하면 대개 시간 때문이 아니라 계속 생각하고 말했기 때문입니다. 오전 수업은 12시에 끝납니다. 오후와 주말 일정은 등록 시 학교에 문의하고 당시 공지를 따르세요.",
        ),
      },
      {
        type: "h2",
        text: L(
          "为什么安排在上午",
          "Why classes are in the morning",
          "ເປັນຫຍັງຈຶ່ງຈັດຮຽນຕອນເຊົ້າ",
          "오전 수업인 이유",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "时间稳定。周一到周五固定一个上午，家里好安排：早上送、中午接，一天的后半段还能留给孩子自己支配。不用像晚间课程那样，孩子上完课已经很晚。",
            "Stable timing. Five fixed mornings are easy to plan around: drop off in the morning, pick up at noon, and the rest of the day belongs to the child. Unlike evening classes, the day does not end late.",
            "ເວລາໝັ້ນຄົງ. ຈັນ-ສຸກ ຕອນເຊົ້າຄົງທີ່ ຄອບຄົວຈັດງ່າຍ: ສົ່ງຕອນເຊົ້າ ຮັບຕອນທ່ຽງ ອີກເຄິ່ງມື້ຍັງເປັນຂອງລູກ. ບໍ່ຕ້ອງຮຽນຕອນແລງຈົນມືດ.",
            "일정이 안정적입니다. 월요일부터 금요일까지 오전이 고정되어 있어 아침에 태우고 점심에 데려오면 되고, 하루 후반은 아이가 자유롭게 쓸 수 있습니다. 야간 수업처럼 늦게 끝나지도 않습니다.",
          ),
          L(
            "连贯。语言学习最怕断。今天学的词，明天还得遇到；上周开口练过的句子，这周还要再用一次。每周五天的连续性，是零散的周末班很难给的。这也是为什么“一周五天”比“一天多久”更值得家长关注。",
            "Continuity. Language learning breaks easily. Words learned today must reappear tomorrow; sentences practised last week need reuse this week. Five consecutive days are hard for a scattered weekend class to match — which is why 'five days a week' matters more than 'how many hours a day'.",
            "ຕໍ່ເນື່ອງ. ການຮຽນພາສາກົວການຂາດຕອນທີ່ສຸດ. ຄຳທີ່ຮຽນມື້ນີ້ ມື້ອື່ນຕ້ອງໄດ້ພົບອີກ; ປະໂຫຍກທີ່ຝຶກເວົ້າອາທິດກ່ອນ ອາທິດນີ້ຕ້ອງໃຊ້ອີກ. ຄວາມຕໍ່ເນື່ອງ 5 ມື້ຕໍ່ອາທິດ ແມ່ນຄອສທ້າຍອາທິດແບບກະຈົກກະຈາຍເຮັດໄດ້ຍາກ. ນັ້ນຄືເຫດຜົນທີ່ 'ຫ້າມື້ຕໍ່ອາທິດ' ສຳຄັນກວ່າ 'ມື້ລະຈັກຊົ່ວໂມງ'.",
            "연속성입니다. 언어 학습에서 가장 큰 적은 단절입니다. 오늘 배운 단어는 내일 다시 만나야 하고, 지난주 말해 본 문장은 이번 주에 다시 써야 합니다. 주 5일의 연속성은 흩어진 주말 강좌가 따라가기 어렵습니다. 그래서 '하루 몇 시간'보다 '주 며칠'이 더 중요합니다.",
          ),
          L(
            "留出余量。上午结束得早，下午的时间可以由家庭自己规划——补作业、休息、或者做点别的。不过要提醒一句：学校对下午时段有没有统一安排，以报名时校方的说明为准，别先入为主当成“肯定空闲”。",
            "Room to breathe. Finishing early leaves the afternoon for the family to plan — homework, rest or other activities. But check at enrolment whether the college schedules anything in the afternoon; do not assume it is free time.",
            "ມີເວລາເຫຼືອ. ຈົບໄວຕອນທ່ຽງ ຕອນບ່າຍຄອບຄົວຈັດການເອງໄດ້ — ເຮັດວຽກບ້ານ, ພັກ ຫຼື ກິດຈະກຳອື່ນ. ແຕ່ຕ້ອງຖາມໃຫ້ຊັດວ່າຕອນບ່າຍໂຮງຮຽນມີກິດຈະກຳລວມຫຼືບໍ່ ຕາມຄຳອະທິບາຍຕອນສະໝັກ ຢ່າສົມມຸດເອງວ່າວ່າງແນ່ນອນ.",
            "여유가 있습니다. 일찍 끝나면 오후는 가정이 자유롭게 계획할 수 있습니다 — 숙제, 휴식, 다른 활동 등. 다만 등록 시 학교에 오후 일정이 있는지 확인하세요. 당연히 자유 시간이라고 가정하지 마십시오.",
          ),
        ],
      },
      {
        type: "h2",
        text: L(
          "这个节奏适合什么样的家庭",
          "Which families this rhythm suits",
          "ຈັງຫວະນີ້ເໝາະກັບຄອບຄົວແບບໃດ",
          "이 일과가 맞는 가정",
        ),
      },
      {
        type: "p",
        text: L(
          "不是每个家庭都适合上午制。报名前可以问自己三个问题：",
          "Not every family suits a morning schedule. Ask three questions before enrolling:",
          "ບໍ່ແມ່ນທຸກຄອບຄົວທີ່ເໝາະກັບການຮຽນຕອນເຊົ້າ. ກ່ອນສະໝັກ ຄວນຖາມຕົວເອງ 3 ຄຳຖາມ:",
          "모든 가정에 오전제가 맞는 것은 아닙니다. 등록 전 세 가지를 스스로 점검해 보세요:",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "家里能不能保证孩子每天准时到校？五天上午是稳定投入，不是“有空就去”。如果家里的作息本来就乱、早上很难按时出门，缺勤会很快积累，反而影响学习。",
            "Can the family get the child to school on time every day? Five mornings are a steady commitment, not 'go when convenient'. A chaotic morning routine leads to quick absences and hurts learning.",
            "ຄອບຄົວຮັບປະກັນໃຫ້ລູກເຂົ້າໂຮງຮຽນຕົງເວລາໄດ້ບໍ່? ຫ້າເຊົ້າແມ່ນການລົງທຶນທີ່ໝັ້ນຄົງ ບໍ່ແມ່ນ 'ມີເວລາຄ່ອຍໄປ'. ຖ້າຈັງຫວະບ້ານລົບກວນ ແລະ ອອກບ້ານຊ້າເລື້ອຍ ການຂາດຮຽນຈະສະສົມໄວ ແລະ ສົ່ງຜົນຮ້າຍຕໍ່ການຮຽນ.",
            "매일 정시 등교가 가능한가요? 주 다섯 번 오전은 '시간 날 때'가 아니라 꾸준한 투자입니다. 아침 일과가 불규칙하면 결석이 금세 쌓이고 학습에 지장을 줍니다.",
          ),
          L(
            "通勤是不是在可接受范围？每天来回两趟，一年下来是几百个小时。如果路上太长，孩子疲惫，上课效果也会打折扣。",
            "Is the commute acceptable? Two trips a day add up to hundreds of hours a year. A long journey tires the child and reduces the benefit of class.",
            "ເວລາເດີນທາງຢູ່ໃນຂອບເຂດທີ່ຍອມຮັບໄດ້ບໍ່? ມື້ລະສອງເທື່ອ ປະມານໜຶ່ງປີຈະເປັນຫຼາຍຮ້ອຍຊົ່ວໂມງ. ຖ້າທາງໄກ ເດັກຈະເມື່ອຍ ແລະ ປະສິດທິພາບການຮຽນກໍ່ຫຼຸດລົງ.",
            "통학 시간이 감당 가능한가요? 하루 두 번 왕복이면 1년에 수백 시간이 됩니다. 이동이 길어지면 아이가 지치고 수업 효과도 떨어집니다.",
          ),
          L(
            "下午的时间谁来管？12 点之后到家长下班之间有一段空档。这段时间是孩子自己安排，还是有家人看着，家庭要提前想好。这不是学校的问题，是家庭自己的安排问题。",
            "Who looks after the afternoon gap? Between 12:00 and when parents finish work there is a window. Families should decide in advance whether the child is unsupervised or with someone. This is a family arrangement, not a college issue.",
            "ໃຜດູແລຕອນບ່າຍ? ຫຼັງ 12:00 ຈົນພໍ່ແມ່ເລີກວຽກ ມີຊ່ວງຫວ່າງ. ຄອບຄົວຕ້ອງຄິດລ່ວງໜ້າວ່າປ່ອຍໃຫ້ລູກຈັດການເອງ ຫຼື ມີຄົນຢູ່ນຳ. ນີ້ແມ່ນເລື່ອງຈັດການຂອງຄອບຄົວ ບໍ່ແມ່ນບັນຫາຂອງໂຮງຮຽນ.",
            "오늘 오후를 누가 돌보나요? 12시 이후 학부모 퇴근까지 공백이 있습니다. 아이가 스스로 지내는지, 누가 함께 있는지 미리 정해 두세요. 이는 학교가 아니라 가정의 계획 문제입니다.",
          ),
        ],
      },
      {
        type: "p",
        text: L(
          "三个问题都能答上来，这个作息基本就适合。",
          "If you can answer all three, the schedule is likely to work.",
          "ຖ້າຕອບ 3 ຄຳຖາມນີ້ໄດ້ໝົດ ຈັງຫວະນີ້ກໍ່ເໝາະແລ້ວ.",
          "세 가지에 모두 답할 수 있다면 이 일과는 대체로 적합합니다.",
        ),
      },
      {
        type: "h2",
        text: L(
          "家长怎么帮孩子跟上节奏",
          "How parents can help their child keep pace",
          "ພໍ່ແມ່ຊ່ວຍລູກໃຫ້ຕາມຈັງຫວະໄດ້ແນວໃດ",
          "학부모가 자녀의 학습 리듬을 돕는 방법",
        ),
      },
      {
        type: "p",
        text: L(
          "不用懂中文也能帮上忙。关键是每天问一句具体的、能答上来的问题，而不是笼统地问“今天学了啥”。",
          "You do not need to speak Chinese to help. Ask one specific question a day that the child can actually answer, rather than a vague 'what did you learn today?'.",
          "ບໍ່ຈຳເປັນຕ້ອງເວົ້າຈີນກໍ່ຊ່ວຍໄດ້. ສິ່ງສຳຄັນແມ່ນຖາມຄຳຖາມທີ່ເຈາະຈົງ ແລະ ລູກຕອບໄດ້ ທຸກໆມື້ ບໍ່ແມ່ນຖາມກວ້າງໆວ່າ 'ມື້ນີ້ຮຽນຫຍັງ'.",
          "중국어를 몰라도 도울 수 있습니다. 매일 구체적이고 대답할 수 있는 질문 하나를 하세요. '오늘 뭐 배웠어?' 같은 막연한 질문보다 낫습니다.",
        ),
      },
      {
        type: "table",
        head: [
          L("课程", "Subject", "ວິຊາ", "과목"),
          L("可以这样问孩子", "Ask your child", "ຖາມລູກໄດ້ແນວນີ້", "이렇게 물어보세요"),
          L("有进展的样子", "Sign of progress", "ອາການຂອງຄວາມກ້າວໜ້າ", "발전의 징후"),
        ],
        rows: [
          [
            listening,
            L("“今天听到的一句话，能说给我听吗？”", "\"Can you say one sentence you heard today?\"", "\"ມື້ນີ້ໄດ້ຍິນປະໂຫຍກໃດ ເວົ້າໃຫ້ແມ່ຟັງໄດ້ບໍ່?\"", "\"오늘 들은 문장 하나를 말해 줄래?\""),
            L("能讲出大意，而不是“听不懂”", "Can convey the gist rather than 'I didn't understand'", "ອະທິບາຍເນື້ອຫາໄດ້ ບໍ່ແມ່ນ 'ຟັງບໍ່ເຂົ້າໃຈ'", "뜻을 말할 수 있습니다. '몰라요'가 아닙니다"),
          ],
          [
            speaking,
            L("“今天有没有主动开口说一句中文？”", "\"Did you say a sentence in Chinese on your own today?\"", "\"ມື້ນີ້ໄດ້ເວົ້າຈີນເອງສັກປະໂຫຍກບໍ່?\"", "\"오늘 스스로 중국어로 말해 봤나요?\""),
            L("能说出当时是什么场景", "Can describe the situation in which they spoke", "ບອກໄດ້ວ່າແມ່ນສະຖານະການໃດ", "어떤 상황에서 말했는지 설명할 수 있습니다"),
          ],
          [
            reading,
            L("“今天看到的一段话，讲了什么？”", "\"What did the passage you read today say?\"", "\"ຂໍ້ຄວາມທີ່ອ່ານມື້ນີ້ເວົ້າເຖິງຫຍັງ?\"", "\"오늘 읽은 글은 무엇에 관한 것이었나요?\""),
            L("能用自己的话解释", "Can explain it in their own words", "ອະທິບາຍດ້ວຍສຳນວນຂອງຕົນໄດ້", "자기 말로 설명할 수 있습니다"),
          ],
          [
            writing,
            L("“今天写的句子，能给我看看吗？”", "\"Can I see a sentence you wrote today?\"", "\"ປະໂຫຍກທີ່ຂຽນມື້ນີ້ ໃຫ້ແມ່ເບິ່ງໄດ້ບໍ່?\"", "\"오늘 쓴 문장 보여 줄래?\""),
            L("拿得出东西", "Has something concrete to show", "ມີສິ່ງໃຫ້ເບິ່ງໄດ້ຈິງ", "실제로 보여 줄 결과물이 있습니다"),
          ],
          [
            businessChinese,
            L("“如果客人说一句中文，你怎么回应？”", "\"If a customer said something in Chinese, how would you reply?\"", "\"ຖ້າແຂກເວົ້າຈີນປະໂຫຍກໜຶ່ງ ເຈົ້າຈະຕອບແນວໃດ?\"", "\"손님이 중국어로 말하면 어떻게 대답할래?\""),
            L("能给出一种说法", "Can offer one way of responding", "ຕອບສະໜອງໄດ້ຢ່າງໜ້ອຍໜຶ່ງແບບ", "답변 방법을 하나 제시할 수 있습니다"),
          ],
        ],
      },
      {
        type: "p",
        text: L(
          "这张表的用法很简单：每天挑一两门问，不用五门全问。孩子答得出来，说明这一天没白过；答不出来，也不用责怪，第二天再问一次。重要的是形成习惯，让孩子知道家里有人在关心他学了什么。",
          "Use the table simply: pick one or two subjects a day, not all five. If the child answers, the day was worthwhile; if not, do not scold — ask again tomorrow. What matters is the habit and knowing someone at home cares what they learned.",
          "ວິທີໃຊ້ຕາຕະລາງນີ້ງ່າຍໆ: ມື້ລະເລືອກ 1-2 ວິຊາ ບໍ່ຕ້ອງຖາມຄົບ 5. ຖ້າລູກຕອບໄດ້ ມື້ນັ້ນກໍ່ບໍ່ເສຍເວລາ; ຕອບບໍ່ໄດ້ກໍ່ຢ່າຕຳໜິ ມື້ຕໍ່ໄປຖາມໃໝ່. ສິ່ງສຳຄັນຄືການສ້າງນິໄສ ແລະ ໃຫ້ລູກຮູ້ວ່າມີຄົນຢູ່ບ້ານເອົາໃຈໃສ່ການຮຽນຂອງຕົນ.",
          "표는 간단히 쓰세요. 하루에 한두 과목만 묻고 다섯 과목을 모두 묻지 않아도 됩니다. 대답하면 그날이 헛되이 지나지 않은 것이고, 못 하면 꾸짖지 말고 다음 날 다시 물어보세요. 중요한 것은 습관과 집에서 관심을 갖고 있다는 사실입니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "如果连着几周孩子都答不出具体问题，就该主动联系学校了解情况了。找谁问、多久能回复，报名时问一次就清楚。招生咨询：" + phone + "。",
          "If the child cannot answer specific questions for several weeks in a row, contact the college to find out what is happening. Ask who to speak to and how quickly they respond when you enrol. Admissions: " + phone + ".",
          "ຖ້າຫຼາຍອາທິດຕິດກັນທີ່ລູກຕອບຄຳຖາມເຈາະຈົງບໍ່ໄດ້ ຄວນຕິດຕໍ່ໂຮງຮຽນເພື່ອສອບຖາມ. ຖາມວ່າໃຜເປັນຄົນຕອບ ແລະ ໄດ້ຄຳຕອບໄວປານໃດຕອນສະໝັກກໍ່ຮູ້ແລ້ວ. ປຶກສາການຮັບສະໝັກ: " + phone + ".",
          "몇 주 연속으로 구체적인 질문에 답하지 못한다면 학교에 연락해 상황을 확인하세요. 누구에게 문의하고 답변이 얼마나 걸리는지는 등록 시 물어보면 됩니다. 입학 문의: " + phone + ".",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L("是不是上午上课就很轻松？", "Are morning classes easy?", "ຮຽນຕອນເຊົ້າແມ່ນສະບາຍບໍ່?", "오전 수업은 수월한가요?"),
        a: L(
          "一周五天、每天四小时是连续投入，语言课每节都要开口、都要反馈，强度不在“坐多久”。具体到课堂节奏和课间怎么安排，报名时可以向校方问清。",
          "Five days a week, four hours a day is a steady commitment. Every language class requires speaking and feedback, so intensity is not measured by time seated. Ask the college about class rhythm and breaks at enrolment.",
          "ຫ້າມື້ຕໍ່ອາທິດ ມື້ລະ 4 ຊົ່ວໂມງແມ່ນການລົງທຶນຕໍ່ເນື່ອງ ທຸກຄາບຕ້ອງເວົ້າ ແລະ ມີຄຳຕິຊົມ ຄວາມເຂັ້ມຂຸ້ນບໍ່ໄດ້ຢູ່ທີ່ 'ນັ່ງດົນປານໃດ'. ຈັງຫວະຊັ້ນຮຽນ ແລະ ເວລາພັກ ຖາມໂຮງຮຽນໄດ້ຕອນສະໝັກ.",
          "주 5일, 하루 4시간은 꾸준한 투자입니다. 모든 언어 수업에서 말하고 피드백을 받으므로 강도는 '앉아 있는 시간'으로 재지 않습니다. 수업 리듬과 쉬는 시간은 등록 시 문의하세요.",
        ),
      },
      {
        q: L("是不是只练口语？", "Is it only speaking practice?", "ຝຶກແຕ່ການເວົ້າບໍ່?", "말하기만 연습하나요?"),
        a: L(
          "不是。第一学年五门课里口语只占一门，听力、阅读、写作、商务汉语同样在列。把课程当成“只练说话”，会低估孩子三年能获得的东西。",
          "No. Speaking is one of five Year 1 subjects; listening, reading, writing and Business Chinese are equally part of it. Treating the course as speaking-only understates what a child can gain in three years.",
          "ບໍ່ແມ່ນ. ປີທີ 1 ມີ 5 ວິຊາ ການເວົ້າເປັນພຽງໜຶ່ງວິຊາ ຍັງມີຟັງ, ອ່ານ, ຂຽນ ແລະ ພາສາຈີນທຸລະກິດນຳ. ຖ້າເຂົ້າໃຈວ່າເປັນການຝຶກເວົ້າຢ່າງດຽວ ຈະປະເມີນສິ່ງທີ່ລູກໄດ້ໃນ 3 ປີຕ່ຳເກິນໄປ.",
          "아닙니다. 1학년 다섯 과목 중 말하기는 하나이며 듣기·읽기·쓰기·비즈니스 중국어도 함께 있습니다. 말하기만 한다고 생각하면 3년간 얻는 것이 과소평가됩니다.",
        ),
      },
      {
        q: L("12 点之后就没事了吗？", "Does everything end at 12:00?", "ຫຼັງ 12:00 ຈົບແລ້ວບໍ່?", "12시 이후에는 아무 일도 없나요?"),
        a: L(
          "上午课程 12 点结束，这一点是确定的。下午有没有学校安排，以校方通知为准，不要自行假设。",
          "Morning classes definitely end at 12:00. Whether anything is scheduled in the afternoon follows the college's notice — do not assume either way.",
          "ຮຽນຕອນເຊົ້າຈົບ 12:00 ແນ່ນອນ. ຕອນບ່າຍມີກິດຈະກຳຫຼືບໍ່ ໃຫ້ຖືແຈ້ງການຂອງໂຮງຮຽນເປັນຫຼັກ ຢ່າສົມມຸດເອງ.",
          "오전 수업은 12시에 끝납니다. 오후 일정은 학교 공지를 따르세요. 임의로 가정하지 마십시오.",
        ),
      },
      {
        q: L("第二、三年作息会变吗？", "Will the schedule change in Years 2 and 3?", "ປີທີ 2 ແລະ 3 ຕາຕະລາງຈະປ່ຽນບໍ່?", "2, 3학년에는 일과가 바뀌나요?"),
        a: L(
          "学校现在明确的是第一学年的课程与作息。后面的安排报名时可以问校方。",
          "The college has currently confirmed Year 1 courses and hours. Ask about later years at enrolment.",
          "ສິ່ງທີ່ວິທະຍາໄລຢືນຢັນຕອນນີ້ແມ່ນວິຊາ ແລະ ຕາຕະລາງປີທີ 1. ປີຕໍ່ໄປ ຖາມໄດ້ຕອນສະໝັກ.",
          "현재 확정된 것은 1학년 과정과 시간표입니다. 이후 학년은 등록 시 확인하세요.",
        ),
      },
      {
        q: L("下午空档孩子一个人安全吗？", "Is it safe for a child to be alone in the afternoon?", "ຕອນບ່າຍປ່ອຍລູກຢູ່ຄົນດຽວປອດໄພບໍ່?", "오후에 혼자 있는 것이 안전한가요?"),
        a: L(
          "这是家庭自己的安排问题。低年级孩子建议有家人照看，或者安排好固定去处。",
          "This is a family planning matter. Younger students are better off with a family member or a fixed, supervised place to go.",
          "ເປັນເລື່ອງຈັດການຂອງຄອບຄົວເອງ. ນັກຮຽນປີຕົ້ນໆ ແນະນຳໃຫ້ມີຄົນໃນບ້ານເບິ່ງແຍງ ຫຼື ຈັດບ່ອນຢູ່ປະຈຳໃຫ້ຊັດເຈນ.",
          "가정이 정할 일입니다. 저학년은 가족이 돌보거나 정해진 장소에 있게 하는 것이 좋습니다.",
        ),
      },
      {
        q: L("能不能只上半天的课、下午再来？", "Can a student attend only the morning and come back in the afternoon?", "ຮຽນແຕ່ເຊົ້າ ແລ້ວຕອນບ່າຍຄ່ອຍມາໄດ້ບໍ່?", "오전만 수업하고 오후에 다시 오는 것이 가능한가요?"),
        a: L(
          "学校的作息就是上午四个小时，不存在“下午再加课”这种安排。有特殊需求可以报名时向校方提出。",
          "The college's timetable is the four morning hours; there is no arrangement of extra afternoon classes. Raise any special need at enrolment.",
          "ຕາຕະລາງຂອງໂຮງຮຽນແມ່ນ 4 ຊົ່ວໂມງຕອນເຊົ້າ ບໍ່ມີການຈັດຮຽນເພີ່ມຕອນບ່າຍ. ມີຄວາມຕ້ອງການພິເສດ ສະເໜີໄດ້ຕອນສະໝັກ.",
          "학교 시간표는 오전 4시간이며 오후 추가 수업은 없습니다. 특별한 필요가 있다면 등록 시 학교에 제안하세요.",
        ),
      },
      {
        q: L("通勤怎么规划？", "How should the commute be planned?", "ຄວນວາງແຜນການເດີນທາງແນວໃດ?", "통학은 어떻게 계획하나요?"),
        a: L(
          "按自己住处实际走一趟最准。学校在赛塔尼县永坎村，不同出发地差别很大，不宜用一个统一时间套所有家庭。",
          "The most reliable way is to make the trip once from your own address. The campus is in Ban Viengkham, Xaythany District, and times vary widely by starting point, so a single estimate does not fit every family.",
          "ວິທີແມ່ນຍຳທີ່ສຸດແມ່ນໄປມາຈາກບ້ານຕົວຈິງຄັ້ງໜຶ່ງ. ໂຮງຮຽນຢູ່ບ້ານວຽງແກ້ວ ເມືອງໄຊທານີ ເວລາແຕກຕ່າງຕາມຈຸດເລີ່ມຕົ້ນ ບໍ່ຄວນໃຊ້ເວລາດຽວກັບທຸກບ້ານ.",
          "실제 주소에서 한 번 다녀보는 것이 가장 정확합니다. 학교는 사이타니현 비엥캄 마을에 있고 출발지에 따라 시간이 크게 다르므로 하나의 기준 시간을 모든 가정에 적용할 수 없습니다.",
        ),
      },
      {
        q: L("孩子早上起不来怎么办？", "What if the child cannot get up in the morning?", "ລູກຕື່ນຊ້າຕອນເຊົ້າຈະເຮັດແນວໃດ?", "아침에 일어나지 못하면 어떻게 하나요?"),
        a: L(
          "8 点上课不算特别早，但如果孩子习惯晚睡，前一晚就要调整。这是开学前就该准备的，不是开学后才发现的问题。",
          "An 8:00 start is not especially early, but a child used to staying up late should adjust the night before. This is something to prepare before term begins, not discover afterwards.",
          "ຮຽນ 8:00 ບໍ່ຖືວ່າເຊົ້າເກິນໄປ ແຕ່ຖ້າລູກນິໄສນອນເດິກ ຕ້ອງປັບຕັ້ງແຕ່ຄືນກ່ອນ. ນີ້ແມ່ນສິ່ງທີ່ຄວນກຽມກ່ອນເປີດຮຽນ ບໍ່ແມ່ນຄ່ອຍພົບຫຼັງເປີດຮຽນ.",
          "8시 수업은 그리 이른 시간이 아닙니다. 다만 늦게 자는 습관이 있다면 전날부터 조정해야 합니다. 개학 전에 준비할 일이지 개학 후에 발견할 문제가 아닙니다.",
        ),
      },
    ],
    related: [
      "business-chinese-curriculum",
      "tuition-total-and-instalments",
      "application-documents",
      "business-chinese-vs-general-chinese",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. 三年制商务汉语的课程结构
  // ─────────────────────────────────────────────────────────────
  {
    slug: "business-chinese-curriculum",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "三年制商务汉语的课程结构：一张表看懂",
      "The three-year business Chinese curriculum, explained in one table",
      "ໂຄງສ້າງຫຼັກສູດພາສາຈີນທຸລະກິດ 3 ປີ: ເຂົ້າໃຈດ້ວຍຕາຕະລາງດຽວ",
      "3년제 비즈니스 중국어 교육과정: 표 한 장으로 이해하기",
    ),
    description: L(
      "目前明确的是第一学年五门课：听力、口语、阅读、写作、商务汉语；第二、三学年科目由校方公布。AI 应用教学与企业实习贯穿三年。",
      "Year 1 has five confirmed subjects — listening, speaking, reading, writing and Business Chinese. Years 2 and 3 are announced by the college. AI applications and a company internship run across the three years.",
      "ປີທີ 1 ມີ 5 ວິຊາທີ່ຢືນຢັນແລ້ວ: ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ ແລະ ພາສາຈີນທຸລະກິດ. ປີ 2-3 ວິທະຍາໄລຈະປະກາດ. ມີການສອນ AI ແລະ ຝຶກງານຕະຫຼອດ 3 ປີ.",
      "확정된 1학년 5과목은 듣기·말하기·읽기·쓰기·비즈니스 중국어입니다. 2·3학년은 학교가 공지합니다. AI 활용 교육과 기업 실습이 3년간 이어집니다.",
    ),
    answer: L(
      "目前明确的课程是第一学年五门：听力、口语、阅读、写作、商务汉语，周一至周五 8:00–12:00 上课。第二、三学年的科目由校方在相应时间公布；AI 应用教学和企业实习贯穿三年。",
      "The confirmed curriculum is five Year 1 subjects — listening, speaking, reading, writing and Business Chinese — taught Monday to Friday, 8:00–12:00. Years 2 and 3 are announced in due course by the college; AI applications and a company internship run through the three years.",
      "ຫຼັກສູດທີ່ຢືນຢັນແລ້ວແມ່ນ 5 ວິຊາປີທີ 1: ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ ແລະ ພາສາຈີນທຸລະກິດ ຮຽນຈັນ-ສຸກ 8:00-12:00. ປີ 2-3 ວິທະຍາໄລປະກາດຕາມເວລາອັນຄວນ; ມີ AI ແລະ ຝຶກງານຕະຫຼອດ 3 ປີ.",
      "확정된 과정은 1학년 5과목(듣기·말하기·읽기·쓰기·비즈니스 중국어)이며 월–금 8:00–12:00에 수업합니다. 2·3학년 과목은 학교가 해당 시점에 공지하고, AI 활용과 기업 실습이 3년 내내 이어집니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L("一张表看懂课程结构", "The curriculum in one table", "ໂຄງສ້າງຫຼັກສູດໃນຕາຕະລາງດຽວ", "표로 보는 교육과정 구조"),
      },
      {
        type: "table",
        head: [
          L("学年", "Year", "ປີຮຽນ", "학년"),
          L("学什么", "Subjects", "ຮຽນຫຍັງ", "수업 내용"),
          L("说明", "Notes", "ຄຳອະທິບາຍ", "설명"),
        ],
        rows: [
          [
            L("第一年", "Year 1", "ປີທີ 1", "1학년"),
            L("听力、口语、阅读、写作、商务汉语", "Listening, speaking, reading, writing, Business Chinese", "ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ, ພາສາຈີນທຸລະກິດ", "듣기, 말하기, 읽기, 쓰기, 비즈니스 중국어"),
            L("五门语言课，周一至周五上午 8:00–12:00", "Five language subjects, Monday–Friday 8:00–12:00", "5 ວິຊາພາສາ ຈັນ-ສຸກ 8:00-12:00", "다섯 언어 과목, 월–금 8:00–12:00"),
          ],
          [
            L("第二年", "Year 2", "ປີທີ 2", "2학년"),
            L("由校方在相应时间公布", "Announced by the college in due course", "ວິທະຍາໄລຈະປະກາດຕາມເວລາອັນຄວນ", "해당 시점에 학교가 공지"),
            L("报名时可问最新安排", "Ask about the latest plan when you enrol", "ຖາມຂໍ້ມູນລ່າສຸດໄດ້ຕອນສະໝັກ", "등록 시 최신 계획 확인 가능"),
          ],
          [
            L("第三年", "Year 3", "ປີທີ 3", "3학년"),
            L("由校方在相应时间公布", "Announced by the college in due course", "ວິທະຍາໄລຈະປະກາດຕາມເວລາອັນຄວນ", "해당 시점에 학교가 공지"),
            L("报名时可问最新安排", "Ask about the latest plan when you enrol", "ຖາມຂໍ້ມູນລ່າສຸດໄດ້ຕອນສະໝັກ", "등록 시 최신 계획 확인 가능"),
          ],
          [
            L("贯穿三年的还有", "Across all three years", "ຕະຫຼອດ 3 ປີຍັງມີ", "3년 내내"),
            L("AI 应用教学、企业实习环节", "AI applications and a company internship", "ການສອນນຳໃຊ້ AI ແລະ ການຝຶກງານ", "AI 활용 교육과 기업 실습"),
            L("具体年级、课时和安排以校方说明为准", "Year, hours and arrangements follow the college's notice", "ປີ, ຊົ່ວໂມງ ແລະ ການຈັດຕາມແຈ້ງການຂອງວິທະຍາໄລ", "학년·시간·일정은 학교 안내를 따릅니다"),
          ],
        ],
      },
      {
        type: "p",
        text: L(
          "这张表要这样看：横向是三年，纵向是“现在确定了什么”和“以后会公布什么”。还没定的部分先空着，不是学校藏着不说。报名时问一句“第二、三年学什么”，比自己猜更靠谱。",
          "Read the table across for the three years and down for what is confirmed now versus what will be announced later. Blank spaces mean a decision has not been published yet, not that the college is hiding something. Asking 'what will Years 2 and 3 cover?' at enrolment beats guessing.",
          "ອ່ານຕາຕະລາງໂດຍເບິ່ງຂວາງແມ່ນ 3 ປີ ແລະ ເບິ່ງລົງແມ່ນສິ່ງທີ່ຢືນຢັນແລ້ວ ກັບສິ່ງທີ່ຈະປະກາດພາຍຫຼັງ. ບ່ອນທີ່ຍັງບໍ່ກຳນົດປະໄວ້ກ່ອນ ບໍ່ແມ່ນການປິດບັງຂໍ້ມູນ. ການຖາມວ່າ 'ປີ 2-3 ຮຽນຫຍັງ' ຕອນສະໝັກ ເຊື່ອຖືໄດ້ກວ່າການເດົາເອງ.",
          "표를 이렇게 읽으세요. 가로는 3년이고 세로는 지금 확정된 것과 나중에 공지될 것입니다. 비어 있는 부분은 아직 공개되지 않았을 뿐 숨기는 것이 아닙니다. 등록할 때 '2, 3학년은 무엇을 배우나요?'라고 묻는 것이 추측보다 낫습니다.",
        ),
      },
      {
        type: "h2",
        text: L("五门课怎么配合", "How the five subjects fit together", "5 ວິຊາປະສານກັນແນວໃດ", "다섯 과목의 관계"),
      },
      {
        type: "p",
        text: L(
          "这五门不是并列的五张课表，而是围着同一件事搭起来的：让中文从“能听懂”走到“能在场景里用”。分两层看最清楚。底层是四门基本功：听力、口语、阅读、写作。听和读是把信息接进来，说和写是把想法送出去。这四门解决的是“中文这个工具能不能用起来”。",
          "The five subjects are not five parallel timetables; they are built around one goal — taking Chinese from 'I can understand' to 'I can use it in a situation'. Think of two layers. The foundation is four core skills: listening, speaking, reading and writing. Listening and reading take information in; speaking and writing send ideas out. These four answer whether Chinese is a usable tool.",
          "5 ວິຊານີ້ບໍ່ແມ່ນ 5 ຕາຕະລາງທີ່ຢູ່ຄຽງກັນ ແຕ່ຖືກຈັດເພື່ອເປົ້າໝາຍດຽວກັນຄື ເຮັດໃຫ້ຈີນຈາກ 'ເຂົ້າໃຈ' ໄປຮອດ 'ໃຊ້ໄດ້ໃນສະຖານະການ'. ເບິ່ງເປັນ 2 ຊັ້ນຈະຊັດເຈນທີ່ສຸດ. ຊັ້ນລຸ່ມແມ່ນ 4 ທັກສະພື້ນຖານ: ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ. ຟັງ ແລະ ອ່ານຮັບຂໍ້ມູນເຂົ້າ; ເວົ້າ ແລະ ຂຽນສົ່ງຄວາມຄິດອອກ. 4 ວິຊານີ້ແກ້ບັນຫາວ່າເຄື່ອງມືພາສາຈີນໃຊ້ໄດ້ຫຼືບໍ່.",
          "다섯 과목은 나란히 놓인 다섯 시간표가 아니라 하나의 목표를 향해 구성되어 있습니다. 중국어를 '이해하는 수준'에서 '상황에서 쓰는 수준'으로 옮기는 것이지요. 두 층으로 보면 명확합니다. 기초층은 듣기·말하기·읽기·쓰기 네 가지입니다. 듣기와 읽기는 정보를 받아들이고, 말하기와 쓰기는 생각을 내보냅니다. 이 네 가지가 중국어라는 도구를 쓸 수 있게 만듭니다.",
        ),
      },
      {
        type: "ul",
        items: [
          L("听力练的是听懂指令。工作现场里，听懂对方说什么，是第一步。", "Listening trains understanding instructions — the first step at work.", "ການຟັງຝຶກໃຫ້ເຂົ້າໃຈຄຳສັ່ງ — ຂັ້ນທຳອິດໃນບ່ອນເຮັດວຽກ.", "듣기는 지시를 알아듣는 연습입니다. 직장의 첫 단계입니다."),
          L("口语练的是敢开口。很多人学中文卡在“不敢说”，口语课把这一步变成日常。", "Speaking builds confidence. The class turns 'I don't dare speak' into a daily habit.", "ການເວົ້າຝຶກຄວາມກ້າຫານ ແລະ ເຮັດໃຫ້ການເວົ້າເປັນເລື່ອງປົກກະຕິ.", "말하기는 자신감을 키우고 '말하기가 겁난다'를 일상으로 바꿉니다."),
          L("阅读练的是看懂材料。单据、通知、聊天记录，这些才是工作里真正要读的东西。", "Reading trains understanding documents — forms, notices and messages are the real workplace reading.", "ການອ່ານຝຶກໃຫ້ເຂົ້າໃຈເອກະສານ ໃບບິນ, ປະກາດ, ຂໍ້ຄວາມແຊັດ.", "읽기는 서류·공지·메시지 등 실제 업무 자료를 이해하는 연습입니다."),
          L("写作练的是写清楚。一条消息、一份记录，能不能说明白，是能力的直接证据。", "Writing trains clarity. A clear message or note is direct proof of ability.", "ການຂຽນຝຶກໃຫ້ຊັດເຈນ ຂໍ້ຄວາມ ຫຼື ບັນທຶກທີ່ອ່ານເຂົ້າໃຈແມ່ນຫຼັກຖານ.", "쓰기는 명확성을 훈련합니다. 분명한 메시지가 능력의 증거입니다."),
        ],
      },
      {
        type: "p",
        text: L(
          "上面一层是商务汉语：它把前四门的本事放进工作场景再练一遍。客户说了句什么、单据上写了什么、邮件该怎么回——不是另学一门语言，而是换一个地方把语言用上。所以商务汉语不是第五种中文，也不是替代前四门课。它和普通汉语的具体区别，可以看另一篇《商务汉语和普通汉语有什么不同？》。",
          "The upper layer is Business Chinese: it takes the four foundation skills and practises them in work settings. What did a customer say, what is on the form, how should an email be answered — this is not another language but the same language used somewhere new. Business Chinese is therefore not a fifth kind of Chinese and does not replace the other four. For the detailed comparison, see the companion article on business versus general Chinese.",
          "ຊັ້ນເທິງແມ່ນພາສາຈີນທຸລະກິດ: ນຳທັກສະ 4 ດ້ານໄປຝຶກໃນສະຖານະການວຽກອີກເທື່ອ. ລູກຄ້າເວົ້າຫຍັງ, ໃບບິນຂຽນຫຍັງ, ຕອບອີເມວແນວໃດ — ບໍ່ແມ່ນຮຽນພາສາໃໝ່ ແຕ່ເອົາພາສາເດີມໄປໃຊ້ບ່ອນໃໝ່. ສະນັ້ນພາສາຈີນທຸລະກິດບໍ່ແມ່ນຈີນແບບທີ 5 ແລະ ບໍ່ໄດ້ແທນ 4 ວິຊາກ່ອນ. ຄວາມແຕກຕ່າງລະອຽດ ອ່ານໄດ້ໃນບົດຄວາມກ່ຽວກັບຄວາມແຕກຕ່າງລະຫວ່າງສອງແບບ.",
          "상위층은 비즈니스 중국어입니다. 네 가지 기본기를 업무 상황에서 다시 연습합니다. 고객이 무엇을 말했는지, 서류에 무엇이 적혔는지, 이메일을 어떻게 답할지 — 새로운 언어가 아니라 같은 언어를 낯선 장소에서 쓰는 것입니다. 따라서 비즈니스 중국어는 다섯 번째 중국어가 아니며 앞의 네 과목을 대체하지도 않습니다. 자세한 비교는 관련 문서를 참고하세요.",
        ),
      },
      {
        type: "p",
        text: L(
          "五门课一周各占几节、谁教、怎么考，属于校方在报名时会说明的细节，这里不替学校写。",
          "How many lessons each subject takes per week, who teaches them and how they are assessed are details the college explains at enrolment; they are not stated here on its behalf.",
          "ວ່າແຕ່ລະວິຊາມີຈັກຄາບຕໍ່ອາທິດ, ໃຜສອນ ແລະ ສອບແນວໃດ ແມ່ນລາຍລະອຽດທີ່ວິທະຍາໄລຈະອະທິບາຍຕອນສະໝັກ ບົດນີ້ບໍ່ຂຽນແທນ.",
          "과목별 주간 시수, 담당 교사, 평가 방법은 학교가 등록 시 안내하는 사항으로 여기서 대신 적지 않습니다.",
        ),
      },
      {
        type: "h2",
        text: L(
          "为什么把商务汉语放在第一年",
          "Why Business Chinese starts in Year 1",
          "ເປັນຫຍັງຈຶ່ງສອນພາສາຈີນທຸລະກິດຕັ້ງແຕ່ປີທີ 1",
          "비즈니스 중국어를 1학년부터 시작하는 이유",
        ),
      },
      {
        type: "p",
        text: L(
          "不少家长问：先打基础、最后一年再学商务汉语，不是更顺吗？学校的安排是把商务汉语从第一年就放进来，原因是语言能力和使用场景可以一起长。孩子一开始就知道“我学的这些词将来要在什么场合用”，学习会更有方向。比如学听力时，练的材料可能就是工作里会听到的指令；学写作时，练的可能就是工作里要写的消息。",
          "Many parents ask whether it would be smoother to build foundations first and leave Business Chinese to the final year. The college includes it from Year 1 because language ability and real situations can grow together. Students know from the start where they will use the words they learn, which gives study direction. Listening practice may use instructions heard at work; writing practice may use messages written at work.",
          "ພໍ່ແມ່ຫຼາຍຄົນຖາມວ່າ ຄວນສ້າງພື້ນຖານກ່ອນ ແລ້ວຮຽນພາສາຈີນທຸລະກິດປີສຸດທ້າຍຈະລຽບກວ່າບໍ່? ວິທະຍາໄລຈັດໃຫ້ຮຽນຕັ້ງແຕ່ປີທີ 1 ເພາະຄວາມສາມາດດ້ານພາສາ ແລະ ສະຖານະການໃຊ້ງານສາມາດເຕີບໃຫຍ່ໄປນຳກັນ. ນັກຮຽນຮູ້ຕັ້ງແຕ່ຕົ້ນວ່າຄຳທີ່ຮຽນຈະໄປໃຊ້ບ່ອນໃດ ການຮຽນຈຶ່ງມີທິດທາງ. ການຝຶກຟັງອາດໃຊ້ຄຳສັ່ງທີ່ໄດ້ຍິນໃນວຽກ ການຝຶກຂຽນອາດໃຊ້ຂໍ້ຄວາມທີ່ຕ້ອງຂຽນໃນວຽກ.",
          "많은 학부모가 기초를 먼저 다지고 마지막 학년에 비즈니스 중국어를 배우는 것이 더 순조롭지 않냐고 묻습니다. 학교는 1학년부터 포함시키는데, 언어 역량과 사용 상황이 함께 자랄 수 있기 때문입니다. 학생들은 처음부터 배운 단어를 어디에 쓸지 알기 때문에 학습 방향이 생깁니다. 듣기 연습에는 직장에서 들을 법한 지시가, 쓰기 연습에는 업무 메시지가 쓰일 수 있습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "这样做的好处是，三年结束时孩子不是“会中文但没用过”，而是“在场景里用过中文”。当然，这只是课程设计的思路，具体到每周怎么上，还是以校方的课时安排为准。",
          "The benefit is that after three years the child has not merely 'learnt Chinese without using it' but has 'used Chinese in real situations'. This is the design thinking; the weekly details follow the college's timetable.",
          "ຂໍ້ດີຄືເມື່ອຈົບ 3 ປີ ລູກບໍ່ແມ່ນ 'ຮູ້ຈີນແຕ່ບໍ່ເຄີຍໃຊ້' ແຕ່ເປັນ 'ເຄີຍໃຊ້ຈີນໃນສະຖານະການຈິງ'. ນີ້ແມ່ນແນວຄິດອອກແບບຫຼັກສູດ ສ່ວນການຈັດຮຽນປະຈຳອາທິດ ຕາມຕາຕະລາງຂອງວິທະຍາໄລ.",
          "좋은 점은 3년 후 아이가 '중국어는 알지만 써 보지 않았다'가 아니라 '상황에서 중국어를 써 봤다'는 상태가 된다는 것입니다. 이것은 설계 취지이며 주간 일정은 학교 시간표를 따릅니다.",
        ),
      },
      {
        type: "h2",
        text: L("AI 和企业实习放在哪", "Where AI and the internship fit", "AI ແລະ ການຝຶກງານຢູ່ຈຸດໃດ", "AI와 인턴십의 위치"),
      },
      {
        type: "p",
        text: L(
          "2026–2027 学年，学校把 AI 素养作为四个核心认知之一，说法是“AI 不是加分项，是入场券”。这句话的意思是：会用 AI 已经不是加分的能力，而是进入职场的基本要求。在课程结构里，AI 不是单独挂一门兴趣课就完事，而是要用在三个地方：",
          "For the 2026-2027 academic year the college treats AI literacy as one of four core understandings, expressed as 'AI is not a bonus — it is the entry ticket'. In other words, using AI is no longer an extra advantage but a basic requirement for work. In the curriculum AI is not a stand-alone interest class; it is used in three places:",
          "ປີການສຶກສາ 2026-2027 ວິທະຍາໄລຖືຄວາມເຂົ້າໃຈ AI ເປັນໜຶ່ງໃນ 4 ແນວຄິດຫຼັກ ໂດຍເວົ້າວ່າ 'AI ບໍ່ແມ່ນຄະແນນເພີ່ມ ແຕ່ເປັນປີ້ເຂົ້າ'. ໝາຍຄວາມວ່າການໃຊ້ AI ບໍ່ແມ່ນຂໍ້ໄດ້ເປຽບອີກຕໍ່ໄປ ແຕ່ເປັນຄວາມຕ້ອງການພື້ນຖານໃນບ່ອນເຮັດວຽກ. ໃນໂຄງສ້າງຫຼັກສູດ AI ບໍ່ແມ່ນວິຊາເລືອກຮຽນແຍກ ແຕ່ໃຊ້ໃນ 3 ບ່ອນ:",
          "2026-2027학년도 학교는 AI 이해를 네 가지 핵심 인식 중 하나로 다루며 'AI는 가산점이 아니라 입장권'이라고 표현합니다. 즉 AI를 쓰는 것은 더 이상 추가 이점이 아니라 직장의 기본 요건입니다. 교육과정에서 AI는 독립 교과가 아니라 세 곳에 활용됩니다:",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "语言练习：用 AI 做听写、纠正发音、改写句子、做翻译对照。",
            "Language practice: dictation, pronunciation correction, sentence rewriting and translation comparison.",
            "ຝຶກພາສາ: ໃຊ້ AI ຂຽນຕາມຄຳບັນຍາຍ, ແກ້ການອອກສຽງ, ຂຽນປະໂຫຍກໃໝ່ ແລະ ປຽບທຽບຄຳແປ.",
            "언어 연습: 받아쓰기, 발음 교정, 문장 다시 쓰기, 번역 대조에 AI를 씁니다.",
          ),
          L(
            "工作任务：用 AI 写邮件、做报价表、整理会议记录、整理客户资料。",
            "Work tasks: drafting emails, preparing quotation sheets, organising meeting notes and client records.",
            "ງານຕົວຈິງ: ໃຊ້ AI ຂຽນອີເມວ, ເຮັດຕາຕະລາງສະເໜີລາຄາ, ຈັດບັນທຶກປະຊຸມ ແລະ ຂໍ້ມູນລູກຄ້າ.",
            "업무 과제: 이메일 작성, 견적표 작성, 회의록·고객 자료 정리에 AI를 활용합니다.",
          ),
          L(
            "跨语言沟通：用 AI 读中文或英文资料，做跨语言沟通，并核查信息真假。",
            "Cross-language communication: reading Chinese or English material, communicating across languages and checking whether information is true.",
            "ສື່ສານຂ້າມພາສາ: ໃຊ້ AI ອ່ານເອກະສານຈີນ ຫຼື ອັງກິດ, ສື່ສານຂ້າມພາສາ ແລະ ກວດສອບຄວາມຖືກຕ້ອງຂອງຂໍ້ມູນ.",
            "문화 간 의사소통: 중국어·영어 자료를 읽고, 언어를 넘나들며 소통하고, 정보의 진위를 확인합니다.",
          ),
        ],
      },
      {
        type: "p",
        text: L(
          "毕业时要能用 AI 把一件事从头做完，而不只是会聊天。至于 AI 课具体从哪个年级开始、每周几节，以校方公布为准。",
          "By graduation students should be able to use AI to carry a task from start to finish, not just hold a conversation. Which year AI classes begin and how many lessons a week follow the college's announcement.",
          "ເມື່ອຈົບຕ້ອງໃຊ້ AI ເຮັດວຽກໜຶ່ງໃຫ້ສຳເລັດຕັ້ງຕົ້ນຈົນຈົບ ບໍ່ແມ່ນພຽງສົນທະນາໄດ້. ສ່ວນວ່າເລີ່ມຮຽນ AI ປີໃດ ອາທິດລະຈັກຄາບ ຕາມການປະກາດຂອງວິທະຍາໄລ.",
          "졸업 시에는 AI로 하나의 업무를 처음부터 끝까지 수행할 수 있어야 합니다. 단순 대화가 아닙니다. AI 수업 시작 학년과 주간 시수는 학교 공지를 따릅니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "企业实习是学校三条使命之一，目的是把课堂里练出来的能力放到真实工作现场用一遍。这不是走马观花地参观，而是要接触真实的工作环节。实习安排在哪个学年、多长时间，同样以校方说明为准。",
          "The company internship is one of the college's three missions: it puts classroom abilities to work in a real setting. It is not a cursory visit but contact with genuine work processes. Which year it happens in and how long it lasts also follow the college's notice.",
          "ການຝຶກງານໃນທຸລະກິດເປັນໜຶ່ງໃນ 3 ພາລະກິດຂອງວິທະຍາໄລ ໂດຍມີຈຸດປະສົງນຳຄວາມສາມາດທີ່ຝຶກໃນຫ້ອງຮຽນໄປໃຊ້ໃນບ່ອນເຮັດວຽກຈິງ. ບໍ່ແມ່ນການທ່ຽວຊົມ ແຕ່ຕ້ອງໄດ້ສຳຜັດຂັ້ນຕອນວຽກຕົວຈິງ. ປີທີ່ຈັດ ແລະ ໄລຍະເວລາ ກໍ່ຕາມແຈ້ງການຂອງວິທະຍາໄລ.",
          "기업 실습은 학교 세 가지 사명 중 하나로, 교실에서 익힌 역량을 실제 업무 현장에서 활용하게 합니다. 견학이 아니라 실제 업무 과정을 경험합니다. 실습 학년과 기간 역시 학교 안내를 따릅니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "提醒家长一句：课程表不等于三年的全部经历。三年里孩子还会经历实习和校园生活，那些部分等校方公布后再看，不要拿一张课程表当完整说明书。",
          "One reminder for parents: a timetable is not the whole three-year experience. Internships and campus life are also part of it, and those will be published by the college in due course. Do not treat one course table as a complete manual.",
          "ຂໍເຕືອນພໍ່ແມ່ວ່າ ຕາຕະລາງວິຊາບໍ່ແມ່ນປະສົບການທັງໝົດຂອງ 3 ປີ. ຍັງມີການຝຶກງານ ແລະ ຊີວິດໃນວິທະຍາໄລ ທີ່ວິທະຍາໄລຈະປະກາດພາຍຫຼັງ. ຢ່າເອົາຕາຕະລາງດຽວເປັນຄຳອະທິບາຍທັງໝົດ.",
          "학부모님께 드리는 당부: 시간표가 3년의 전체 경험은 아닙니다. 실습과 캠퍼스 생활도 있으며 학교가 추후 공지합니다. 한 장의 시간표를 완전한 안내서로 여기지 마세요.",
        ),
      },
      {
        type: "h2",
        text: L(
          "家长怎么判断这门课程适不适合",
          "How parents can judge whether the course fits",
          "ພໍ່ແມ່ຈະຕັດສິນໄດ້ແນວໃດວ່າຫຼັກສູດເໝາະຫຼືບໍ່",
          "학부모가 과정 적합성을 판단하는 법",
        ),
      },
      {
        type: "ul",
        items: [
          L(
            "看的是能力，不是课名。五门课名字听着差不多，练出来的本事差别很大。与其问“学了什么课”，不如问“能不能听懂一句指令、开口回应一句问话、读懂一段材料、写清一条信息”。这四个问题答得上来，课程就没白上。",
            "Look at ability, not course titles. The five names sound similar but the skills differ. Instead of 'which subjects?', ask 'can they understand an instruction, answer a question out loud, read a document and write a clear message?'. If those four work, the course has been worthwhile.",
            "ເບິ່ງທັກສະ ບໍ່ແມ່ນຊື່ວິຊາ. ຊື່ທັງ 5 ຟັງຄ້າຍກັນ ແຕ່ທັກສະຕ່າງກັນຫຼາຍ. ແທນທີ່ຈະຖາມວ່າ 'ຮຽນວິຊາຫຍັງ' ໃຫ້ຖາມວ່າ 'ເຂົ້າໃຈຄຳສັ່ງ, ຕອບຄຳຖາມ, ອ່ານເອກະສານ ແລະ ຂຽນຂໍ້ຄວາມໃຫ້ຊັດໄດ້ບໍ່'. ຖ້າ 4 ຢ່າງນີ້ໄດ້ ການຮຽນກໍ່ບໍ່ເສຍເວລາ.",
            "과목명이 아니라 역량을 보세요. 다섯 이름은 비슷하지만 길러지는 능력은 다릅니다. '무엇을 배우나요?'보다 '지시를 알아듣고, 말로 답하고, 자료를 읽고, 메시지를 명확히 쓰나요?'라고 물어보세요. 네 가지가 되면 의미 있는 교육이었습니다.",
          ),
          L(
            "看的是更新，不是某一次看到的内容。课程结构会随学年调整。报名前确认你看的是 2026–2027 学年的版本，并留意校方后续发布的信息。",
            "Look at the latest version, not a single snapshot. The structure changes by academic year. Before enrolling, confirm you are reading the 2026-2027 version and watch for later college notices.",
            "ເບິ່ງການອັບເດດ ບໍ່ແມ່ນເນື້ອຫາທີ່ເຫັນຄັ້ງດຽວ. ໂຄງສ້າງຫຼັກສູດປ່ຽນຕາມປີການສຶກສາ. ກ່ອນສະໝັກ ໃຫ້ໝັ້ນໃຈວ່າເຈົ້າກຳລັງເບິ່ງສະບັບປີ 2026-2027 ແລະ ຕິດຕາມຂ່າວລ່າສຸດຂອງວິທະຍາໄລ.",
            "한 번 본 내용이 아니라 최신 버전을 보세요. 교육과정은 학년마다 조정됩니다. 등록 전 2026-2027학년도 버전인지 확인하고 학교의 이후 공지를 살피세요.",
          ),
          L(
            "不要把课程表当成就业承诺。表里有“商务汉语”和“企业实习”，但学校不承诺任何录用结果。把课程表当成“孩子会接触什么”，而不是“毕业会得到什么”，判断会清醒很多。",
            "Do not treat a timetable as an employment promise. It lists Business Chinese and a company internship, but the college promises no hiring outcome. Reading it as 'what the child will experience' rather than 'what they will get on graduation' keeps judgement clear.",
            "ຢ່າຖືຕາຕະລາງວິຊາເປັນການຮັບປະກັນວຽກ. ໃນຕາຕະລາງມີ 'ພາສາຈີນທຸລະກິດ' ແລະ 'ການຝຶກງານ' ແຕ່ວິທະຍາໄລບໍ່ຮັບປະກັນຜົນການຮັບສະໝັກ. ອ່ານວ່າເປັນ 'ລູກຈະໄດ້ສຳຜັດຫຍັງ' ບໍ່ແມ່ນ 'ຈົບແລ້ວໄດ້ຫຍັງ' ຈະຕັດສິນໄດ້ຊັດເຈນກວ່າ.",
            "시간표를 취업 약속으로 여기지 마세요. 비즈니스 중국어와 기업 실습이 있지만 학교는 채용 결과를 약속하지 않습니다. '무엇을 얻게 되는가'가 아니라 '무엇을 경험하는가'로 읽으면 판단이 훨씬 명확해집니다.",
          ),
          L(
            "问一句“怎么检查进度”。好的课程应该让家长能看见孩子的进步。报名时可以问：学校多久反馈一次学习情况？家长用什么方式了解孩子学到了什么？这类问题比“课程好不好”更具体。",
            "Ask 'how is progress checked?'. A good course lets parents see improvement. At enrolment, ask how often the college reports on learning and how parents can find out what their child has learned. These questions are more concrete than 'is the course good?'.",
            "ຖາມວ່າ 'ກວດສອບຄວາມກ້າວໜ້າແນວໃດ'. ຫຼັກສູດທີ່ດີຄວນໃຫ້ພໍ່ແມ່ເຫັນຄວາມກ້າວໜ້າຂອງລູກ. ຕອນສະໝັກຖາມໄດ້ວ່າ ໂຮງຮຽນແຈ້ງຜົນການຮຽນເລື້ອຍປານໃດ ແລະ ພໍ່ແມ່ຮູ້ໄດ້ແນວໃດວ່າລູກຮຽນຫຍັງ. ຄຳຖາມແບບນີ້ເຈາະຈົງກວ່າ 'ຫຼັກສູດດີບໍ່'.",
            "'진행 상황을 어떻게 확인하나요?'라고 물어보세요. 좋은 과정은 학부모가 자녀의 성장을 볼 수 있게 합니다. 등록 시학교가 학습 상황을 얼마나 자주 알려주는지, 학부모가 어떻게 확인할 수 있는지 물어보세요. 이런 질문이 '좋은 과정인가요?'보다 구체적입니다.",
          ),
        ],
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L("三年制商务汉语学什么？", "What does the three-year business Chinese programme cover?", "ຮຽນຫຍັງໃນຫຼັກສູດຈີນທຸລະກິດ 3 ປີ?", "3년제 비즈니스 중국어 과정에서는 무엇을 배우나요?"),
        a: L(
          "目前明确的是第一学年五门课：听力、口语、阅读、写作、商务汉语；第二、三学年的科目由校方在相应时间公布。",
          "Year 1 has five confirmed subjects: listening, speaking, reading, writing and Business Chinese. Years 2 and 3 will be announced by the college in due course.",
          "ປີທີ 1 ມີ 5 ວິຊາທີ່ຢືນຢັນແລ້ວ: ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ, ພາສາຈີນທຸລະກິດ. ປີ 2-3 ວິທະຍາໄລປະກາດຕາມເວລາອັນຄວນ.",
          "현재 확정된 1학년 다섯 과목은 듣기·말하기·읽기·쓰기·비즈니스 중국어입니다. 2, 3학년 과목은 학교가 추후 공지합니다.",
        ),
      },
      {
        q: L("五门课各练什么？", "What does each of the five subjects train?", "5 ວິຊາແຕ່ລະວິຊາຝຶກຫຍັງ?", "다섯 과목은 각각 무엇을 훈련하나요?"),
        a: L(
          "听力练听懂，口语练开口，阅读练读懂，写作练写清，商务汉语练在工作场景里用。",
          "Listening trains understanding, speaking trains confidence to talk, reading trains comprehension, writing trains clarity and Business Chinese trains using it at work.",
          "ຟັງຝຶກເຂົ້າໃຈ, ເວົ້າຝຶກຄວາມກ້າ, ອ່ານຝຶກອ່ານເຂົ້າໃຈ, ຂຽນຝຶກຂຽນໃຫ້ຊັດ ແລະ ພາສາຈີນທຸລະກິດຝຶກໃຊ້ໃນບ່ອນເຮັດວຽກ.",
          "듣기는 이해, 말하기는 자신감, 읽기는 이해력, 쓰기는 명확성, 비즈니스 중국어는 직장 활용을 훈련합니다.",
        ),
      },
      {
        q: L("商务汉语是不是比普通汉语多一门？", "Is business Chinese simply one extra subject on top of general Chinese?", "ພາສາຈີນທຸລະກິດແມ່ນມີຫຼາຍກວ່າຈີນທົ່ວໄປໜຶ່ງວິຊາບໍ່?", "비즈니스 중국어는 일반 중국어에 한 과목을 더한 것인가요?"),
        a: L(
          "不是替代关系，是在普通汉语能力之上叠加工作场景，详见专文《商务汉语和普通汉语有什么不同？》。",
          "It is not a substitution but general Chinese ability applied to work settings. See the companion article comparing the two.",
          "ບໍ່ແມ່ນການແທນກັນ ແຕ່ເປັນການນຳຄວາມສາມາດຈີນທົ່ວໄປໄປໃຊ້ໃນສະຖານະການວຽກ. ອ່ານບົດຄວາມສຳລັບຄວາມແຕກຕ່າງໄດ້ເລີຍ.",
          "대체가 아니라 일반 중국어 역량 위에 업무 상황을 더한 것입니다. 자세한 내용은 비교 문서를 참고하세요.",
        ),
      },
      {
        q: L("五门课一周各几节？", "How many lessons does each subject have per week?", "5 ວິຊາແຕ່ລະວິຊາອາທິດລະຈັກຄາບ?", "과목별 주간 시수는 몇 시간인가요?"),
        a: L("报名时向校方问当学年的课时表最准。", "Ask the college for the current academic year's timetable when you enrol.", "ຖາມຕາຕະລາງສອນຂອງປີການສຶກສານັ້ນໆໄດ້ຕອນສະໝັກ.", "등록 시 해당 학년의 시간표를 학교에 문의하는 것이 가장 정확합니다."),
      },
      {
        q: L("第二、三年学什么？", "What will be taught in Years 2 and 3?", "ປີທີ 2-3 ຮຽນຫຍັງ?", "2, 3학년은 무엇을 배우나요?"),
        a: L(
          "由校方在相应时间公布，报名时可以问清公布时间。",
          "The college will announce this in due course; you can ask when the announcement is expected at enrolment.",
          "ວິທະຍາໄລຈະປະກາດຕາມເວລາອັນຄວນ ຖາມວັນປະກາດໄດ້ຕອນສະໝັກ.",
          "학교가 해당 시점에 공지합니다. 등록 시 공지 예정 시점을 물어볼 수 있습니다.",
        ),
      },
      {
        q: L("AI 课从什么时候开始？", "When do AI classes begin?", "ວິຊາ AI ເລີ່ມຕັ້ງແຕ່ເມື່ອໃດ?", "AI 수업은 언제 시작하나요?"),
        a: L(
          "学校开设 AI 应用教学，具体年级和课时以校方公布为准。",
          "The college teaches AI applications; the starting year and lesson hours follow its announcement.",
          "ວິທະຍາໄລສອນການນຳໃຊ້ AI ປີ ແລະ ຊົ່ວໂມງຕາມການປະກາດຂອງວິທະຍາໄລ.",
          "학교는 AI 활용을 가르치며 시작 학년과 시수는 학교 공지를 따릅니다.",
        ),
      },
      {
        q: L("AI 是单独一门课吗？", "Is AI a separate stand-alone subject?", "AI ເປັນວິຊາດ່ຽວບໍ່?", "AI는 별도 과목인가요?"),
        a: L(
          "按学校的思路，AI 要用到语言练习、工作任务和跨语言沟通里，不是挂一门兴趣课就完事。",
          "In the college's approach AI is used in language practice, work tasks and cross-language communication — not just a stand-alone interest class.",
          "ຕາມແນວຄິດຂອງວິທະຍາໄລ AI ຖືກນຳໄປໃຊ້ໃນການຝຶກພາສາ, ງານຕົວຈິງ ແລະ ການສື່ສານຂ້າມພາສາ ບໍ່ແມ່ນເປັນວິຊາເລືອກຮຽນດ່ຽວ.",
          "학교의 방침은 AI를 언어 연습, 업무 과제, 문화 간 소통에 활용하는 것입니다. 별도 취미 과목으로 끝나지 않습니다.",
        ),
      },
      {
        q: L("实习安排在哪个学年？", "In which year is the internship?", "ຈັດຝຶກງານປີໃດ?", "인턴십은 몇 학년에 있나요?"),
        a: L(
          "实习是三条使命之一，年级和时长以校方说明为准。",
          "The internship is one of the three missions; the year and duration follow the college's notice.",
          "ການຝຶກງານເປັນໜຶ່ງໃນ 3 ພາລະກິດ ປີ ແລະ ໄລຍະເວລາຕາມຄຳອະທິບາຍຂອງວິທະຍາໄລ.",
          "실습은 세 가지 사명 중 하나이며 학년과 기간은 학교 안내를 따릅니다.",
        ),
      },
      {
        q: L("课程结构会调整吗？", "Can the curriculum structure change?", "ໂຄງສ້າງຫຼັກສູດຈະປັບປ່ຽນບໍ່?", "교육과정 구조가 바뀔 수 있나요?"),
        a: L("会随学年更新，以校方最新公布为准。", "Yes, it is updated by academic year; the college's latest announcement prevails.", "ຈະອັບເດດຕາມປີການສຶກສາ ຖືການປະກາດລ່າສຸດຂອງວິທະຍາໄລເປັນຫຼັກ.", "네, 학년마다 갱신되며 학교의 최신 공지를 따릅니다."),
      },
      {
        q: L("零基础能读吗？", "Can complete beginners enrol?", "ຜູ້ເລີ່ມຮຽນຈາກສູນຮຽນໄດ້ບໍ່?", "완전 초보자도 입학할 수 있나요?"),
        a: L(
          "第一学年从听力、口语这些基础课开始，零基础是可以起步的。具体怎么适应，报名时可以问校方。",
          "Year 1 starts with foundation subjects such as listening and speaking, so complete beginners can start. Ask the college how it supports the transition at enrolment.",
          "ປີທີ 1 ເລີ່ມຈາກວິຊາພື້ນຖານເຊັ່ນ ຟັງ ແລະ ເວົ້າ ຜູ້ເລີ່ມຮຽນຈາກສູນກໍ່ເລີ່ມໄດ້. ວິທີປັບຕົວ ຖາມໄດ້ຕອນສະໝັກ.",
          "1학년은 듣기·말하기 등 기초 과목으로 시작하므로 완전 초보자도 시작할 수 있습니다. 적응 지원 방식은 등록 시 문의하세요.",
        ),
      },
    ],
    related: [
      "business-chinese-vs-general-chinese",
      "class-schedule",
      "tuition-total-and-instalments",
      "after-graduation-paths",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 5. 三年学费总额与分期方式
  // ─────────────────────────────────────────────────────────────
  {
    slug: "tuition-total-and-instalments",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "三年学费总额与分期方式：一张表算清",
      "Total tuition for three years and how it is paid",
      "ຄ່າຮຽນລວມ 3 ປີ ແລະ ວິທີແບ່ງຈ່າຍ: ຄິດໃຫ້ຊັດດ້ວຍຕາຕະລາງດຽວ",
      "3년 등록금 총액과 분납 방식: 표 하나로 계산하기",
    ),
    description: L(
      "ETVC 三年学费：第一年 6,300,000 基普、第二年 6,930,000、第三年 7,245,000，合计 20,475,000 基普，每学年分 2 期，只用基普标价。",
      "ETVC tuition: LAK 6,300,000 in Year 1, 6,930,000 in Year 2 and 7,245,000 in Year 3 — LAK 20,475,000 total, payable in two instalments a year and quoted only in kip.",
      "ຄ່າຮຽນ ETVC: ປີ 1 6,300,000 ກີບ, ປີ 2 6,930,000 ກີບ, ປີ 3 7,245,000 ກີບ, ລວມ 20,475,000 ກີບ ແບ່ງຈ່າຍປີລະ 2 ເທີມ ແລະ ຄິດເປັນກີບຢ່າງດຽວ.",
      "ETVC 등록금: 1학년 6,300,000킵, 2학년 6,930,000킵, 3학년 7,245,000킵으로 총 20,475,000킵. 연 2회 분납하며 키프로만 표시합니다.",
    ),
    answer: L(
      "ETVC 三年制课程三个学年的学费分别是：第一年 6,300,000 基普、第二年 6,930,000 基普、第三年 7,245,000 基普，合计 20,475,000 基普。每个学年分 2 期缴纳，金额只用基普标价。",
      "ETVC's three-year tuition is LAK 6,300,000 in Year 1, LAK 6,930,000 in Year 2 and LAK 7,245,000 in Year 3 — LAK 20,475,000 in total. Each year is paid in two instalments and all amounts are quoted only in kip.",
      "ຄ່າຮຽນຫຼັກສູດ 3 ປີຂອງ ETVC: ປີທີ 1 6,300,000 ກີບ, ປີທີ 2 6,930,000 ກີບ, ປີທີ 3 7,245,000 ກີບ, ລວມ 20,475,000 ກີບ. ແຕ່ລະປີແບ່ງຈ່າຍ 2 ເທີມ ແລະ ຄິດເປັນກີບຢ່າງດຽວ.",
      "ETVC 3년제 과정 등록금은 1학년 6,300,000킵, 2학년 6,930,000킵, 3학년 7,245,000킵으로 총 20,475,000킵입니다. 매 학년 2회로 나누어 납부하며 금액은 키프로만 표시합니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L("一张表算清三年学费", "Three-year tuition in one table", "ຄ່າຮຽນ 3 ປີໃນຕາຕະລາງດຽວ", "표로 보는 3년 등록금"),
      },
      {
        type: "table",
        head: [
          L("学年", "Year", "ປີຮຽນ", "학년"),
          L("学费（基普）", "Tuition (LAK)", "ຄ່າຮຽນ (ກີບ)", "등록금(킵)"),
          L("分期", "Instalments", "ການແບ່ງຈ່າຍ", "분납"),
        ],
        rows: [
          [L("第一年", "Year 1", "ປີທີ 1", "1학년"), L("6,300,000", "6,300,000", "6,300,000", "6,300,000"), L("2 期", "2", "2 ເທີມ", "2회")],
          [L("第二年", "Year 2", "ປີທີ 2", "2학년"), L("6,930,000", "6,930,000", "6,930,000", "6,930,000"), L("2 期", "2", "2 ເທີມ", "2회")],
          [L("第三年", "Year 3", "ປີທີ 3", "3학년"), L("7,245,000", "7,245,000", "7,245,000", "7,245,000"), L("2 期", "2", "2 ເທີມ", "2회")],
          [L("三年合计", "Three-year total", "ລວມ 3 ປີ", "3년 합계"), L("20,475,000", "20,475,000", "20,475,000", "20,475,000"), L("每年 2 期", "2 per year", "ປີລະ 2 ເທີມ", "연 2회")],
        ],
      },
      {
        type: "p",
        text: L(
          "把三个学年加起来：6,300,000 + 6,930,000 + 7,245,000 = 20,475,000 基普。这是做三年预算时该用的总数。",
          "Adding the three years: 6,300,000 + 6,930,000 + 7,245,000 = 20,475,000 kip. This is the figure to use for a three-year budget.",
          "ລວມ 3 ປີ: 6,300,000 + 6,930,000 + 7,245,000 = 20,475,000 ກີບ. ນີ້ແມ່ນຕົວເລກທີ່ຄວນໃຊ້ໃນງົບປະມານ 3 ປີ.",
          "세 학년 합계: 6,300,000 + 6,930,000 + 7,245,000 = 20,475,000킵입니다. 3년 예산은 이 금액을 기준으로 세우세요.",
        ),
      },
      {
        type: "h2",
        text: L("逐年看，心里更有数", "Year by year, to plan with confidence", "ເບິ່ງປີຕໍ່ປີ ເພື່ອວາງແຜນໃຫ້ຊັດ", "학년별로 보면 예산이 명확해집니다"),
      },
      {
        type: "p",
        text: L(
          "第一年 6,300,000 基普。这一年是五门语言课集中展开的阶段：听力、口语、阅读、写作、商务汉语。按 2 期交，家庭要准备两笔支出。",
          "Year 1: 6,300,000 kip. This is when the five language subjects are concentrated — listening, speaking, reading, writing and Business Chinese. Paid in two instalments, it means two budgeted payments.",
          "ປີທີ 1 6,300,000 ກີບ. ເປັນປີທີ່ວິຊາພາສາທັງ 5 ຖືກຈັດເຂົ້າມາເຂັ້ມຂຸ້ນ: ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ ແລະ ພາສາຈີນທຸລະກິດ. ຈ່າຍ 2 ເທີມ ຄອບຄົວຕ້ອງກຽມ 2 ຄັ້ງ.",
          "1학년 6,300,000킵. 듣기·말하기·읽기·쓰기·비즈니스 중국어 다섯 과목이 집중된 해입니다. 두 번에 나누어 내므로 가정은 두 차례 지출을 준비합니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "第二年 6,930,000 基普。比第一年多 630,000 基普。学费按学年递增，具体到每一年为什么增加，报名时可以向校方了解。",
          "Year 2: 6,930,000 kip, 630,000 kip more than Year 1. Tuition rises by academic year; ask the college why each increase occurs when you enrol.",
          "ປີທີ 2 6,930,000 ກີບ ຫຼາຍກວ່າປີທີ 1 ແມ່ນ 630,000 ກີບ. ຄ່າຮຽນເພີ່ມຕາມປີການສຶກສາ ເຫດຜົນຂອງການເພີ່ມ ຖາມໄດ້ຕອນສະໝັກ.",
          "2학년 6,930,000킵으로 1학년보다 630,000킵 많습니다. 등록금은 학년별로 인상되며 그 이유는 등록 시 학교에 문의할 수 있습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "第三年 7,245,000 基普。比第二年多 315,000 基普。这里有个小细节值得说清楚：学校的收费记录里，第三年两期金额加起来是 7,246,000 基普，比学年总额多 1,000 基普。这是收费金额上的舍入差，不是多收费。实际缴款以学校收款凭据为准。家长看到两个数字不一样时，不必紧张，按凭据核对即可。",
          "Year 3: 7,245,000 kip, 315,000 kip more than Year 2. One detail is worth explaining: the college's fee record shows the two Year 3 instalments adding up to 7,246,000 kip, 1,000 kip above the annual figure. That is a rounding difference, not an extra charge. The payment receipt is authoritative. If the two numbers differ, there is no need to worry — check against the receipt.",
          "ປີທີ 3 7,245,000 ກີບ ຫຼາຍກວ່າປີທີ 2 ແມ່ນ 315,000 ກີບ. ມີລາຍລະອຽດນ້ອຍໜຶ່ງທີ່ຄວນອະທິບາຍ: ໃນບັນທຶກການເກັບເງິນຂອງວິທະຍາໄລ ຍອດ 2 ເທີມຂອງປີທີ 3 ລວມ 7,246,000 ກີບ ຫຼາຍກວ່າຍອດປີລະ 1,000 ກີບ. ນີ້ແມ່ນຄວາມຕ່າງຈາກການປັດຈຳນວນ ບໍ່ແມ່ນການເກັບເພີ່ມ. ການຈ່າຍຕົວຈິງໃຫ້ຖືໃບຮັບເງິນເປັນຫຼັກ. ພໍ່ແມ່ເຫັນຕົວເລກບໍ່ຕົວກັນ ບໍ່ຕ້ອງຕື່ນ ກວດຕາມໃບຮັບເງິນກໍ່ພໍ.",
          "3학년 7,245,000킵으로 2학년보다 315,000킵 많습니다. 한 가지 작은 차이가 있습니다. 학교 징수 기록상 3학년 두 차례 합계는 7,246,000킵으로 연간 금액보다 1,000킵 많습니다. 이는 반올림 차이이며 추가 요금이 아닙니다. 실제 납부는 학교 영수증을 기준으로 합니다. 두 숫자가 다르더라도 걱정하지 말고 영수증으로 확인하세요.",
        ),
      },
      {
        type: "h2",
        text: L("分期是怎么回事", "How the instalments work", "ການແບ່ງຈ່າຍແມ່ນຫຍັງ", "분납 제도 안내"),
      },
      {
        type: "p",
        text: L(
          "“分 2 期”是把一个学年的学费拆成两次交，缓解一次性拿出全年费用的压力。对以基普收入为主的家庭，这点很实际。打个比方：第一年 6,300,000 基普如果分两期，家庭不用在某个时间点一次拿出六百多万基普，而是分两次准备。",
          "'Two instalments' means splitting one year's tuition into two payments, easing the pressure of paying a full year at once. For families whose income is in kip, this is practical. For example, with Year 1 split in two, the family does not need to produce over six million kip at one moment but can prepare twice.",
          "'ແບ່ງ 2 ເທີມ' ແມ່ນການແບ່ງຄ່າຮຽນໜຶ່ງປີອອກເປັນ 2 ຄັ້ງ ເພື່ອຫຼຸດຄວາມກົດດັນໃນການຈ່າຍຍອດປີດຽວ. ສຳລັບຄອບຄົວທີ່ມີລາຍໄດ້ເປັນກີບ ຂໍ້ນີ້ສຳຄັນຫຼາຍ. ຕົວຢ່າງ ປີທີ 1 6,300,000 ກີບ ຖ້າແບ່ງ 2 ເທີມ ຄອບຄົວບໍ່ຕ້ອງຈ່າຍຫຼາຍກວ່າ 6 ລ້ານກີບຄັ້ງດຽວ ແຕ່ກຽມ 2 ຄັ້ງ.",
          "'2회 분납'는 한 학년 등록금을 두 번에 나누어 내어 한꺼번에 큰 금액을 마련해야 하는 부담을 줄이는 방식입니다. 키프 소득 중심 가정에 실질적입니다. 예를 들어 1학년 6,300,000킵을 두 번으로 나누면 600만 킵을 한꺼번에 내지 않고 두 차례 준비할 수 있습니다.",
        ),
      },
      {
        type: "ul",
        items: [
          L("每期交多少——两期是否等额，报名时问校方。", "How much per instalment — ask whether the two are equal.", "ຈ່າຍເທີມລະເທົ່າໃດ — ຖາມວ່າສອງເທີມເທົ່າກັນບໍ່.", "회당 금액 — 두 번이 동일한지 등록 시 확인하세요."),
          L("什么时候交——具体时间点以学校通知为准。", "When to pay — follow the college's notice for exact dates.", "ຈ່າຍເມື່ອໃດ — ວັນທີຕາມແຈ້ງການຂອງໂຮງຮຽນ.", "납부 시점 — 정확한 날짜는 학교 공지를 따릅니다."),
          L("能不能一次交清、能不能改成更多期——以校方规定为准。", "Whether you can pay in full or split it further — follow the college's rules.", "ຈ່າຍຄັ້ງດຽວ ຫຼື ແບ່ງເພີ່ມໄດ້ບໍ່ — ຕາມລະບຽບຂອງໂຮງຮຽນ.", "일시납이나 분납 횟수 변경 가능 여부는 학교 규정에 따릅니다."),
          L("第三年那 1,000 基普差额怎么在凭据上体现——以收款凭据为准。", "How the 1,000 kip Year 3 difference appears on the receipt — the receipt is authoritative.", "ຄວາມຕ່າງ 1,000 ກີບຂອງປີທີ 3 ສະແດງໃນໃບຮັບເງິນແນວໃດ — ຖືໃບຮັບເງິນເປັນຫຼັກ.", "3학년 1,000킵 차이가 영수증에 어떻게 표시되는지는 영수증을 기준으로 합니다."),
        ],
      },
      {
        type: "p",
        text: L(
          "一句话：分期是确定的，分期细则是要问的。报名时把“每期金额与时间点”列成必问问题，最省事。",
          "In short: instalments are confirmed, the details must be asked. Put 'amount per instalment and payment dates' on your list of questions at enrolment.",
          "ສະຫຼຸບແລ້ວ: ການແບ່ງຈ່າຍມີແນ່ນອນ ແຕ່ລາຍລະອຽດຕ້ອງຖາມ. ຕອນສະໝັກ ໃຫ້ຕັ້ງ 'ຈຳນວນເງິນຕໍ່ເທີມ ແລະ ວັນຈ່າຍ' ເປັນຄຳຖາມບັງຄັບ ຈະສະດວກທີ່ສຸດ.",
          "요약하면 분납은 확정되어 있지만 세부 사항은 문의해야 합니다. 등록할 때 '회당 금액과 납부일'을 반드시 물어보세요.",
        ),
      },
      {
        type: "h2",
        text: L("为什么只用基普标价", "Why fees are quoted only in kip", "ເປັນຫຍັງຈຶ່ງຄິດລາຄາເປັນກີບຢ່າງດຽວ", "키프로만 표시하는 이유"),
      },
      {
        type: "p",
        text: L(
          "家长常问：能不能换算成美元或人民币，好比较？学校只用基普标价，原因很实际：本地家庭的收入和支出都是基普，用基普标价才能直接算清“三年要准备多少钱”，不必经过汇率换算。而任何一种外币报价都会随汇率波动，今天算出的等值金额和下个月不同，反而容易误读。所以不做外币折算，也不写“约”或“起”。",
          "Parents often ask whether fees can be converted into dollars or yuan for comparison. The college quotes only in kip for a practical reason: local income and spending are in kip, so a kip figure answers 'how much do I need for three years?' directly, without an exchange-rate step. Any foreign-currency quote moves with the rate — today's equivalent differs from next month's and is easily misread. Hence no conversion and no 'approximately' or 'from'.",
          "ພໍ່ແມ່ມັກຖາມວ່າ ປ່ຽນເປັນໂດລາ ຫຼື ຢວນເພື່ອປຽບທຽບໄດ້ບໍ່? ວິທະຍາໄລຄິດເປັນກີບຢ່າງດຽວ ເພາະລາຍໄດ້ ແລະ ລາຍຈ່າຍຂອງຄອບຄົວລາວເປັນກີບ ການຄິດເປັນກີບຈຶ່ງຕອບຄຳຖາມວ່າ '3 ປີຕ້ອງກຽມເທົ່າໃດ' ໄດ້ກົງໆ ໂດຍບໍ່ຕ້ອງຜ່ານອັດຕາແລກ. ການສະເໜີເປັນເງິນຕາຕ່າງປະເທດຈະປ່ຽນຕາມອັດຕາແລກ ມື້ນີ້ກັບເດືອນໜ້າບໍ່ເທົ່າກັນ ຈຶ່ງເຂົ້າໃຈຜິດງ່າຍ. ສະນັ້ນຈຶ່ງບໍ່ແປງເງິນຕາ ແລະ ບໍ່ຂຽນຄຳວ່າ 'ປະມານ' ຫຼື 'ເລີ່ມ'.",
          "학부모가 달러나 위안으로 환산해 비교할 수 있느냐고 자주 묻습니다. 학교가 키프로만 표시하는 이유는 단순합니다. 현지 가정의 수입과 지출이 키프이므로 키프 금액이 '3년에 얼마가 필요한가'에 바로 답합니다. 외화 표시는 환율에 따라 오늘과 다음 달 금액이 달라져 오해를 부릅니다. 그래서 환산하지 않고 '약'이나 '부터'라는 표현도 쓰지 않습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "也就是说，不管在官网还是英文渠道，看到的数字都是基普，不会换成美元。数字一致，才能确认是同一所学校、同一套收费标准。对在老挝的华人家庭，这点同样重要：看到英文版写的是基普，不要以为漏译了，那是故意的。",
          "In other words, whether on this website or in English-language channels, the figures are in kip and are not converted into dollars. Consistent figures confirm that it is the same college and the same fee schedule. For Chinese families in Laos this matters too: seeing kip on the English page is not a missing translation — it is deliberate.",
          "ໝາຍຄວາມວ່າ ບໍ່ວ່າໃນເວັບໄຊ ຫຼື ຊ່ອງທາງພາສາອັງກິດ ຕົວເລກທີ່ເຫັນຈະເປັນກີບ ບໍ່ປ່ຽນເປັນໂດລາ. ຕົວເລກຕົວກັນຈຶ່ງຢືນຢັນໄດ້ວ່າເປັນໂຮງຮຽນດຽວກັນ ມາດຕະຖານດຽວກັນ. ສຳລັບຄອບຄົວເຊື້ອຈີນໃນລາວ ກໍ່ສຳຄັນຄືກັນ: ເຫັນພາສາອັງກິດຂຽນເປັນກີບ ຢ່າຄິດວ່າແປຕົກ ນັ້ນເປັນການຕັ້ງໃຈ.",
          "즉 홈페이지든 영어 채널이든 금액은 키프이며 달러로 바뀌지 않습니다. 숫자가 일치해야 같은 학교, 같은 요금 체계임을 확인할 수 있습니다. 라오스에 사는 화교 가정도 마찬가지입니다. 영문 페이지에 키프가 적혀 있다면 누락이 아니라 의도된 것입니다.",
        ),
      },
      {
        type: "h2",
        text: L("家庭预算怎么算", "How to build a family budget", "ວາງງົບປະມານຄອບຄົວແນວໃດ", "가정 예산 세우기"),
      },
      {
        type: "table",
        head: [
          L("项目", "Item", "ລາຍການ", "항목"),
          L("金额（基普）", "Amount (LAK)", "ຈຳນວນ (ກີບ)", "금액(킵)"),
        ],
        rows: [
          [L("第一年学费", "Year 1 tuition", "ຄ່າຮຽນປີທີ 1", "1학년 등록금"), L("6,300,000", "6,300,000", "6,300,000", "6,300,000")],
          [L("第二年学费", "Year 2 tuition", "ຄ່າຮຽນປີທີ 2", "2학년 등록금"), L("6,930,000", "6,930,000", "6,930,000", "6,930,000")],
          [L("第三年学费", "Year 3 tuition", "ຄ່າຮຽນປີທີ 3", "3학년 등록금"), L("7,245,000", "7,245,000", "7,245,000", "7,245,000")],
          [L("三年学费合计", "Three-year tuition total", "ລວມຄ່າຮຽນ 3 ປີ", "3년 등록금 합계"), L("20,475,000", "20,475,000", "20,475,000", "20,475,000")],
        ],
      },
      {
        type: "p",
        text: L("两点提醒：", "Two reminders:", "ສອງຂໍ້ຄວນຈື່:", "두 가지 당부:"),
      },
      {
        type: "ul",
        items: [
          L(
            "别只看第一年。学费按学年递增，只拿第一年的 6,300,000 做预算会低估三年总投入。用 20,475,000 基普做长期规划，更接近真实。如果家庭是按月存钱，可以把这个总数除以 36 个月，得到每月该准备多少，这样压力更平均。",
            "Do not budget on Year 1 alone. Tuition rises each year, so planning around 6,300,000 underestimates the three-year total. Using 20,475,000 kip is closer to reality. If the family saves monthly, divide by 36 months to spread the load evenly.",
            "ຢ່າເບິ່ງແຕ່ປີທີ 1. ຄ່າຮຽນເພີ່ມຕາມປີ ຖ້າໃຊ້ 6,300,000 ເປັນງົບຈະປະເມີນຕ່ຳເກິນໄປ. ການວາງແຜນດ້ວຍ 20,475,000 ກີບໃກ້ຄວາມຈິງກວ່າ. ຖ້າເກັບເງິນລາຍເດືອນ ເອົາຍອດນີ້ຫາ 36 ເດືອນ ຈະໄດ້ຈຳນວນທີ່ຄວນກຽມຕໍ່ເດືອນ ກົດດັນຈະສະເໝີກວ່າ.",
            "1학년만 보지 마세요. 등록금은 매년 오르므로 6,300,000킵만 기준으로 잡으면 3년 총액을 과소평가하게 됩니다. 20,475,000킵으로 장기 계획을 세우는 것이 정확합니다. 매월 저축한다면 36으로 나누어 월 준비액을 정하면 부담이 고르게 분산됩니다.",
          ),
          L(
            "奖学金是另一回事。学校每年有 50 个奖学金名额，面向三类对象，申请办法看奖学金专文。在拿到确认之前，不要把“可能拿到奖学金”当成预算里已经扣掉的钱。",
            "Scholarships are separate. The college has 50 places a year for three categories, with details in the scholarships article. Until you have confirmation, do not treat a possible scholarship as money already deducted from your budget.",
            "ທຶນການສຶກສາເປັນອີກເລື່ອງໜຶ່ງ. ວິທະຍາໄລມີ 50 ທຶນຕໍ່ປີ ສຳລັບ 3 ປະເພດ ລາຍລະອຽດອ່ານໃນບົດທຶນ. ກ່ອນໄດ້ການຢືນຢັນ ຢ່າຖືເອົາ 'ອາດໄດ້ທຶນ' ເປັນເງິນທີ່ຫັກອອກຈາກງົບແລ້ວ.",
            "장학금은 별개입니다. 학교는 매년 세 유형에 50명 규모의 장학금을 지급하며 신청 방법은 장학금 문서를 참고하세요. 확인을 받기 전에는 '장학금을 받을 수도 있다'를 예산에서 이미 차감된 돈으로 여기지 마세요.",
          ),
        ],
      },
      {
        type: "p",
        text: L(
          "学费之外是否还有其他费用，报名时向校方问一次最清楚。把“包含什么、不包含什么”问清楚，比事后发现要好。招生咨询：" + phone + "。",
          "Whether there are costs beyond tuition is best confirmed with the college at enrolment. Asking what is and is not included is better than finding out later. Admissions: " + phone + ".",
          "ຄ່າຮຽນຍັງມີຄ່າໃຊ້ຈ່າຍອື່ນອີກບໍ່ ຖາມໂຮງຮຽນຕອນສະໝັກຈະຊັດເຈນທີ່ສຸດ. ຖາມໃຫ້ຮູ້ວ່າລວມຫຍັງ ບໍ່ລວມຫຍັງ ດີກວ່າຄ່ອຍພົບທີຫຼັງ. ປຶກສາການຮັບສະໝັກ: " + phone + ".",
          "등록금 외 비용이 있는지는 등록 시 학교에 확인하는 것이 가장 확실합니다. 무엇이 포함되고 무엇이 포함되지 않는지 미리 물어보는 것이 나중에 알게 되는 것보다 낫습니다. 입학 문의: " + phone + ".",
        ),
      },
      {
        type: "h2",
        text: L("比较学费时容易踩的坑", "Common mistakes when comparing tuition", "ຂໍ້ຄວນລະວັງເມື່ອປຽບທຽບຄ່າຮຽນ", "등록금 비교할 때 흔한 실수"),
      },
      {
        type: "p",
        text: L(
          "家长在比较不同学校时，容易踩两个坑。一个是拿第一年和别人的总价比。有的学校按学年报价，有的按总价报价。只拿 ETVC 第一年的 6,300,000 去比别人的三年总价，会误判便宜。要比就拿三个学年合计的 20,475,000 去比。",
          "There are two common traps. The first is comparing one year with someone else's total. Some colleges quote per year, others quote a full programme. Comparing ETVC's Year 1 of 6,300,000 with another school's three-year total makes it look cheaper than it is. Compare using the three-year total of 20,475,000.",
          "ພໍ່ແມ່ເວລາປຽບທຽບໂຮງຮຽນຕ່າງໆ ມັກຕົກກັບດັກ 2 ຢ່າງ. ຢ່າງທຳອິດແມ່ນເອົາປີທີ 1 ໄປປຽບກັບຍອດລວມຂອງໂຮງຮຽນອື່ນ. ບາງໂຮງຮຽນສະເໜີລາຄາຕໍ່ປີ ບາງແຫ່ງສະເໜີຍອດລວມ. ການເອົາ 6,300,000 ຂອງປີທີ 1 ໄປປຽບກັບຍອດ 3 ປີຂອງທີ່ອື່ນ ຈະເຮັດໃຫ້ເຂົ້າໃຈຜິດວ່າຖືກກວ່າ. ຄວນເອົາຍອດ 3 ປີ 20,475,000 ໄປປຽບ.",
          "학부모가 학교를 비교할 때 흔히 빠지는 함정이 두 가지입니다. 첫째, 1학년 금액을 다른 학교의 총액과 비교하는 것입니다. 어떤 학교는 연간으로, 어떤 곳은 전체 과정으로 제시합니다. ETVC의 1학년 6,300,000킵을 다른 학교의 3년 총액과 비교하면 더 싸게 보입니다. 3년 합계 20,475,000킵으로 비교하세요.",
        ),
      },
      {
        type: "p",
        text: L(
          "另一个是把不同币种混着比。ETVC 用基普标价，如果另一所学校用美元报价，直接比数字大小没有意义。要先确认币种，再谈高低。还有一点：学费只是成本的一部分。通勤、住宿、生活这些也要算进总账。尤其是外地学生，住宿费可能比学费的差距更大。",
          "The second is mixing currencies. ETVC quotes in kip; if another college quotes in dollars, comparing the raw numbers is meaningless. Confirm the currency first, then discuss the amount. Also, tuition is only part of the cost. Commuting, accommodation and living expenses belong in the total — for students from outside the capital, housing may differ more between colleges than tuition does.",
          "ອີກຢ່າງແມ່ນການປະສົມສະກຸນເງິນ. ETVC ຄິດເປັນກີບ ຖ້າໂຮງຮຽນອື່ນສະເໜີເປັນໂດລາ ການປຽບຕົວເລກກົງໆບໍ່ມີຄວາມໝາຍ. ຕ້ອງຢືນຢັນສະກຸນກ່ອນຄ່ອຍປຽບສູງຕ່ຳ. ແລະອີກຈຸດໜຶ່ງ: ຄ່າຮຽນເປັນພຽງສ່ວນໜຶ່ງຂອງຕົ້ນທຶນ. ຄ່າເດີນທາງ, ທີ່ຢູ່ ແລະ ຄ່າດຳລົງຊີວິດກໍ່ຕ້ອງລວມ. ໂດຍສະເພາະນັກຮຽນຈາກຕ່າງແຂວງ ຄ່າທີ່ຢູ່ອາດມີຄວາມແຕກຕ່າງຫຼາຍກວ່າຄ່າຮຽນອີກ.",
          "둘째는 통화가 섞인 비교입니다. ETVC는 키프로, 다른 학교가 달러로 제시하면 숫자 크기를 직접 비교할 수 없습니다. 통화를 먼저 확인한 뒤 금액을 논의하세요. 또한 등록금은 비용의 일부일 뿐입니다. 통학, 숙소, 생활비도 총계에 넣어야 합니다. 특히 지방 학생은 학교별 숙소비 차이가 등록금 차이보다 클 수 있습니다.",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L("三年一共多少？", "What is the three-year total?", "ລວມ 3 ປີເທົ່າໃດ?", "3년 총액은 얼마인가요?"),
        a: L("20,475,000 基普，三个学年相加得出。", "LAK 20,475,000, the sum of three academic years.", "20,475,000 ກີບ ລວມຈາກ 3 ປີການສຶກສາ.", "20,475,000킵입니다. 세 학년을 합한 금액입니다."),
      },
      {
        q: L("第一年多少？", "How much is Year 1?", "ປີທີ 1 ເທົ່າໃດ?", "1학년은 얼마인가요?"),
        a: L("6,300,000 基普，分 2 期。", "LAK 6,300,000, in 2 instalments.", "6,300,000 ກີບ ແບ່ງ 2 ເທີມ.", "6,300,000킵이며 2회 분납입니다."),
      },
      {
        q: L("第二年、第三年呢？", "What about Years 2 and 3?", "ປີທີ 2 ແລະ ປີທີ 3 ເດ?", "2학년과 3학년은요?"),
        a: L("第二年 6,930,000 基普，第三年 7,245,000 基普，都分 2 期。", "Year 2 is LAK 6,930,000 and Year 3 is LAK 7,245,000, both in 2 instalments.", "ປີທີ 2 6,930,000 ກີບ ປີທີ 3 7,245,000 ກີບ ທັງຄູ່ແບ່ງ 2 ເທີມ.", "2학년 6,930,000킵, 3학년 7,245,000킵이며 모두 2회 분납입니다."),
      },
      {
        q: L("每期交多少？", "How much is each instalment?", "ຈ່າຍເທີມລະເທົ່າໃດ?", "회당 금액은 얼마인가요?"),
        a: L("报名时向校方问当学年的分期金额。", "Ask the college for the current academic year's instalment amounts at enrolment.", "ຖາມຈຳນວນເງິນຕໍ່ເທີມຂອງປີການສຶກສານັ້ນໄດ້ຕອນສະໝັກ.", "등록 시 해당 학년의 분납 금액을 학교에 문의하세요."),
      },
      {
        q: L("能一次交清吗？", "Can I pay in full?", "ຈ່າຍຄັ້ງດຽວໄດ້ບໍ່?", "일시납이 가능한가요?"),
        a: L("以校方规定为准。", "Follow the college's rules.", "ຕາມລະບຽບຂອງໂຮງຮຽນ.", "학교 규정에 따릅니다."),
      },
      {
        q: L("为什么一年比一年贵？", "Why does tuition rise each year?", "ເປັນຫຍັງຄ່າຮຽນຈຶ່ງແພງຂຶ້ນທຸກປີ?", "등록금이 매년 오르는 이유는 무엇인가요?"),
        a: L("学费按学年递增，具体原因报名时可向校方了解。", "Tuition increases by academic year; ask the college about the reason at enrolment.", "ຄ່າຮຽນເພີ່ມຕາມປີການສຶກສາ ເຫດຜົນຖາມໄດ້ຕອນສະໝັກ.", "등록금은 학년별로 인상되며 그 이유는 등록 시 문의할 수 있습니다."),
      },
      {
        q: L("第三年两期加起来为什么多 1,000 基普？", "Why do the two Year 3 instalments add up to 1,000 kip more?", "ເປັນຫຍັງ 2 ເທີມຂອງປີທີ 3 ຈຶ່ງເກີນ 1,000 ກີບ?", "3학년 두 차례 합계가 1,000킵 많은 이유는?"),
        a: L("收费金额上有 1,000 基普的舍入差，实际缴款以学校收款凭据为准。", "There is a 1,000 kip rounding difference; the payment receipt is authoritative.", "ມີຄວາມຕ່າງຈາກການປັດຈຳນວນ 1,000 ກີບ ການຈ່າຍຕົວຈິງຖືໃບຮັບເງິນເປັນຫຼັກ.", "1,000킵의 반올림 차이입니다. 실제 납부는 학교 영수증을 기준으로 합니다."),
      },
      {
        q: L("为什么不用美元或人民币标价？", "Why not quote in dollars or yuan?", "ເປັນຫຍັງບໍ່ຄິດເປັນໂດລາ ຫຼື ຢວນ?", "달러나 위안으로 표시하지 않는 이유는?"),
        a: L("本地家庭用基普做预算；外币折算会随汇率波动，容易误读。", "Local families budget in kip; foreign-currency conversion changes with exchange rates and is easily misread.", "ຄອບຄົວລາວໃຊ້ກີບໃນງົບ ການແປງເງິນຕາຕ່າງປະເທດປ່ຽນຕາມອັດຕາແລກ ຈຶ່ງເຂົ້າໃຈຜິດງ່າຍ.", "현지 가정은 키프로 예산을 세웁니다. 외화 환산은 환율에 따라 달라져 오해를 부릅니다."),
      },
      {
        q: L("学费包含教材吗？", "Does tuition include textbooks?", "ຄ່າຮຽນລວມປຶ້ມຮຽນບໍ່?", "등록금에 교재비가 포함되나요?"),
        a: L("报名时向校方问清收费包含哪些项目。", "Ask the college exactly what the fee covers at enrolment.", "ຖາມໃຫ້ຊັດວ່າຄ່າຮຽນລວມລາຍການໃດແດ່ຕອນສະໝັກ.", "등록 시 요금에 포함된 항목을 학교에 확인하세요."),
      },
      {
        q: L("奖学金能抵多少？", "How much can a scholarship cover?", "ທຶນການສຶກສາຫັກໄດ້ເທົ່າໃດ?", "장학금으로 얼마나 감면되나요?"),
        a: L("名额和申请以校方确认为准，拿到确认前不要先抵扣。", "Quotas and applications follow the college's confirmation; do not deduct it in advance.", "ຈຳນວນທຶນ ແລະ ການສະໝັກຕາມການຢືນຢັນຂອງໂຮງຮຽນ ກ່ອນໄດ້ຢືນຢັນຢ່າຫັກລ່ວງໜ້າ.", "정원과 신청은 학교 확인을 따릅니다. 확인 전에는 미리 차감하지 마세요."),
      },
      {
        q: L("外地学生住宿要另算吗？", "Do students from outside the capital pay separately for housing?", "ນັກຮຽນຕ່າງແຂວງຕ້ອງຄິດຄ່າທີ່ຢູ່ຕ່າງຫາກບໍ່?", "지방 학생은 숙소비를 별도로 내나요?"),
        a: L("学费之外是否有其他费用，报名时向校方问清。", "Ask the college at enrolment whether there are costs beyond tuition.", "ຖາມໃຫ້ຊັດວ່າມີຄ່າໃຊ້ຈ່າຍອື່ນນອກຄ່າຮຽນບໍ່ຕອນສະໝັກ.", "등록 시 등록금 외 비용이 있는지 학교에 확인하세요."),
      },
    ],
    related: [
      "etvc-tuition",
      "etvc-scholarships",
      "class-schedule",
      "business-chinese-curriculum",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 6. 五样材料清单
  // ─────────────────────────────────────────────────────────────
  {
    slug: "application-documents",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "五样材料清单：毕业证、成绩单、简历、身份证件、照片",
      "Five documents for ETVC admission: certificate, transcript, CV, ID and photos",
      "ລາຍການເອກະສານ 5 ຢ່າງ: ໃບປະກາດ, ໃບຄະແນນ, ຊີວະປະຫວັດ, ບັດປະຈຳຕົວ ແລະ ຮູບຖ່າຍ",
      "ETVC 지원 서류 다섯 가지: 졸업증명서, 성적증명서, 이력서, 신분증, 사진",
    ),
    description: L(
      "ETVC 报名三步：在线报名 → 面试（线上或到校）→ 注册与提交材料。注册时要交五样：M.7 毕业证、成绩单、简历、户口簿或身份证件、3×4 照片 2 张。",
      "ETVC admission takes three steps: online application, interview (online or on campus), then registration. Five documents are needed at registration: M.7 certificate, transcript, CV, family book or ID, and two 3×4 photos.",
      "ການສະໝັກ ETVC ມີ 3 ຂັ້ນ: ສະໝັກອອນໄລນ໌ → ສຳພາດ → ລົງທະບຽນ. ຕ້ອງໃຊ້ເອກະສານ 5 ຢ່າງ: ໃບປະກາດ ມ.7, ໃບຄະແນນ, ຊີວະປະຫວັດ, ສຳມະໂນຄົວ ຫຼື ບັດປະຈຳຕົວ ແລະ ຮູບ 3x4 ຈຳນວນ 2 ໃບ.",
      "ETVC 지원은 온라인 지원 → 면접(온라인 또는 방문) → 등록 세 단계입니다. 등록 시 M.7 졸업증명서, 성적증명서, 이력서, 호구부 또는 신분증, 3×4 사진 2장이 필요합니다.",
    ),
    answer: L(
      "ETVC 的报名流程是三步：在线报名 → 面试（线上或到校）→ 注册与提交材料。到了注册那一步，需要交五样东西：M.7 毕业证、成绩单、简历（CV）、户口簿或身份证件、3×4 照片 2 张。",
      "ETVC admission has three steps: apply online, attend an interview (online or on campus), then register and submit documents. At registration you need five items: an M.7 certificate, a transcript, a CV, a family book or ID card, and two 3×4 photographs.",
      "ການສະໝັກ ETVC ມີ 3 ຂັ້ນ: ສະໝັກອອນໄລນ໌ → ສຳພາດ (ອອນໄລນ໌ ຫຼື ຢູ່ໂຮງຮຽນ) → ລົງທະບຽນ ແລະ ຍື່ນເອກະສານ. ຕອນລົງທະບຽນຕ້ອງໃຊ້ 5 ຢ່າງ: ໃບປະກາດ ມ.7, ໃບຄະແນນ, ຊີວະປະຫວັດ, ສຳມະໂນຄົວ ຫຼື ບັດປະຈຳຕົວ ແລະ ຮູບ 3x4 ຈຳນວນ 2 ໃບ.",
      "ETVC 지원 절차는 세 단계입니다. 온라인 지원, 면접(온라인 또는 방문), 등록 및 서류 제출입니다. 등록 단계에서 M.7 졸업증명서, 성적증명서, 이력서, 호구부 또는 신분증, 3×4 사진 2장이 필요합니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L("五样材料清单", "The five documents", "ລາຍການເອກະສານ 5 ຢ່າງ", "제출 서류 다섯 가지"),
      },
      {
        type: "table",
        head: [
          L("#", "No.", "ລ/ດ", "번호"),
          L("材料", "Document", "ເອກະສານ", "서류"),
          L("准备要点", "How to prepare", "ຈຸດທີ່ຄວນກຽມ", "준비 요령"),
        ],
        rows: [
          [
            L("1", "1", "1", "1"),
            L("M.7 毕业证", "M.7 certificate", "ໃບປະກາດ ມ.7", "M.7 졸업증명서"),
            L("准备好原件，另存一份清晰的扫描或拍照件", "Have the original ready and keep a clear scan or photo", "ກຽມຕົ້ນສະບັບ ແລະ ສະແກນ ຫຼື ຖ່າຍຮູບໃຫ້ຊັດເຈນເກັບໄວ້", "원본을 준비하고 선명한 스캔이나 사진도 보관하세요"),
          ],
          [
            L("2", "2", "2", "2"),
            L("成绩单", "Transcript", "ໃບຄະແນນ", "성적증명서"),
            L("与毕业证对应，同样准备原件和电子件", "Matching the certificate; prepare the original and an electronic copy", "ຕ້ອງກົງກັບໃບປະກາດ ກຽມທັງຕົ້ນສະບັບ ແລະ ສະບັບອິເລັກໂຕຣນິກ", "졸업증명서와 일치하게 원본과 전자 파일을 준비하세요"),
          ],
          [
            L("3", "3", "3", "3"),
            L("简历（CV）", "CV", "ຊີວະປະຫວັດ (CV)", "이력서(CV)"),
            L("写清基本信息、学习经历和简单背景", "State basic details, education history and a short background", "ຂຽນຂໍ້ມູນພື້ນຖານ, ປະຫວັດການຮຽນ ແລະ ຂໍ້ມູນຫຍໍ້ໃຫ້ຊັດ", "기본 정보, 학력, 간단한 배경을 명확히 적으세요"),
          ],
          [
            L("4", "4", "4", "4"),
            L("户口簿或身份证件", "Family book or ID card", "ສຳມະໂນຄົວ ຫຼື ບັດປະຈຳຕົວ", "호구부 또는 신분증"),
            L("用于核对身份，确保信息一致", "Used to verify identity; make sure the information matches", "ໃຊ້ກວດສອບຕົວຕົນ ຕ້ອງໃຫ້ຂໍ້ມູນກົງກັນ", "신원 확인용이며 기재 내용이 일치해야 합니다"),
          ],
          [
            L("5", "5", "5", "5"),
            L("3×4 照片 2 张", "Two 3×4 photos", "ຮູບ 3x4 ຈຳນວນ 2 ໃບ", "3×4 사진 2장"),
            L("按 3×4 规格准备，数量 2 张", "Use the 3×4 size and bring two", "ກຽມຂະໜາດ 3x4 ຈຳນວນ 2 ໃບ", "3×4 규격으로 두 장 준비하세요"),
          ],
        ],
      },
      {
        type: "p",
        text: L(
          "这五样的具体要求——比如原件还是复印件、要不要盖章、简历有没有固定格式——以校方报名通知为准。报名时问清楚这几点，能省掉来回补材料的麻烦。",
          "The exact requirements — original or copy, whether a stamp is needed, whether the CV has a fixed format — follow the college's admission notice. Asking these questions up front saves repeated trips to supply missing items.",
          "ລາຍລະອຽດກ່ຽວກັບ 5 ຢ່າງນີ້ — ເຊັ່ນ ຕ້ອງເປັນຕົ້ນສະບັບ ຫຼື ສຳເນົາ, ຕ້ອງປະທັບຕາບໍ່, ຊີວະປະຫວັດມີຮູບແບບກຳນົດບໍ່ — ໃຫ້ຖືແຈ້ງການຮັບສະໝັກຂອງວິທະຍາໄລເປັນຫຼັກ. ຖາມໃຫ້ຊັດຕອນສະໝັກ ຈະຊ່ວຍຫຼຸດການແລ່ນເອກະສານຊ້ຳ.",
          "서류별 세부 요건 — 원본 또는 사본, 도장 필요 여부, 이력서 양식 지정 여부 — 은 학교 입학 공지를 따릅니다. 등록할 때 미리 확인하면 서류를 다시 보내는 번거로움을 줄일 수 있습니다.",
        ),
      },
      {
        type: "h2",
        text: L("每样怎么准备", "How to prepare each item", "ກຽມແຕ່ລະຢ່າງແນວໃດ", "서류별 준비 방법"),
      },
      {
        type: "p",
        text: L(
          "毕业证和成绩单。这两样是学业记录。找不到原件怎么办、要不要补办、复印件行不行，这些情况直接问校方，不要自己猜。建议先把能找到的版本拍照存档，再问校方够不够用。",
          "Certificate and transcript. These are the academic records. If you cannot find the original, need a replacement or are unsure whether a copy is accepted, ask the college directly rather than guessing. Photograph whatever you have first, then check with the college.",
          "ໃບປະກາດ ແລະ ໃບຄະແນນ. ສອງຢ່າງນີ້ເປັນບັນທຶກການຮຽນ. ຖ້າຫາຕົ້ນສະບັບບໍ່ເຈິ, ຕ້ອງຂໍໃໝ່ບໍ່, ໃຊ້ສຳເນົາໄດ້ບໍ່ ໃຫ້ຖາມໂຮງຮຽນໂດຍກົງ ຢ່າເດົາເອງ. ແນະນຳໃຫ້ຖ່າຍຮູບສະບັບທີ່ມີເກັບໄວ້ກ່ອນ ແລ້ວຄ່ອຍຖາມວ່າໃຊ້ໄດ້ບໍ່.",
          "졸업증명서와 성적증명서: 두 가지 학업 기록입니다. 원본을 찾지 못할 때, 재발급이 필요한지, 사본이 가능한지는 직접 학교에 물어보세요. 추측하지 마십시오. 먼저 가지고 있는 서류를 사진으로 남긴 뒤 학교에 확인하세요.",
        ),
      },
      {
        type: "p",
        text: L(
          "简历。简历不用写得很复杂，把基本信息、读过什么学校、有什么简单经历写清楚就行。学生第一次写简历，可以让家长帮着整理，但内容要孩子自己能说清楚——面试时可能会被问到。格式有没有要求，报名时问校方。",
          "CV. It need not be elaborate: basic information, schools attended and a short account of experience are enough. Parents can help a first-time writer organise it, but the student should be able to explain every line — the interview may touch on it. Ask the college whether a format is required.",
          "ຊີວະປະຫວັດ. ບໍ່ຈຳເປັນຕ້ອງຂຽນຊັບຊ້ອນ ພຽງຂຽນຂໍ້ມູນພື້ນຖານ, ໂຮງຮຽນທີ່ຮຽນ ແລະ ປະສົບການຫຍໍ້ໃຫ້ຊັດກໍ່ພໍ. ນັກຮຽນທີ່ຂຽນຄັ້ງທຳອິດ ພໍ່ແມ່ຊ່ວຍຈັດໄດ້ ແຕ່ເນື້ອຫາຕ້ອງໃຫ້ລູກອະທິບາຍໄດ້ເອງ ເພາະອາດຖືກຖາມໃນສຳພາດ. ຮູບແບບມີກຳນົດບໍ່ ຖາມໄດ້ຕອນສະໝັກ.",
          "이력서는 복잡할 필요가 없습니다. 기본 정보, 다닌 학교, 간단한 경험을 명확히 적으면 됩니다. 처음 쓰는 학생은 부모가 정리해 줄 수 있지만, 면접에서 물어볼 수 있으므로 학생 본인이 내용을 설명할 수 있어야 합니다. 양식 지정 여부는 등록 시 확인하세요.",
        ),
      },
      {
        type: "p",
        text: L(
          "身份证件。户口簿或身份证件上的信息要和其他材料一致，尤其是姓名。如果发现名字拼写或写法不一致，提前问校方怎么处理，别等到注册当天才发现。",
          "ID documents. Information on the family book or ID card must match the other documents, especially the name. If the spelling or characters differ, ask the college how to handle it in advance — do not discover the problem on registration day.",
          "ເອກະສານຕົວຕົນ. ຂໍ້ມູນໃນສຳມະໂນຄົວ ຫຼື ບັດປະຈຳຕົວຕ້ອງກົງກັບເອກະສານອື່ນ ໂດຍສະເພາະຊື່. ຖ້າພົບວ່າການສະກົດ ຫຼື ການຂຽນຊື່ບໍ່ກົງກັນ ໃຫ້ຖາມວິທີແກ້ໄຂລ່ວງໜ້າ ຢ່າປະໃຫ້ຮອດມື້ລົງທະບຽນຄ່ອຍພົບ.",
          "신분 서류: 호구부나 신분증의 정보, 특히 이름이 다른 서류와 일치해야 합니다. 표기나 한자·알파벳이 다르면 미리 학교에 처리 방법을 문의하세요. 등록 당일에 발견하지 마십시오.",
        ),
      },
      {
        type: "p",
        text: L(
          "照片。3×4 规格、2 张。这是最容易被忽略的小事：照片尺寸不对、数量不够，注册当天就得临时去照。建议提前准备好，多带几张备用。",
          "Photos. Size 3×4, two of them. This is the easiest detail to overlook: wrong size or too few means finding a photo studio on registration day. Prepare early and bring a few extras.",
          "ຮູບຖ່າຍ. ຂະໜາດ 3x4 ຈຳນວນ 2 ໃບ. ນີ້ແມ່ນເລື່ອງນ້ອຍທີ່ຖືກມອງຂ້າມຫຼາຍທີ່ສຸດ: ຂະໜາດບໍ່ຖືກ ຫຼື ຈຳນວນບໍ່ພໍ ມື້ລົງທະບຽນຕ້ອງແລ່ນຖ່າຍໃໝ່. ແນະນຳໃຫ້ກຽມລ່ວງໜ້າ ແລະ ເອົາໄປເພີ່ມອີກສອງສາມໃບ.",
          "사진: 3×4 규격 두 장입니다. 가장 쉽게 간과되는 부분입니다. 크기가 틀리거나 수량이 부족하면 등록 당일 사진관을 찾아야 합니다. 미리 준비하고 여분을 몇 장 더 가져가세요.",
        ),
      },
      {
        type: "h2",
        text: L(
          "提前做一件事：建一个材料文件夹",
          "One thing to do early: make a document folder",
          "ເຮັດສິ່ງໜຶ່ງລ່ວງໜ້າ: ຈັດໂຟນເດີເອກະສານ",
          "미리 할 일: 서류 폴더 만들기",
        ),
      },
      {
        type: "p",
        text: L(
          "报名材料最容易出问题的不是“缺哪样”，而是“临时找不到”。最省事的做法是建一个文件夹，把五样材料都放进去：",
          "The biggest problem with application documents is not discovering which one is missing, but not being able to find it at the last minute. The simplest fix is one folder holding all five:",
          "ບັນຫາທີ່ພົບຫຼາຍທີ່ສຸດບໍ່ແມ່ນ 'ຂາດຢ່າງໃດ' ແຕ່ແມ່ນ 'ຫາບໍ່ເຈິຕອນດ່ວນ'. ວິທີງ່າຍທີ່ສຸດແມ່ນເຮັດໂຟນເດີໜຶ່ງ ແລ້ວໃສ່ເອກະສານທັງ 5 ຢ່າງລົງໄປ:",
          "서류 문제는 '어떤 것이 빠졌는가'보다 '급할 때 찾지 못하는 것'입니다. 가장 쉬운 방법은 다섯 가지를 한 폴더에 모으는 것입니다:",
        ),
      },
      {
        type: "ul",
        items: [
          L("纸质件放在一起，原件和复印件分开；", "Keep paper copies together, with originals separate from photocopies;", "ເກັບສະບັບເຈ້ຍໄວ້ນຳກັນ ແລະ ແຍກຕົ້ນສະບັບກັບສຳເນົາ;", "종이 서류를 한곳에 두고 원본과 사본을 구분하세요."),
          L("每样都拍清晰照片或扫描，存在手机里；", "Take a clear photo or scan of each and store them on your phone;", "ຖ່າຍ ຫຼື ສະແກນໃຫ້ຊັດທຸກຢ່າງ ແລ້ວເກັບໃນມືຖື;", "각 서류를 선명하게 촬영·스캔해 휴대폰에 저장하세요."),
          L("在线报名时要用电子件，直接从这个文件夹里取；", "The online form needs electronic copies — take them straight from this folder;", "ຕອນສະໝັກອອນໄລນ໌ຕ້ອງໃຊ້ສະບັບອິເລັກໂຕຣນິກ ກໍ່ດຶງຈາກໂຟນເດີນີ້ໄດ້ເລີຍ;", "온라인 지원에는 전자 파일이 필요하므로 이 폴더에서 바로 꺼내 쓰세요."),
          L("注册时要带原件，按清单逐样核对。", "Registration requires the originals — check them off one by one.", "ມື້ລົງທະບຽນຕ້ອງເອົາຕົ້ນສະບັບໄປ ແລ້ວກວດຕາມລາຍການທີລະຢ່າງ.", "등록 시에는 원본을 가져가야 하므로 목록대로 하나씩 확인하세요."),
        ],
      },
      {
        type: "p",
        text: L(
          "提前把文件夹备好的家庭，几乎不会出现临时缺材料的慌乱。准备一次，三步流程都能用。",
          "Families who prepare this folder in advance almost never have to rush for a missing document. One round of preparation serves all three steps.",
          "ຄອບຄົວທີ່ກຽມໂຟນເດີລ່ວງໜ້າ ເກືອບບໍ່ເຄີຍຕ້ອງແລ່ນຫາເອກະສານຕອນດ່ວນ. ກຽມຄັ້ງດຽວ ໃຊ້ໄດ້ທັງ 3 ຂັ້ນຕອນ.",
          "폴더를 미리 만들어 둔 가정은 급하게 서류를 찾는 일이 거의 없습니다. 한 번 준비하면 세 단계 모두에 쓸 수 있습니다.",
        ),
      },
      {
        type: "h2",
        text: L("三种常见情况", "Three common situations", "ສາມກໍລະນີທີ່ພົບເລື້ອຍ", "자주 발생하는 세 가지 상황"),
      },
      {
        type: "p",
        text: L(
          "人在外省，材料怎么交？在线报名和线上面试都可以完成，这对不在万象的家庭很重要。材料怎么提交——是上传、邮寄还是到校时带——以校方通知为准，报名时直接问清楚。",
          "Living outside the capital — how do you submit documents? Online application and online interview are both available, which matters for families outside Vientiane. Whether documents are uploaded, posted or brought to campus follows the college's notice; ask directly at enrolment.",
          "ຢູ່ຕ່າງແຂວງ ຈະຍື່ນເອກະສານແນວໃດ? ສະໝັກອອນໄລນ໌ ແລະ ສຳພາດອອນໄລນ໌ກໍ່ໄດ້ ຊຶ່ງສຳຄັນຫຼາຍສຳລັບຄອບຄົວທີ່ຢູ່ນອກວຽງຈັນ. ການຍື່ນເອກະສານ — ອັບໂຫຼດ, ສົ່ງໄປສະນີ ຫຼື ເອົາໄປທີ່ໂຮງຮຽນ — ຕາມແຈ້ງການຂອງວິທະຍາໄລ ຖາມໃຫ້ຊັດຕອນສະໝັກ.",
          "지방에 사는 경우 서류는 어떻게 제출하나요? 온라인 지원과 온라인 면접이 모두 가능해 비엔티안 외 지역 가정에 중요합니다. 서류를 업로드하는지, 우편으로 보내는지, 방문 시 가져가는지는 학교 공지를 따르므로 등록 시 바로 확인하세요.",
        ),
      },
      {
        type: "p",
        text: L(
          "少一样材料怎么办？不要先假设“少一样就没戏”。联系校方，说明缺哪样、是什么原因，问他们怎么处理。不同情况处理方式不同，校方能给准确答复。",
          "One document is missing? Do not assume the application is over. Contact the college, say which item is missing and why, and ask how to proceed. Different cases are handled differently, and the college can give an accurate answer.",
          "ຂາດເອກະສານໜຶ່ງຢ່າງຈະເຮັດແນວໃດ? ຢ່າສົມມຸດກ່ອນວ່າ 'ຂາດແລ້ວຈົບເລີຍ'. ໃຫ້ຕິດຕໍ່ໂຮງຮຽນ ແຈ້ງວ່າຂາດຢ່າງໃດ ແລະ ເປັນຫຍັງ ແລ້ວຖາມວິທີດຳເນີນ. ແຕ່ລະກໍລະນີຈັດການຕ່າງກັນ ໂຮງຮຽນຕອບໄດ້ຖືກຕ້ອງທີ່ສຸດ.",
          "서류가 하나 부족하면요? '끝났다'고 먼저 단정하지 마세요. 학교에 연락해 어떤 서류가 왜 부족한지 알리고 처리 방법을 문의하세요. 상황마다 대응이 다르므로 학교가 정확히 안내할 수 있습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "面试是怎样的？面试可以线上或到校，这一点是明确的。具体形式、要准备什么，报名时问校方。孩子第一次面试会紧张，家长可以提前跟他说清楚流程，不用过度准备。",
          "What is the interview like? It can be online or on campus — that much is confirmed. Ask the college about the format and what to prepare. A first interview can be nerve-wracking; explaining the process in advance is enough, without over-preparing.",
          "ສຳພາດເປັນແນວໃດ? ສຳພາດໄດ້ທັງອອນໄລນ໌ ແລະ ຢູ່ໂຮງຮຽນ ຂໍ້ນີ້ແນ່ນອນ. ຮູບແບບ ແລະ ສິ່ງທີ່ຕ້ອງກຽມ ຖາມໄດ້ຕອນສະໝັກ. ການສຳພາດຄັ້ງທຳອິດມັກຕື່ນ ພໍ່ແມ່ອະທິບາຍຂັ້ນຕອນລ່ວງໜ້າກໍ່ພໍ ບໍ່ຈຳເປັນກຽມຫຼາຍເກິນໄປ.",
          "면접은 어떻게 진행되나요? 온라인 또는 방문 면접이 가능한 것은 확실합니다. 구체적 방식과 준비물은 등록 시 문의하세요. 첫 면접에 긴장할 수 있으므로 부모가 절차를 미리 설명해 주면 충분하고, 지나치게 준비할 필요는 없습니다.",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L("报名一共几步？", "How many steps are there in the application?", "ການສະໝັກມີຈັກຂັ້ນ?", "지원 절차는 몇 단계인가요?"),
        a: L("在线报名 → 面试 → 注册与提交材料，共三步。", "Online application → interview → registration and document submission: three steps.", "ສະໝັກອອນໄລນ໌ → ສຳພາດ → ລົງທະບຽນ ແລະ ຍື່ນເອກະສານ ລວມ 3 ຂັ້ນ.", "온라인 지원 → 면접 → 등록 및 서류 제출, 세 단계입니다."),
      },
      {
        q: L("面试一定要到校吗？", "Must the interview take place on campus?", "ສຳພາດຕ້ອງໄປທີ່ໂຮງຮຽນບໍ່?", "면접은 반드시 방문해야 하나요?"),
        a: L("可以线上或到校，两种方式都有。", "Online and on-campus interviews are both available.", "ສາມາດສຳພາດອອນໄລນ໌ ຫຼື ຢູ່ໂຮງຮຽນ ສອງແບບມີທັງຄູ່.", "온라인과 방문 면접 모두 가능합니다."),
      },
      {
        q: L("五样材料缺一不可吗？", "Are all five documents mandatory?", "ຂາດເອກະສານ 1 ໃນ 5 ບໍ່ໄດ້ບໍ່?", "다섯 서류가 모두 필수인가요?"),
        a: L("缺材料怎么处理以校方规定为准，报名时问清楚。", "How missing documents are handled follows the college's rules; ask at enrolment.", "ການຂາດເອກະສານຈະຈັດການແນວໃດ ຕາມລະບຽບຂອງໂຮງຮຽນ ຖາມໃຫ້ຊັດຕອນສະໝັກ.", "서류 누락 처리 방식은 학교 규정에 따릅니다. 등록 시 확인하세요."),
      },
      {
        q: L("照片要几张、什么规格？", "How many photos and what size?", "ຕ້ອງໃຊ້ຮູບຈັກໃບ ຂະໜາດເທົ່າໃດ?", "사진은 몇 장, 어떤 규격인가요?"),
        a: L("3×4 照片 2 张。", "Two 3×4 photographs.", "ຮູບ 3x4 ຈຳນວນ 2 ໃບ.", "3×4 사진 2장입니다."),
      },
      {
        q: L("成绩单要盖章吗？", "Does the transcript need a stamp?", "ໃບຄະແນນຕ້ອງປະທັບຕາບໍ່?", "성적증명서에 도장이 필요한가요?"),
        a: L("具体要求以校方通知为准。", "Follow the college's notice for the exact requirement.", "ຕາມແຈ້ງການຂອງໂຮງຮຽນ.", "정확한 요건은 학교 공지를 따릅니다."),
      },
      {
        q: L("简历有固定格式吗？", "Is there a fixed CV format?", "ຊີວະປະຫວັດມີຮູບແບບກຳນົດບໍ່?", "이력서 양식이 정해져 있나요?"),
        a: L("报名时问校方有没有格式要求。", "Ask the college at enrolment whether a format is specified.", "ຖາມວ່າມີຮູບແບບກຳນົດບໍ່ຕອນສະໝັກ.", "등록 시 양식 지정 여부를 확인하세요."),
      },
      {
        q: L("证件上的名字和其他材料不一致怎么办？", "What if the name on my ID does not match the other documents?", "ຊື່ໃນບັດປະຈຳຕົວບໍ່ກົງກັບເອກະສານອື່ນຈະເຮັດແນວໃດ?", "신분증 이름이 다른 서류와 다르면 어떻게 하나요?"),
        a: L("提前联系校方说明情况。", "Contact the college in advance and explain the situation.", "ຕິດຕໍ່ໂຮງຮຽນລ່ວງໜ້າ ແລະ ອະທິບາຍສະຖານະການ.", "미리 학교에 연락해 상황을 설명하세요."),
      },
      {
        q: L("外省学生能全程线上报名吗？", "Can students outside the capital apply entirely online?", "ນັກຮຽນຕ່າງແຂວງສະໝັກອອນໄລນ໌ໄດ້ຕະຫຼອດບໍ່?", "지방 학생도 전 과정 온라인으로 지원할 수 있나요?"),
        a: L("在线报名和线上面试都可以；材料提交方式以校方通知为准。", "Online application and online interview are both available; document submission follows the college's notice.", "ສະໝັກ ແລະ ສຳພາດອອນໄລນ໌ໄດ້; ການຍື່ນເອກະສານຕາມແຈ້ງການຂອງໂຮງຮຽນ.", "온라인 지원과 면접이 모두 가능합니다. 서류 제출 방식은 학교 공지를 따릅니다."),
      },
      {
        q: L("报名后多久有结果？", "How long until I hear back?", "ສະໝັກແລ້ວດົນປານໃດຈະຮູ້ຜົນ?", "지원 후 결과는 언제 나오나요?"),
        a: L("回复时限以校方确认为准，报名时可以问一句。", "The response time follows the college's confirmation; ask when you enrol.", "ໄລຍະຕອບກັບຕາມການຢືນຢັນຂອງໂຮງຮຽນ ຖາມໄດ້ຕອນສະໝັກ.", "회신 기간은 학교 확인에 따릅니다. 등록 시 문의하세요."),
      },
      {
        q: L("材料交上去会退吗？", "Will submitted documents be returned?", "ເອກະສານທີ່ຍື່ນໄປຈະຄືນໃຫ້ບໍ່?", "제출한 서류는 돌려받을 수 있나요?"),
        a: L("原件与复印件怎么处理，以校方报名说明为准。", "How originals and copies are handled follows the college's admission instructions.", "ການຈັດການຕົ້ນສະບັບ ແລະ ສຳເນົາ ຕາມຄຳແນະນຳຮັບສະໝັກຂອງໂຮງຮຽນ.", "원본과 사본 처리 방식은 학교 입학 안내를 따릅니다."),
      },
    ],
    related: [
      "how-to-apply-etvc",
      "tuition-total-and-instalments",
      "class-schedule",
      "what-is-etvc",
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 7. 读完三年制课程之后有哪几条路
  // ─────────────────────────────────────────────────────────────
  {
    slug: "after-graduation-paths",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    title: L(
      "读完三年制课程之后有哪几条路？",
      "What paths are open after the three-year programme?",
      "ຫຼັງຈົບຫຼັກສູດ 3 ປີ ມີທາງເລືອກໃດແດ່?",
      "3년 과정을 마친 뒤 어떤 길이 있나요?",
    ),
    description: L(
      "读完 ETVC 三年制课程，常见的路有三条：直接工作、继续升学、两者兼顾。学校不承诺录用结果；企业可用具体动作验证毕业生能力。",
      "After ETVC's three-year programme, three common paths are open: work, further study, or both. The college promises no hiring outcome; employers can verify graduate ability with concrete tasks.",
      "ຫຼັງຈົບຫຼັກສູດ 3 ປີ ETVC ມີ 3 ທາງຫຼັກ: ເຮັດວຽກ, ຮຽນຕໍ່ ຫຼື ທັງສອງ. ວິທະຍາໄລບໍ່ຮັບປະກັນຜົນການຈ້າງ; ທຸລະກິດກວດສອບທັກສະໄດ້ດ້ວຍວິທີຕົວຈິງ.",
      "ETVC 3년제 과정을 마치면 취업, 진학, 또는 병행이라는 세 갈래가 일반적입니다. 학교는 채용 결과를 약속하지 않으며, 기업은 구체적 과제로 졸업생 역량을 확인할 수 있습니다.",
    ),
    answer: L(
      "读完 ETVC 三年制高等职业课程，常见的路有三条：进入工作、继续升学，或者两者兼顾。学校不承诺具体的录用结果，毕业生的去向以校方能核实的信息为准。",
      "After ETVC's three-year Higher Diploma, three common paths are open: going into work, continuing to further study, or combining the two. The college promises no specific hiring outcome; information about graduate destinations follows what the college can verify.",
      "ຫຼັງຈົບຫຼັກສູດຊັ້ນສູງ 3 ປີ ETVC ມີ 3 ທາງທົ່ວໄປ: ເຂົ້າເຮັດວຽກ, ຮຽນຕໍ່ ຫຼື ເຮັດທັງສອງ. ວິທະຍາໄລບໍ່ຮັບປະກັນຜົນການຈ້າງງານ ແລະ ຂໍ້ມູນການໄປຕໍ່ຂອງຜູ້ຈົບ ຖືສິ່ງທີ່ວິທະຍາໄລກວດສອບໄດ້ເປັນຫຼັກ.",
      "ETVC 3년제 고등직업과정을 마치면 취업, 진학, 병행이라는 세 길이 일반적입니다. 학교는 구체적 채용 결과를 약속하지 않으며 졸업생 진로 정보는 학교가 확인할 수 있는 범위를 따릅니다.",
    ),
    blocks: [
      {
        type: "h2",
        text: L("三条路分别是什么", "The three paths", "ສາມທາງແມ່ນຫຍັງແດ່", "세 가지 경로"),
      },
      {
        type: "table",
        head: [
          L("路径", "Path", "ທາງເລືອກ", "경로"),
          L("适合谁", "Best for", "ເໝາະກັບໃຜ", "적합한 대상"),
          L("这条路看什么", "What matters", "ສິ່ງທີ່ຕ້ອງເບິ່ງ", "중요한 기준"),
        ],
        rows: [
          [
            L("直接工作", "Go straight to work", "ເຮັດວຽກເລີຍ", "바로 취업"),
            L("想把中文能力尽快用到岗位上的学生", "Students who want to use their Chinese at work as soon as possible", "ນັກຮຽນທີ່ຢາກໃຊ້ທັກສະຈີນໃນບ່ອນເຮັດວຽກໄວໆ", "중국어 역량을 빨리 업무에 쓰고 싶은 학생"),
            L("能不能把课堂能力用在真实工作里", "Whether classroom ability works in a real job", "ສາມາດນຳທັກສະໃນຫ້ອງຮຽນໄປໃຊ້ໃນວຽກຈິງໄດ້ບໍ່", "교실에서 익힌 역량을 실제 업무에 쓸 수 있는지"),
          ],
          [
            L("继续升学", "Further study", "ຮຽນຕໍ່", "진학"),
            L("想再读更高层次课程的学生", "Students who want to study at a higher level", "ນັກຮຽນທີ່ຢາກຮຽນໃນລະດັບທີ່ສູງຂຶ້ນ", "더 높은 단계의 과정을 원하는 학생"),
            L("所读层次是否被接收方认可", "Whether the receiving institution recognises the level", "ລະດັບທີ່ຮຽນຖືກຍອມຮັບໂດຍຝ່າຍຮັບບໍ່", "진학 대상 기관이 학위 수준을 인정하는지"),
          ],
          [
            L("两者兼顾", "Both", "ທັງສອງຢ່າງ", "병행"),
            L("想先工作、再找机会深造的学生", "Students who want to work first and later look for study opportunities", "ນັກຮຽນທີ່ຢາກເຮັດວຽກກ່ອນ ແລ້ວຊອກໂອກາດຮຽນຕໍ່", "먼저 일하고 이후 학습 기회를 찾으려는 학생"),
            L("时间和精力的安排是否可行", "Whether time and energy can be managed", "ຈັດການເວລາ ແລະ ກຳລັງກາຍໄດ້ບໍ່", "시간과 체력 관리가 가능한지"),
          ],
        ],
      },
      {
        type: "p",
        text: L(
          "这三条不是排队的顺序，也不是只有一条能选。学生读完三年后走哪条，取决于个人目标、家庭条件和当时的机会。",
          "These are not a queue and they are not mutually exclusive. Which path a student takes after three years depends on personal goals, family circumstances and the opportunities available at the time.",
          "ສາມທາງນີ້ບໍ່ແມ່ນລຳດັບຕໍ່ຄິວ ແລະ ບໍ່ໄດ້ເລືອກໄດ້ແຕ່ທາງດຽວ. ການເລືອກຫຼັງຈົບ 3 ປີ ຂຶ້ນກັບເປົ້າໝາຍສ່ວນຕົວ, ສະພາບຄອບຄົວ ແລະ ໂອກາດໃນຂະນະນັ້ນ.",
          "세 갈래는 순서대로 밟는 것이 아니며 상호 배타적이지도 않습니다. 3년 후 어떤 길을 택할지는 개인 목표, 가정 형편, 당시 기회에 따라 달라집니다.",
        ),
      },
      {
        type: "h2",
        text: L(
          "给家长：三条路怎么帮孩子判断",
          "For parents: how to help your child judge the three paths",
          "ສຳລັບພໍ່ແມ່: ຊ່ວຍລູກຕັດສິນ 3 ທາງແນວໃດ",
          "학부모를 위해: 세 갈래를 판단하는 방법",
        ),
      },
      {
        type: "p",
        text: L(
          "第一条路，直接工作。如果孩子想早点把学到的东西用起来，这条路最直接。家长要看的不是“能不能找到工作”这个笼统问题，而是“孩子现在能做什么”——能不能听懂工作里的指令、能不能用中文回应、能不能处理简单的文字材料。这些具体能力，比一张文凭更能说明问题。",
          "First, work. If the child wants to use what they learned early, this is the most direct path. Parents should look past the vague 'can they find a job?' to 'what can they do now?' — follow instructions, respond in Chinese, handle simple written material. These concrete abilities say more than a diploma.",
          "ທາງທຳອິດ ເຮັດວຽກເລີຍ. ຖ້າລູກຢາກນຳສິ່ງທີ່ຮຽນໄປໃຊ້ໄວໆ ນີ້ແມ່ນທາງກົງທີ່ສຸດ. ພໍ່ແມ່ບໍ່ຄວນເບິ່ງຄຳຖາມກວ້າງໆວ່າ 'ຊອກວຽກໄດ້ບໍ່' ແຕ່ຄວນເບິ່ງວ່າ 'ຕອນນີ້ລູກເຮັດຫຍັງໄດ້' — ເຂົ້າໃຈຄຳສັ່ງໃນວຽກ, ຕອບເປັນຈີນ ແລະ ຈັດການເອກະສານງ່າຍໆໄດ້ບໍ່. ທັກສະເຈາະຈົງເຫຼົ່ານີ້ບອກໄດ້ຫຼາຍກວ່າໃບປະກາດ.",
          "첫째, 바로 취업입니다. 배운 것을 빨리 쓰고 싶다면 가장 직접적인 길입니다. 학부모는 '취업이 되나?'라는 막연한 질문보다 '지금 무엇을 할 수 있는가?'를 보아야 합니다. 업무 지시를 알아듣고, 중국어로 답하고, 간단한 서류를 처리할 수 있는지 말입니다. 이러한 구체적 역량이 학위보다 더 많이 말해 줍니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "第二条路，继续升学。三年制高等职业课程（Higher Diploma）是一个学历层次。能不能继续读，取决于接收方的政策，不是学校单方面能承诺的。家长如果考虑这条路，要提前向目标院校问清楚三件事：接不接这个层次、需不需要额外的考试或材料、语言和成绩有什么要求。",
          "Second, further study. The three-year Higher Diploma is a level of qualification. Whether it leads to further study depends on the receiving institution's policy, not on a promise the college can make alone. Parents considering this should ask three questions of the target institution: does it accept this level, are extra exams or documents required, and what language or grade requirements apply?",
          "ທາງທີສອງ ຮຽນຕໍ່. ຫຼັກສູດຊັ້ນສູງ 3 ປີ (Higher Diploma) ເປັນລະດັບວຸດທິການສຶກສາລະດັບໜຶ່ງ. ການຈະຮຽນຕໍ່ໄດ້ຫຼືບໍ່ ຂຶ້ນກັບນະໂຍບາຍຂອງຝ່າຍຮັບ ບໍ່ແມ່ນສິ່ງທີ່ໂຮງຮຽນສັນຍາຝ່າຍດຽວໄດ້. ພໍ່ແມ່ທີ່ພິຈາລະນາທາງນີ້ ຄວນຖາມສະຖາບັນປາຍທາງ 3 ເລື່ອງລ່ວງໜ້າ: ຍອມຮັບລະດັບນີ້ບໍ່, ຕ້ອງສອບເສັງ ຫຼື ເອກະສານເພີ່ມບໍ່ ແລະ ມີຂໍ້ກຳນົດດ້ານພາສາ ຫຼື ຜົນຮຽນແນວໃດ.",
          "둘째, 진학입니다. 3년제 Higher Diploma는 하나의 학위 수준입니다. 진학 가능 여부는 학교가 일방적으로 약속할 수 있는 것이 아니라 받는 기관의 정책에 달려 있습니다. 진학을 고려하는 학부모는 목표 기관에 세 가지를 미리 물어보세요. 이 학위를 인정하는지, 추가 시험이나 서류가 필요한지, 언어·성적 요건이 무엇인지입니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "第三条路，两者兼顾。有些学生想先工作积累经验，之后再找机会读书。这条路的好处是能边做边想清楚自己要什么，难处是时间和精力都要自己安排。家长可以帮孩子评估：工作以后还有没有稳定时间学习、家里能不能支持这段过渡期。",
          "Third, both. Some students want to work first to gain experience and later look for study opportunities. The advantage is working out what you want while doing; the difficulty is organising both time and energy. Parents can help assess whether stable study time will remain after work and whether the family can support the transition.",
          "ທາງທີສາມ ເຮັດທັງສອງ. ນັກຮຽນບາງຄົນຢາກເຮັດວຽກກ່ອນເພື່ອສະສົມປະສົບການ ແລ້ວຊອກໂອກາດຮຽນຕໍ່ພາຍຫຼັງ. ຂໍ້ດີແມ່ນໄດ້ຄິດໃຫ້ຊັດວ່າຢາກໄດ້ຫຍັງໄປພ້ອມກັບການເຮັດວຽກ ຂໍ້ຍາກແມ່ນເວລາ ແລະ ກຳລັງຕ້ອງຈັດການເອງ. ພໍ່ແມ່ຊ່ວຍປະເມີນໄດ້ວ່າ ຫຼັງເຮັດວຽກຍັງມີເວລາຮຽນໝັ້ນຄົງບໍ່ ແລະ ບ້ານສະໜັບສະໜູນໄລຍະປ່ຽນຜ່ານໄດ້ບໍ່.",
          "셋째, 병행입니다. 먼저 일하며 경험을 쌓고 나중에 학습 기회를 찾으려는 학생도 있습니다. 장점은 일하면서 자신이 원하는 것이 무엇인지 알아갈 수 있다는 점이고, 어려움은 시간과 체력을 스스로 배분해야 한다는 점입니다. 학부모는 취업 후에도 안정적인 학습 시간이 있는지, 가정이 전환기를 지원할 수 있는지 함께 평가해 주세요.",
        ),
      },
      {
        type: "h2",
        text: L(
          "给企业：这类毕业生能带来什么",
          "For employers: what these graduates can bring",
          "ສຳລັບທຸລະກິດ: ຜູ້ຈົບກຸ່ມນີ້ນຳຫຍັງມາໄດ້",
          "기업을 위해: 이러한 졸업생의 강점",
        ),
      },
      {
        type: "p",
        text: L(
          "对用人方来说，判断一个三年制商务汉语毕业生，看的是能不能把能力用在岗位上，而不是看学校名声。能带来什么：三年的中文训练（听力、口语、阅读、写作、商务汉语）、企业实习环节的经历、用 AI 完成工作任务的能力。这些能力对应的是具体工作场景——听懂指令、和客户或同事沟通、读懂材料、写清记录。",
          "For employers, judging a three-year business Chinese graduate means looking at whether the ability can be used on the job, not at the college's reputation. What they bring: three years of Chinese training (listening, speaking, reading, writing and Business Chinese), experience of a company internship and the ability to use AI for work tasks. These map to concrete situations — understanding instructions, communicating with clients or colleagues, reading documents and writing clear records.",
          "ສຳລັບຝ່າຍຈ້າງ ການຕັດສິນຜູ້ຈົບຈີນທຸລະກິດ 3 ປີ ຄວນເບິ່ງວ່ານຳທັກສະໄປໃຊ້ໃນຕຳແໜ່ງໄດ້ບໍ່ ບໍ່ແມ່ນເບິ່ງຊື່ສຽງຂອງໂຮງຮຽນ. ສິ່ງທີ່ເຂົານຳມາ: ການຝຶກຈີນ 3 ປີ (ຟັງ, ເວົ້າ, ອ່ານ, ຂຽນ, ພາສາຈີນທຸລະກິດ), ປະສົບການຝຶກງານໃນທຸລະກິດ ແລະ ຄວາມສາມາດໃຊ້ AI ເຮັດວຽກ. ທັກສະເຫຼົ່ານີ້ກົງກັບສະຖານະການວຽກຕົວຈິງ — ເຂົ້າໃຈຄຳສັ່ງ, ສື່ສານກັບລູກຄ້າ ຫຼື ເພື່ອນຮ່ວມງານ, ອ່ານເອກະສານ ແລະ ຂຽນບັນທຶກໃຫ້ຊັດ.",
          "고용주 입장에서 3년제 비즈니스 중국어 졸업생을 판단하는 기준은 학교 명성이 아니라 현장에서 역량을 쓸 수 있는지입니다. 졸업생이 가져오는 것은 3년간의 중국어 훈련(듣기·말하기·읽기·쓰기·비즈니스 중국어), 기업 실습 경험, AI로 업무를 수행하는 능력입니다. 이는 구체적 상황 — 지시 이해, 고객·동료와 소통, 자료 읽기, 명확한 기록 작성 — 에 대응합니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "要怎么验证：企业可以用几个具体动作来判断，而不是只看纸面：让候选人用中文复述一段指令、写一条工作消息、处理一份简单材料、用 AI 完成一个真实任务并说明怎么核查结果。这些动作能直接看出能力，比简历上的描述可靠。",
          "How to verify: employers can use concrete tasks rather than paper credentials — ask the candidate to repeat an instruction in Chinese, write a work message, handle a simple document, complete a real task with AI and explain how they checked the result. These actions show ability directly and are more reliable than a CV description.",
          "ວິທີກວດສອບ: ທຸລະກິດໃຊ້ການປະເມີນຕົວຈິງແທນການເບິ່ງແຕ່ເຈ້ຍ: ໃຫ້ຜູ້ສະໝັກເວົ້າຄຳສັ່ງເປັນຈີນຄືນ, ຂຽນຂໍ້ຄວາມວຽກ, ຈັດການເອກະສານງ່າຍໆ, ໃຊ້ AI ເຮັດວຽກຈິງ ແລ້ວອະທິບາຍວິທີກວດຜົນ. ວິທີນີ້ເຫັນທັກສະໂດຍກົງ ເຊື່ອຖືໄດ້ກວ່າຄຳບັນຍາຍໃນໃບສະໝັກ.",
          "검증 방법: 기업은 서류만 보지 않고 구체적 과제를 줄 수 있습니다. 중국어로 지시를 되말하게 하고, 업무 메시지를 쓰게 하고, 간단한 서류를 처리하게 하고, AI로 실제 과제를 수행한 뒤 결과를 어떻게 확인했는지 설명하게 하세요. 이러한 방식은 역량을 직접 보여 주며 이력서 설명보다 신뢰할 수 있습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "什么不该期待：学校不承诺录用结果，企业也不该把这类毕业生当成“来了就能独立顶岗”的熟手。合理的预期是：有基础、能上手、可培训。",
          "What not to expect: the college promises no hiring outcome, and employers should not treat these graduates as fully independent from day one. A reasonable expectation is: a solid foundation, able to get started and trainable.",
          "ສິ່ງທີ່ບໍ່ຄວນຄາດຫວັງ: ວິທະຍາໄລບໍ່ຮັບປະກັນຜົນການຈ້າງ ແລະ ທຸລະກິດກໍ່ບໍ່ຄວນຖືຜູ້ຈົບກຸ່ມນີ້ເປັນຄົນທີ່ເຂົ້າມາແລ້ວຮັບຜິດຊອບຕຳແໜ່ງໄດ້ເລີຍ. ຄວາມຄາດຫວັງທີ່ສົມເຫດສົມຜົນຄື: ມີພື້ນຖານ, ເລີ່ມວຽກໄດ້ ແລະ ສາມາດຝຶກຕໍ່ໄດ້.",
          "기대하지 말아야 할 것: 학교는 채용 결과를 약속하지 않으며, 기업도 이 졸업생들을 첫날부터 완전히 독립적으로 일하는 숙련자로 보아서는 안 됩니다. 합리적인 기대는 기초가 있고, 업무를 시작할 수 있으며, 추가 교육이 가능하다는 것입니다.",
        ),
      },
      {
        type: "h2",
        text: L("企业实习在其中的位置", "Where the internship fits", "ການຝຶກງານມີບົດບາດແນວໃດ", "인턴십의 역할"),
      },
      {
        type: "p",
        text: L(
          "企业实习是学校三条使命之一，目的是把课堂里练出来的能力放到真实工作现场用一遍。对学生来说，这是从“学”到“用”的过渡；对企业来说，这是提前了解毕业生能力、建立合作联系的机会。实习的具体年级和时长，以校方说明为准。有意向参与的企业，可以直接和学校对接，了解能对口的岗位、时间安排和对接方式。招生咨询：" + phone + "。",
          "The company internship is one of the college's three missions: it puts classroom ability to work in a real setting. For students it is the transition from learning to using; for employers it is a chance to understand graduate ability early and build a working relationship. The year and length follow the college's notice. Interested employers can contact the college directly about suitable roles, timing and how to coordinate. Admissions: " + phone + ".",
          "ການຝຶກງານໃນທຸລະກິດເປັນໜຶ່ງໃນ 3 ພາລະກິດຂອງໂຮງຮຽນ ໂດຍມີຈຸດປະສົງນຳທັກສະທີ່ຝຶກໃນຫ້ອງຮຽນໄປໃຊ້ໃນບ່ອນເຮັດວຽກຈິງ. ສຳລັບນັກຮຽນ ນີ້ແມ່ນການປ່ຽນຈາກ 'ຮຽນ' ໄປ 'ໃຊ້'; ສຳລັບທຸລະກິດ ນີ້ແມ່ນໂອກາດເຂົ້າໃຈທັກສະຂອງຜູ້ຈົບລ່ວງໜ້າ ແລະ ສ້າງສາຍພົວພັນຮ່ວມມື. ປີ ແລະ ໄລຍະເວລາຕາມຄຳອະທິບາຍຂອງໂຮງຮຽນ. ທຸລະກິດທີ່ສົນໃຈຕິດຕໍ່ໂຮງຮຽນໄດ້ໂດຍກົງ ເພື່ອຮູ້ຕຳແໜ່ງທີ່ເໝາະ, ການຈັດເວລາ ແລະ ວິທີປະສານງານ. ປຶກສາການຮັບສະໝັກ: " + phone + ".",
          "기업 실습은 학교 세 가지 사명 중 하나로, 교실에서 익힌 능력을 실제 업무 현장에서 사용하게 합니다. 학생에게는 배움에서 활용으로 넘어가는 단계이고, 기업에게는 졸업생 역량을 미리 파악하고 협력 관계를 맺을 기회입니다. 실습 학년과 기간은 학교 안내를 따릅니다. 참여를 원하는 기업은 학교에 직접 연락해 적합한 직무, 일정, 협조 방식을 확인할 수 있습니다. 입학 문의: " + phone + ".",
        ),
      },
      {
        type: "h2",
        text: L(
          "关于去向，能说什么、不能说什么",
          "What can and cannot be said about destinations",
          "ສິ່ງທີ່ເວົ້າໄດ້ ແລະ ເວົ້າບໍ່ໄດ້ກ່ຽວກັບຈຸດໝາຍຫຼັງຈົບ",
          "졸업 후 진로에 대해 말할 수 있는 것과 없는 것",
        ),
      },
      {
        type: "p",
        text: L(
          "家长和企业都关心毕业生去了哪里。学校目前不公布毕业生去向和收入的具体数字，因为未经核实的数字容易误导判断；学校能确认并说清楚的是课程、企业实习和能力培养方式，家庭可以据此作出判断。",
          "Parents and employers both ask where graduates go. The college does not publish specific figures on graduate destinations or income, because unverified numbers can mislead. What it can confirm is the curriculum, company internships and how skills are developed — enough for families to make their own judgment.",
          "ພໍ່ແມ່ ແລະ ທຸລະກິດລ້ວນສົນໃຈວ່າ 'ຜູ້ຈົບໄປໃສ'. ວິທະຍາໄລຍັງບໍ່ເຜີຍຕົວເລກສະເພາະກ່ຽວກັບຈຸດໝາຍ ຫຼື ລາຍໄດ້ຂອງຜູ້ຈົບ ເພາະຕົວເລກທີ່ບໍ່ໄດ້ກວດສອບອາດເຮັດໃຫ້ເຂົ້າໃຈຜິດ. ສິ່ງທີ່ຢືນຢັນ ແລະ ອະທິບາຍໄດ້ຊັດແມ່ນຫຼັກສູດ, ການຝຶກງານໃນທຸລະກິດ ແລະ ວິທີສ້າງທັກສະ ເຊິ່ງຄອບຄົວສາມາດໃຊ້ຕັດສິນໃຈໄດ້.",
          "학부모와 기업 모두 '졸업생이 어디로 가는가'를 궁금해합니다. 학교는 졸업생의 진로와 소득에 대한 구체적인 수치를 공개하지 않습니다. 확인되지 않은 수치는 오해를 불러일으킬 수 있기 때문입니다. 학교가 확인하여 설명할 수 있는 것은 교육과정, 기업 실습, 역량 개발 방식이며 학부모가 이를 근거로 판단할 수 있습니다.",
        ),
      },
      {
        type: "p",
        text: L(
          "这不是学校藏着不说，而是对家长和企业负责：一个未经核实的数字，比没有数字更有害。",
          "This is not the college withholding information; it is responsibility towards families and employers. An unverified figure is more harmful than no figure at all.",
          "ນີ້ບໍ່ແມ່ນການປິດບັງຂໍ້ມູນ ແຕ່ເປັນຄວາມຮັບຜິດຊອບຕໍ່ພໍ່ແມ່ ແລະ ທຸລະກິດ: ຕົວເລກທີ່ບໍ່ໄດ້ກວດສອບ ອັນຕະລາຍກວ່າການບໍ່ມີຕົວເລກອີກ.",
          "이는 정보를 숨기는 것이 아니라 학부모와 기업에 대한 책임입니다. 확인되지 않은 숫자는 숫자가 없는 것보다 더 해롭습니다.",
        ),
      },
      { type: "note", text: siteNote },
    ],
    faq: [
      {
        q: L("读完三年能直接工作吗？", "Can I go straight to work after three years?", "ຈົບ 3 ປີແລ້ວເຮັດວຽກໄດ້ເລີຍບໍ່?", "3년 후 바로 취업할 수 있나요?"),
        a: L(
          "三条路里包括直接工作，但学校不承诺具体录用结果，能力要靠具体证据判断。",
          "Working is one of the three paths, but the college promises no specific hiring outcome; ability should be judged with concrete evidence.",
          "ໃນ 3 ທາງມີການເຮັດວຽກເລີຍ ແຕ່ວິທະຍາໄລບໍ່ຮັບປະກັນຜົນການຈ້າງ ຕ້ອງຕັດສິນທັກສະດ້ວຍຫຼັກຖານຕົວຈິງ.",
          "세 갈래 중 바로 취업이 포함되지만 학교는 구체적 채용 결과를 약속하지 않습니다. 능력은 구체적 증거로 판단해야 합니다.",
        ),
      },
      {
        q: L("Higher Diploma 能继续升学吗？", "Can a Higher Diploma lead to further study?", "Higher Diploma ຮຽນຕໍ່ໄດ້ບໍ່?", "Higher Diploma로 진학할 수 있나요?"),
        a: L(
          "取决于接收院校的政策，学校不承诺录取，报名前可向目标院校问清楚。",
          "It depends on the receiving institution's policy. The college promises no admission; ask the target institution before enrolling.",
          "ຂຶ້ນກັບນະໂຍບາຍຂອງສະຖາບັນຮັບ ວິທະຍາໄລບໍ່ຮັບປະກັນການຕອບຮັບ ຖາມໃຫ້ຊັດກ່ອນສະໝັກໄດ້.",
          "진학 가능 여부는 받는 기관의 정책에 달려 있습니다. 학교는 합격을 약속하지 않으므로 목표 기관에 미리 확인하세요.",
        ),
      },
      {
        q: L("想先工作再读书，可行吗？", "Can I work first and study later?", "ຢາກເຮັດວຽກກ່ອນຮຽນຕໍ່ ໄດ້ບໍ່?", "먼저 일하고 나중에 공부하는 것이 가능한가요?"),
        a: L(
          "这是“两者兼顾”这条路，可行但要安排好时间和精力。",
          "That is the 'both' path. It is possible but requires careful management of time and energy.",
          "ນີ້ແມ່ນທາງ 'ທັງສອງຢ່າງ' ເຮັດໄດ້ ແຕ່ຕ້ອງຈັດການເວລາ ແລະ ກຳລັງໃຫ້ດີ.",
          "이는 '병행' 경로입니다. 가능하지만 시간과 체력을 잘 관리해야 합니다.",
        ),
      },
      {
        q: L("有企业实习吗？", "Is there a company internship?", "ມີການຝຶກງານໃນທຸລະກິດບໍ່?", "기업 인턴십이 있나요?"),
        a: L("实习是三条使命之一，年级与时长以校方说明为准。", "The internship is one of the three missions; year and duration follow the college's notice.", "ການຝຶກງານເປັນໜຶ່ງໃນ 3 ພາລະກິດ ປີ ແລະ ໄລຍະເວລາຕາມຄຳອະທິບາຍຂອງໂຮງຮຽນ.", "실습은 세 가지 사명 중 하나이며 학년·기간은 학교 안내를 따릅니다."),
      },
      {
        q: L("企业怎么验证毕业生的中文能力？", "How can employers verify a graduate's Chinese ability?", "ທຸລະກິດກວດສອບຄວາມສາມາດຈີນຂອງຜູ້ຈົບແນວໃດ?", "기업은 졸업생의 중국어 역량을 어떻게 검증하나요?"),
        a: L(
          "用具体动作判断：复述指令、写工作消息、处理材料、用 AI 完成任务并说明核查过程。",
          "Use concrete tasks: repeat an instruction, write a work message, handle a document, complete a task with AI and explain the checking process.",
          "ໃຊ້ວິທີຕົວຈິງ: ເວົ້າຄຳສັ່ງຄືນ, ຂຽນຂໍ້ຄວາມວຽກ, ຈັດການເອກະສານ, ໃຊ້ AI ເຮັດວຽກ ແລ້ວອະທິບາຍການກວດສອບ.",
          "구체적 과제로 판단하세요. 지시 되말하기, 업무 메시지 작성, 서류 처리, AI 활용 과제 수행 및 검증 과정 설명입니다.",
        ),
      },
      {
        q: L("企业能直接招到能上手的人吗？", "Can employers hire someone ready to work independently?", "ທຸລະກິດຈ້າງຄົນທີ່ເຮັດວຽກໄດ້ເລີຍໄດ້ບໍ່?", "기업이 바로 업무에 투입할 수 있는 사람을 채용할 수 있나요?"),
        a: L("合理预期是有基础、可培训，不是来了就能独立顶岗。", "A reasonable expectation is a solid foundation and trainability, not immediate independence.", "ຄວາມຄາດຫວັງທີ່ສົມເຫດຄື ມີພື້ນຖານ ແລະ ຝຶກຕໍ່ໄດ້ ບໍ່ແມ່ນເຂົ້າມາແລ້ວຮັບຜິດຊອບເລີຍ.", "합리적 기대는 기초와 교육 가능성입니다. 첫날부터 독립적으로 일하는 것은 아닙니다."),
      },
      {
        q: L("毕业生去了哪里？", "Where do graduates go?", "ຜູ້ຈົບໄປໃສແດ່?", "졸업생은 어디로 가나요?"),
        a: L("学校目前不公布毕业生的具体去向数字，因为未经核实的数字容易误导。", "The college does not currently publish specific figures on graduate destinations, because unverified numbers can mislead.", "ວິທະຍາໄລຍັງບໍ່ເຜີຍຕົວເລກສະເພາະກ່ຽວກັບຈຸດໝາຍຂອງຜູ້ຈົບ ເພາະຕົວເລກທີ່ບໍ່ໄດ້ກວດສອບອາດເຮັດໃຫ້ເຂົ້າໃຈຜິດ.", "학교는 졸업생의 구체적인 진로 수치를 현재 공개하지 않습니다. 확인되지 않은 수치는 오해를 불러일으킬 수 있기 때문입니다."),
      },
      {
        q: L("毕业后的收入水平如何？", "What is the income level after graduation?", "ລາຍໄດ້ຫຼັງຈົບເປັນແນວໃດ?", "졸업 후 소득 수준은 어떤가요?"),
        a: L("不发布薪资数字，避免误导。", "No salary figures are published, to avoid misleading readers.", "ບໍ່ເຜີຍຕົວເລກເງິນເດືອນ ເພື່ອຫຼີກລ່ຽງຄວາມເຂົ້າໃຈຜິດ.", "급여 수치는 오해를 막기 위해 게시하지 않습니다."),
      },
      {
        q: L("中文能力怎么证明？", "How can Chinese ability be demonstrated?", "ສະແດງຄວາມສາມາດຈີນແນວໃດ?", "중국어 역량은 어떻게 입증하나요?"),
        a: L("看具体能力表现，证书、作品和面试都可作为参考。", "Look at demonstrated ability; certificates, work samples and the interview can all serve as references.", "ເບິ່ງການສະແດງທັກສະຕົວຈິງ ໃບຢັ້ງຢືນ, ຜົນງານ ແລະ ການສຳພາດລ້ວນເປັນຂໍ້ອ້າງອີງໄດ້.", "실제 역량을 보세요. 자격증, 작업물, 면접 모두 참고 자료가 될 수 있습니다."),
      },
      {
        q: L("企业怎么和学校对接实习或招聘？", "How can an employer contact the college about internships or hiring?", "ທຸລະກິດຕິດຕໍ່ໂຮງຮຽນເພື່ອຝຶກງານ ຫຼື ຮັບສະໝັກແນວໃດ?", "기업은 인턴십이나 채용을 위해 학교에 어떻게 연락하나요?"),
        a: L("直接联系学校，了解能对口的岗位和对接方式。招生咨询：" + phone + "。", "Contact the college directly to discuss suitable roles and coordination. Admissions: " + phone + ".", "ຕິດຕໍ່ໂຮງຮຽນໂດຍກົງ ເພື່ອຮູ້ຕຳແໜ່ງທີ່ເໝາະ ແລະ ວິທີປະສານງານ. ປຶກສາການຮັບສະໝັກ: " + phone + ".", "학교에 직접 연락해 적합한 직무와 협조 방식을 확인하세요. 입학 문의: " + phone + "."),
      },
    ],
    related: [
      "business-chinese-curriculum",
      "tuition-total-and-instalments",
      "business-chinese-in-laos",
      "etvc-scholarships",
    ],
  },
];
