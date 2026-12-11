import { serviceBySlug } from "./services";
export interface Procedure {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  indications: string[];
  potentialBenefits: string[];
  risks: string[];
  recovery: string;
  image: string;
  imageAlt: string;
  searchAliases: string[];
  references: string[];
  confirmedService: boolean;
  reviewStatus: "pending" | "approved";
  kind: "reconstructive" | "aesthetic";
}
// Each entry contains its own condition and treatment purpose. Clinical approval is pending.
const catalog: Record<string, string[][]> = {
  "head-neck-surgery": [
    [
      "Simple facial injury management",
      "Facial cuts and soft-tissue injuries may affect skin, sensation and nearby structures. Assessment guides careful wound repair and follow-up.",
      "facial cuts",
    ],
    [
      "Facial bone fracture management",
      "Broken facial bones may affect bite, eye protection or facial contour. Examination and imaging help determine whether observation or surgical stabilization is appropriate.",
      "broken jaw facial fracture",
    ],
    [
      "Complex facial trauma reconstruction",
      "Severe facial injuries can involve skin, muscle and bone. Staged reconstruction aims to restore protective tissue coverage and support essential functions.",
      "mutilating injury",
    ],
    [
      "Oncoreconstruction",
      "Reconstruction after tumour removal addresses missing tissue in coordination with the cancer team. Options depend on the defect, planned cancer therapy and overall health.",
      "cancer reconstruction",
    ],
    [
      "Local tissue flap reconstruction",
      "A local flap moves nearby tissue with its blood supply to cover a defect. It may offer a suitable match for selected wounds without a distant tissue transfer.",
      "local flap",
    ],
    [
      "Microvascular reconstruction",
      "Free tissue transfer moves tissue from one area of the body to another and reconnects small blood vessels. It is considered for selected complex defects after trauma or cancer surgery.",
      "microsurgery free flap free tissue transfer",
    ],
  ],
  "hand-microvascular-surgery": [
    [
      "Finger replantation",
      "Replantation attempts to restore an amputated digit by repairing injured structures, including blood vessels. Suitability depends on the injury, tissue condition and time to emergency care.",
      "finger cut off reattachment amputated finger",
    ],
    [
      "Lost fingertip reconstruction",
      "Loss of fingertip tissue may expose bone and affect sensation. Dressings, grafts or flap reconstruction are considered according to tissue loss and functional needs.",
      "fingertip injury",
    ],
    [
      "Hand and forearm tendon injuries",
      "Tendons transmit muscle force to move fingers and the wrist. Injured tendons may require repair and supervised hand therapy to regain useful movement.",
      "cut tendon",
    ],
    [
      "Hand and forearm nerve injuries",
      "Nerve injury can cause numbness, weakness or pain. Evaluation determines whether observation, repair or nerve reconstruction may support recovery.",
      "cut nerve numb hand",
    ],
    [
      "Hand fractures",
      "Fractures of the hand can affect alignment and grip. Treatment may involve a splint, fixation and rehabilitation depending on stability and joint involvement.",
      "broken finger hand surgery",
    ],
    [
      "Crush injuries of the hand",
      "Crush injuries may damage several tissues at once. Urgent assessment of blood flow, open wounds, bones and tendons helps guide staged repair.",
      "crushed hand",
    ],
    [
      "Hand infections",
      "Infection in the hand can threaten tendons, joints and tissue viability. Prompt assessment may lead to antibiotics, drainage or removal of unhealthy tissue.",
      "hand abscess",
    ],
    [
      "Congenital hand differences",
      "Hand differences present at birth can affect finger number, separation or movement. Assessment considers function, growth and whether surgery or therapy may help.",
      "congenital hand abnormalities webbed fingers",
    ],
  ],
  "burn-reconstruction": [
    [
      "Acute burn care",
      "Fresh burns need assessment of depth, extent and the areas involved. Significant burns require emergency evaluation; specialist care may include dressings, monitoring and reconstruction.",
      "fresh burn severe burn",
    ],
    [
      "Post-burn scar reconstruction",
      "Burn scars may be thick, tight or uncomfortable. Scar treatment or surgery is selected according to maturity, symptoms and the effect on movement.",
      "burn scars",
    ],
    [
      "Post-burn deformities",
      "Healed burns can alter the position or shape of an affected body part. Reconstruction may use tissue rearrangement, grafts or flaps to address the specific deformity.",
      "burn deformity",
    ],
    [
      "Burn contracture management",
      "A contracture is tightening of scar tissue that limits movement. Release and tissue replacement may be considered alongside splinting and rehabilitation.",
      "tight burn scar",
    ],
  ],
  "diabetic-foot": [
    [
      "Advanced diabetic foot assessment",
      "A diabetic foot evaluation checks skin, wounds, sensation, circulation and pressure points. Findings guide prevention and treatment with the wider diabetes care team.",
      "diabetic wounds diabetic foot care",
    ],
    [
      "Diabetic foot infection management",
      "Infected foot wounds in a person with diabetes need prompt medical assessment. Treatment may include infection control, debridement and evaluation of blood supply.",
      "infected diabetic ulcer",
    ],
    [
      "Surgical offloading procedures",
      "Offloading reduces pressure contributing to a foot ulcer. Selected persistent or recurrent wounds may benefit from surgery after circulation, infection and non-surgical options are assessed.",
      "pressure relief foot ulcer",
    ],
  ],
  "lower-limb-reconstruction": [
    [
      "Major skin loss reconstruction",
      "Extensive skin loss after injury can leave underlying tissues unprotected. Skin grafts or flaps may provide coverage according to the depth and location of the wound.",
      "leg skin loss",
    ],
    [
      "Open fracture soft-tissue reconstruction",
      "Open fractures may leave bone or fixation exposed. Orthopaedic stabilization and reconstructive coverage are coordinated to support wound healing and rehabilitation.",
      "exposed bone leg injury",
    ],
    [
      "Surgical debridement for infections",
      "Debridement removes dead or infected tissue from a wound. It may be one stage of treatment alongside infection control, blood-flow assessment and later wound closure.",
      "infected wound cleaning",
    ],
    [
      "Advanced post-infection wound management",
      "Wounds remaining after infection may need repeated assessment and staged closure. Healthy tissue, blood supply and control of the original infection guide reconstruction.",
      "chronic wound limb salvage",
    ],
  ],
  "general-plastic-surgery": [
    [
      "Vascular malformations",
      "Blood-vessel or lymphatic malformations can affect appearance, comfort or function. Their type and extent guide referral, observation and possible interventional or surgical treatment.",
      "vascular birthmark",
    ],
    [
      "Filarial lymphoedema",
      "Long-standing swelling after lymphatic damage from filarial disease can affect skin health and mobility. Compression and specialist assessment help determine whether surgery has a role.",
      "elephantiasis swollen leg",
    ],
    [
      "Post-cancer lymphoedema",
      "Swelling may follow damage to lymph drainage during cancer treatment. Assessment guides therapy, compression and discussion of selected surgical options.",
      "lymphoedema treatment swelling after cancer",
    ],
    [
      "Surgical scar management",
      "Scar revision changes the position, width or tightness of a scar where appropriate. Surgery replaces one scar with another and cannot make all scars disappear.",
      "scar revision",
    ],
    [
      "Laser scar management",
      "Selected scars may be assessed for laser treatment to address redness, texture or symptoms. Skin type, scar maturity and the risk of pigment change need discussion.",
      "laser scars",
    ],
    [
      "Peripheral nerve problems",
      "Compression or injury of a peripheral nerve may cause altered sensation, weakness or pain. Examination and selected tests help decide whether decompression or reconstruction is suitable.",
      "nerve compression",
    ],
    [
      "Pressure sore treatment",
      "Pressure injuries occur when sustained pressure damages skin and underlying tissue. Care combines pressure relief, nutrition and wound management, with reconstruction for selected wounds.",
      "bed sores pressure ulcers",
    ],
  ],
  "pediatric-plastic-surgery": [
    [
      "Cleft lip repair",
      "A cleft lip is a gap in the upper lip present at birth. Surgical repair is planned within a coordinated cleft care pathway that considers feeding, growth and family needs.",
      "cleft lip and palate repair",
    ],
    [
      "Cleft palate repair",
      "A cleft palate affects the roof of the mouth and may influence feeding, speech and hearing. Repair is coordinated with speech, hearing and pediatric care.",
      "cleft roof of mouth",
    ],
    [
      "Ear reconstruction",
      "An ear difference at birth or tissue loss after injury may be assessed for reconstruction. Options and timing depend on anatomy, growth and the person’s priorities.",
      "microtia ear deformity",
    ],
  ],
  "breast-surgery": [
    [
      "Gynaecomastia surgery",
      "Persistent enlargement of male breast tissue may be assessed after considering health conditions and medication effects. Surgery can involve tissue removal, liposuction or both.",
      "male breast enlargement gynecomastia",
    ],
    [
      "Breast augmentation",
      "Augmentation aims to increase breast volume using implants or selected fat-transfer techniques. Implant lifespan, monitoring and the possible need for further operations require discussion.",
      "breast enlargement",
    ],
    [
      "Breast reduction",
      "Reduction removes and reshapes breast tissue to address excessive size and related symptoms. Scars, changes in sensation and effects on breastfeeding are part of informed consent.",
      "large heavy breasts",
    ],
    [
      "Breast lift",
      "Mastopexy reshapes and lifts breast tissue and repositions the nipple when appropriate. It does not necessarily increase volume and leaves permanent scars.",
      "mastopexy sagging breasts",
    ],
    [
      "Post-cancer breast reconstruction",
      "Breast reconstruction after cancer surgery may use implants, the person’s own tissue or a combination. Timing is coordinated with cancer treatment and personal preferences.",
      "breast reconstruction mastectomy",
    ],
    [
      "Congenital breast anomalies",
      "Breast differences present from development may include asymmetry or underdevelopment. Assessment considers maturity, symptoms and whether reconstruction is appropriate.",
      "unequal breasts",
    ],
  ],
  "aesthetic-surgery": [
    [
      "Liposuction",
      "Liposuction removes selected localized fat deposits to change contour. It is not a treatment for obesity and does not reliably correct loose skin.",
      "fat removal",
    ],
    [
      "Rhinoplasty",
      "Rhinoplasty changes nasal structure for selected appearance or functional concerns. Breathing, facial balance and the limits of structural change are assessed before planning.",
      "nose surgery nose reshaping",
    ],
    [
      "Abdominoplasty",
      "A tummy tuck removes excess abdominal skin and may address abdominal wall laxity. It leaves a scar and is not a substitute for weight management.",
      "tummy tuck",
    ],
    [
      "Hair transplantation",
      "Hair transplantation redistributes suitable donor follicles to areas of hair loss. The cause of hair loss, donor supply and expectations influence suitability.",
      "hair restoration",
    ],
    [
      "Fat grafting",
      "Fat grafting transfers the person’s own fat to add volume or support contour reconstruction. Some transferred fat is absorbed, and further treatment may be needed.",
      "fat transfer",
    ],
    [
      "Post-weight-loss reconstruction",
      "After substantial weight loss, excess skin can cause discomfort or affect mobility. Body contouring is considered after weight stability and nutritional assessment.",
      "body lift excess skin weight loss",
    ],
    [
      "Cosmetic eyelid surgery",
      "Blepharoplasty addresses selected excess eyelid skin or tissue. Eye health, dry-eye symptoms and eyelid function are assessed before recommending surgery.",
      "blepharoplasty drooping eyelids",
    ],
    [
      "Arm contouring",
      "Brachioplasty removes selected excess skin and tissue from the upper arm. The trade-off between contour change and a permanent scar needs careful discussion.",
      "brachioplasty arm lift",
    ],
    [
      "Botulinum toxin injections",
      "Botulinum toxin temporarily reduces activity in selected muscles. Suitability, product choice, repeat treatment and risks such as temporary weakness need clinical assessment.",
      "botox wrinkle injections",
    ],
    [
      "Facial implants",
      "Facial implants change selected contours such as the chin or cheek. Anatomy, bite, implant risks and alternatives are discussed before choosing treatment.",
      "chin cheek implant",
    ],
  ],
};
const educational: [string, string, string][] = [
  [
    "breast-surgery",
    "Breast implant removal",
    "Removal of an implant may be considered for complications or personal preference. Implant assessment and discussion of contour changes are essential.",
  ],
  [
    "pediatric-plastic-surgery",
    "Congenital anomalies",
    "Differences present at birth can involve many tissues. Evaluation considers development and function, with referral to the appropriate specialist team.",
  ],
  [
    "pediatric-plastic-surgery",
    "Craniosynostosis surgery",
    "Early fusion of skull sutures can affect skull growth. Assessment and treatment belong within a specialist craniofacial and neurosurgical service.",
  ],
  [
    "general-plastic-surgery",
    "Gender-affirming surgical procedures",
    "Gender-affirming care involves individualized goals, informed consent and a coordinated specialist assessment. Available procedures and referral pathways require confirmation.",
  ],
  [
    "pediatric-plastic-surgery",
    "Giant congenital nevi removal",
    "Large pigmented birthmarks may need monitoring and specialist assessment. Excision or staged reconstruction is considered according to location, symptoms and clinical risk.",
  ],
  [
    "general-plastic-surgery",
    "Migraine surgery",
    "Surgical treatment for selected migraine presentations requires specialist diagnostic assessment. It is not suitable for all headache disorders and alternatives must be considered.",
  ],
  [
    "head-neck-surgery",
    "Orthognathic surgery",
    "Jaw repositioning may be considered for selected bite and jaw alignment differences. Planning requires a maxillofacial team and often orthodontic care.",
  ],
  [
    "aesthetic-surgery",
    "Panniculectomy",
    "Removal of an overhanging abdominal skin apron may address irritation and hygiene difficulties. It differs from a full tummy tuck and requires medical suitability assessment.",
  ],
  [
    "head-neck-surgery",
    "Septoplasty",
    "Septoplasty addresses a deviated nasal septum in selected people with nasal obstruction. An ENT assessment evaluates causes of breathing difficulty and alternatives.",
  ],
  [
    "general-plastic-surgery",
    "Skin cancer removal and reconstruction",
    "Suspected skin cancer needs diagnosis and appropriate removal. Reconstruction is planned around cancer clearance, tissue loss and preservation of nearby function.",
  ],
  [
    "general-plastic-surgery",
    "Tissue expansion",
    "A tissue expander gradually stretches nearby skin for selected reconstructions. It requires staged treatment and carries risks such as infection or exposure.",
  ],
];
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const procedureReferences: Record<string, string> = {
  "breast-implant-removal":
    "https://www.plasticsurgery.org/cosmetic-procedures/breast-implant-removal",
  "congenital-anomalies":
    "https://www.plasticsurgery.org/reconstructive-procedures/congenital-anomalies",
  "craniosynostosis-surgery":
    "https://www.plasticsurgery.org/reconstructive-procedures/craniosynostosis-surgery",
  "gender-affirming-surgical-procedures":
    "https://www.plasticsurgery.org/reconstructive-procedures/gender-surgeries",
  "giant-congenital-nevi-removal":
    "https://www.plasticsurgery.org/reconstructive-procedures/giant-nevi-removal",
  "migraine-surgery":
    "https://www.plasticsurgery.org/reconstructive-procedures/migraine-surgery",
  "orthognathic-surgery":
    "https://www.plasticsurgery.org/reconstructive-procedures/orthognathic-surgery",
  panniculectomy:
    "https://www.plasticsurgery.org/reconstructive-procedures/panniculectomy",
  septoplasty:
    "https://www.plasticsurgery.org/reconstructive-procedures/septoplasty",
  "skin-cancer-removal-and-reconstruction":
    "https://www.plasticsurgery.org/reconstructive-procedures/skin-cancer-removal",
  "tissue-expansion":
    "https://www.plasticsurgery.org/reconstructive-procedures/tissue-expansion",
};
function create(
  category: string,
  title: string,
  summary: string,
  aliases = "",
  confirmed = true,
): Procedure {
  const s = serviceBySlug(category)!;
  return {
    id: slugify(title),
    slug: slugify(title),
    title,
    category,
    summary,
    overview: `${summary} ${s.focus}`,
    indications: [
      summary.split(". ")[0] +
        (summary.split(". ")[0].endsWith(".") ? "" : "."),
      "An examination is needed to establish the diagnosis and whether treatment is suitable.",
    ],
    potentialBenefits: [
      s.focus,
      "The expected benefit must be weighed against alternatives and the risks for the individual.",
    ],
    risks: [
      "Bleeding, infection, anaesthetic complications and delayed healing",
      ...s.risks,
    ],
    recovery: s.recovery,
    image: `/images/services/${category}.svg`,
    imageAlt: `Non-graphic educational illustration for ${s.title.toLowerCase()}`,
    searchAliases: aliases.split(" ").filter(Boolean),
    references: [procedureReferences[slugify(title)] || s.reference],
    confirmedService: confirmed,
    reviewStatus: "pending",
    kind:
      ["aesthetic-surgery"].includes(category) ||
      /augmentation|lift|Gynaecomastia/.test(title)
        ? "aesthetic"
        : "reconstructive",
  };
}
export const procedures: Procedure[] = [
  ...Object.entries(catalog).flatMap(([category, entries]) =>
    entries.map(([title, summary, aliases]) =>
      create(category, title, summary, aliases),
    ),
  ),
  ...educational.map(([category, title, summary]) =>
    create(category, title, summary, "", false),
  ),
];
export const procedurePath = (p: Procedure) =>
  `/services/${p.category}/${p.slug}`;
export const categoryProcedures = (slug: string) =>
  procedures.filter(
    (p) =>
      p.category === slug ||
      (slug === "pediatric-plastic-surgery" &&
        p.slug === "congenital-hand-differences"),
  );
