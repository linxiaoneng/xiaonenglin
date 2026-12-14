(()=>{ 
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const translations={
"GUANGZHOU, CHINA · INTERNATIONAL PATIENT SUPPORT":"中国广州 · 国际患者就医协调支持",
"YOUR NEXT STEP":"下一步",
"Clear information, closer support":"信息更清晰，支持更贴近",
"A little more clarity at every step.":"让每一步都更清楚一点。",
"INDEPENDENT · PRACTICAL · HUMAN":"独立 · 务实 · 以人为本",
"OUR FIRST CITY":"我们的首个服务城市",
"OUR SERVICE PRINCIPLES":"我们的服务原则",
"Helpful, without overstepping.":"提供帮助，但不越界。",
"Clear about what we do, transparent about what we do not do, and careful with the information you share.":"清楚说明我们的服务范围，不越界，并谨慎对待您提供的信息。",
"Practical local coordination":"务实的本地协调",
"Clear scope before service begins":"服务开始前明确范围",
"Respect for your privacy":"尊重您的隐私",
"Medical decisions stay with licensed professionals":"医疗决定由持牌专业人员作出",
"Clarity, care and practical coordination.":"清晰、关怀与务实协调。",
"We focus on the practical details around a hospital visit — helping you understand processes, prepare questions and coordinate agreed support. We do not make medical decisions.":"我们专注于就医过程中的实际事务，帮助您了解流程、准备问题并协调约定的支持服务。我们不作出医疗决定。",
"MORE ABOUT US →":"了解更多 →",
"EXPLORE SERVICE →":"了解服务 →",
"SEE THE FULL PROCESS →":"查看完整流程 →",
"EXPLORE HOSPITAL INFORMATION →":"查看医院信息 →",
"Have a question about your visit?":"对就医安排有疑问？",
"Tell us what practical support you are looking for. We will review your request and get back to you.":"告诉我们您需要哪些实际支持。我们会查看您的需求并回复。",
"OUR FIRST CITY":"我们的首个服务城市",
"Guangzhou, China.":"中国广州。",
"We are starting in Guangzhou and will publish hospital information only when it can be checked against official public sources. Any listed information is for reference and does not imply a hospital partnership.":"我们从广州开始，仅在依据官方公开资料核实后发布医院信息。所列信息仅供参考，不代表存在医院合作关系。",
"GUIDES & INSIGHTS":"指南与实用信息",
"Understand the process before you arrive.":"出发前，先了解就医流程。",
"Practical, general information to help international visitors prepare for a hospital visit in China.":"帮助国际访客为在中国就医做好准备的实用信息。",
"Clear information. Thoughtful coordination.":"信息清晰 · 用心协调",
"HOME":"首页","SERVICES":"服务项目","HOW IT WORKS":"服务流程","HOSPITALS":"医院信息","GUIDES":"就医指南","ABOUT US":"关于我们","ABOUT":"关于我们",
"REQUEST ASSISTANCE ↗":"请求协助 ↗","OUR SERVICES":"我们的服务","Practical support around your hospital visit.":"围绕就医过程，提供实际支持。",
"Non-medical coordination services for international visitors in Guangzhou.":"为在广州就医的国际访客提供非医疗协调服务。",
"Pre-Arrival Coordination":"行前协调","Hospital Visit Support":"到院事务支持","Post-Visit Coordination":"离院后协调",
"What this means":"服务说明","We help you understand publicly available processes. Appointment availability and acceptance remain with the hospital.":"我们帮助您了解公开的就医流程。预约是否成功及是否接诊，均由医院决定。",
"We do not provide clinical interpretation, medical advice or make decisions on your behalf.":"我们不提供临床医疗翻译、医疗建议，也不代替您作出医疗决定。",
"Medical follow-up and treatment decisions remain with your healthcare professionals.":"后续医疗安排及治疗决定由您的医疗专业人员负责。",
"Medical expenses are paid directly to the healthcare institution. Our fees, if any, relate only to the separately agreed non-medical coordination scope.":"医疗费用由客户直接向医疗机构支付。我们的费用（如有）仅针对双方另行约定的非医疗协调服务。",
"A SIMPLE, CLEAR PROCESS":"简单清晰的服务流程","One step at a time.":"一步一步，安排清楚。",
"Every request starts with a conversation. We clarify the practical support you need before anything is agreed.":"每项服务都从沟通开始。在确认服务前，我们会先了解您需要的实际支持。",
"Tell us":"提交需求","Share your general request and preferred contact details.":"告诉我们您的基本需求和联系方式。",
"Clarify":"沟通确认","Discuss scope, timing and practical requirements.":"沟通服务范围、时间和实际安排。",
"Agree":"确认方案","Receive a written service outline and quotation.":"收到书面服务说明和报价。",
"Prepare":"行前准备","We coordinate the agreed non-medical arrangements.":"我们协调双方约定的非医疗事务。",
"Follow through":"后续跟进","We help with agreed practical matters after the visit.":"就诊后按约定协助处理相关实际事务。",
"GUANGZHOU · PUBLIC INFORMATION":"广州 · 公开信息","Hospital information, carefully checked.":"审慎核实的医院信息。",
"We are preparing a directory based on official public sources. No hospital partnership or endorsement is implied.":"我们正在依据官方公开资料整理医院信息目录。信息展示不代表存在医院合作或背书关系。",
"Directory in preparation":"目录正在整理中","Verified hospital profiles, official contact channels and source-check dates will be added after review. For current information, please consult the hospital's official website or contact the hospital directly.":"经核实的医院简介、官方联系渠道及资料核查日期将在审核后发布。最新信息请以医院官方网站或直接咨询医院为准。",
"GUIDES & INSIGHTS":"指南与实用信息","Understand the process before you arrive.":"出发前，先了解就医流程。",
"General practical information for international visitors planning a hospital visit in China.":"为计划在中国就医的国际访客提供一般实用信息。",
"Can Foreigners Visit Public Hospitals in China?":"外国人可以在中国公立医院就诊吗？","Access requirements and registration procedures may vary. Check the hospital's official information before travelling.":"就诊要求和挂号流程可能因医院而异。出行前请查阅医院官方信息。",
"How to Make a Hospital Appointment in China":"如何在中国预约医院？","Learn the official appointment channels and confirm identity-document requirements with the hospital.":"了解官方预约渠道，并向医院确认所需身份证明文件。",
"What to Prepare Before Your Hospital Visit":"就诊前需要准备什么？","Prepare identification, contact details, relevant documents and a list of questions for your healthcare professional.":"准备好身份证明、联系方式、相关文件，以及想向医疗专业人员咨询的问题。",
"ABOUT CAREPATH CHINA":"关于 CarePath China","Practical support, with people at the centre.":"以人为本的务实支持。",
"We are building a local coordination service to help international visitors navigate practical arrangements around hospital visits in Guangzhou.":"我们正在广州建立本地协调服务，帮助国际访客处理就医过程中的实际事务。",
"Our purpose":"我们的初衷","Healthcare systems can feel unfamiliar when you are far from home. CarePath China focuses on the practical, non-medical parts of the journey: public information, administrative processes and agreed local support.":"身处异国时，医疗体系可能让人感到陌生。CarePath China 专注于就医过程中的非医疗事务：公开信息、行政流程及双方约定的本地支持。",
"Our principles":"我们的原则","Clarity and transparency":"清晰透明","Respect and privacy":"尊重隐私","Medical decisions stay with licensed professionals":"医疗决定由持牌专业人员作出",
"Starting in Guangzhou.":"从广州开始。","Our first stage focuses on building a reliable local coordination process. Personnel and partner arrangements will be described only when confirmed.":"第一阶段将重点建立可靠的本地协调流程。人员及合作安排仅在确认后对外介绍。",
"REQUEST ASSISTANCE":"请求协助","Tell us what practical support you need.":"告诉我们您需要哪些实际支持。",
"Share only general details. Do not send medical records, diagnoses, passport numbers or test reports.":"请仅提供一般情况。请勿发送病历、诊断信息、护照号码或检查报告。",
"Start with a conversation.":"从沟通开始。","The form below is a visual prototype only. It does not transmit or store information.":"以下表单仅为页面演示，不会传输或存储信息。",
"Do not submit sensitive personal or medical information.":"请勿提交敏感个人或医疗信息。","General enquiry":"一般咨询","Name":"姓名","Your name":"您的称呼","Email":"电子邮箱","Email address":"电子邮箱地址","What support are you looking for?":"您需要哪类支持？","Pre-arrival coordination":"行前协调","Hospital visit support":"到院事务支持","Post-visit coordination":"离院后协调","General question":"一般问题","General message":"留言（请勿填写敏感信息）","Please describe your general request only":"请仅描述一般需求","SUBMIT ENQUIRY":"提交咨询",
"FREQUENTLY ASKED QUESTIONS":"常见问题","Questions, answered clearly.":"清晰解答常见问题。",
"Are you a hospital or medical provider?":"你们是医院或医疗服务机构吗？","No. We provide non-medical coordination support only.":"不是。我们仅提供非医疗性质的协调支持。",
"Can you recommend a doctor or treatment?":"你们可以推荐医生或治疗方案吗？","No. We do not assess medical conditions, recommend treatment or make medical decisions.":"不能。我们不评估病情、不推荐治疗方案，也不作出医疗决定。",
"Can you guarantee a hospital appointment?":"你们能保证预约成功吗？","No. Appointment availability and acceptance are determined by the hospital.":"不能。预约是否有号及是否接诊由医院决定。",
"How are fees charged?":"服务费用如何收取？","Our quotation covers the agreed non-medical coordination service. Medical expenses are paid directly to the healthcare institution.":"报价仅涵盖双方约定的非医疗协调服务。医疗费用由客户直接支付给医疗机构。",
"Do you have official hospital partnerships?":"你们与医院有正式合作吗？","We will only describe a formal partnership if confirmed in writing and approved for public disclosure.":"只有在书面确认并获准公开后，我们才会介绍正式合作关系。",
"CarePath China · Non-medical patient coordination support · Guangzhou, China":"CarePath China · 非医疗就医协调支持 · 中国广州",
"EXPLORE":"探索","COMPANY":"关于我们","IMPORTANT":"重要信息","Privacy":"隐私声明","Terms":"服务条款","Disclaimer":"免责声明","Contact":"联系我们","FAQ":"常见问题",
"BACK TO HOME":"返回首页","Privacy Notice":"隐私声明","Website Terms":"网站条款","Non-Medical Service Disclaimer":"非医疗服务免责声明",
"LEGAL INFORMATION · DRAFT":"法律信息 · 草案","IMPORTANT INFORMATION":"重要信息"
};
let lang=localStorage.getItem('carepath-language')||'en';
function apply(){
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 all('[data-en][data-zh]').forEach(e=>{e.textContent=e.getAttribute('data-'+lang)});
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;while(node=walker.nextNode()){const raw=node.nodeValue,trim=raw.trim();if(translations[trim])node.nodeValue=raw.replace(trim,lang==='zh'?translations[trim]:trim);}
 all('input[placeholder],textarea[placeholder]').forEach(e=>{const v=e.getAttribute('placeholder');if(lang==='zh'&&translations[v])e.setAttribute('placeholder',translations[v]);else if(lang==='en'){const entry=Object.entries(translations).find(([k,val])=>val===v);if(entry)e.setAttribute('placeholder',entry[0]);}});
 const b=$('#language-toggle');if(b){b.textContent=lang==='en'?'中文':'English';b.setAttribute('aria-label',lang==='en'?'切换到中文':'Switch to English');}
}
const b=$('#language-toggle');if(b)b.addEventListener('click',()=>{lang=lang==='en'?'zh':'en';localStorage.setItem('carepath-language',lang);location.reload()});
const m=$('#menu-toggle'),n=$('#primary-nav');if(m&&n)m.onclick=()=>{n.classList.toggle('open');m.setAttribute('aria-expanded',n.classList.contains('open')?'true':'false')};
const y=$('#year');if(y)y.textContent=new Date().getFullYear();apply();
})();