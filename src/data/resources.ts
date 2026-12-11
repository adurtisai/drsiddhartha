export interface Resource {
  slug: string;
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
  references: string[];
  reviewStatus: "pending";
}
const reconstructive =
  "https://www.plasticsurgery.org/reconstructive-procedures";
const microsurgery = reconstructive + "/microsurgery";
const entries: [string, string, string, string, string][] = [
  [
    "What is plastic and reconstructive surgery?",
    "Plastic surgery encompasses restoration of tissue and function as well as selected changes in appearance.",
    "Reconstruction may follow an injury, cancer surgery, burns or a difference present at birth. Tissue can be repaired directly, covered with a graft or reconstructed using a flap that brings its own blood supply. The choice depends on the tissues involved and the purpose of treatment.",
    "Ask which functional goals are realistic, whether surgery is necessary and what alternatives are available. Observation, rehabilitation and wound care may sometimes be more suitable. Scars, further surgery and the impact of taking tissue from another area should be discussed.",
    reconstructive,
  ],
  [
    "Understanding microvascular surgery",
    "Microvascular surgery connects very small blood vessels to support selected complex reconstructions.",
    "Using magnification, a surgeon can reconnect blood vessels when moving tissue to a new area. These techniques can provide coverage after major trauma or cancer removal and may be used in replantation. Not every wound requires microsurgery; a simpler option may be appropriate.",
    "Ask why a microvascular option is being considered and how the donor area may be affected. After surgery, tissue circulation needs close monitoring. Loss of blood supply, further operations and incomplete restoration of function remain possible.",
    microsurgery,
  ],
  [
    "What is free tissue transfer?",
    "Free tissue transfer moves tissue from one part of the body to reconstruct another area.",
    "Skin, fat, muscle or bone may be transferred according to what is missing. Blood vessels are reconnected at the recipient site. The team weighs the needs of the wound against the effect on the donor area and the person’s general ability to tolerate surgery.",
    "A free flap does not guarantee normal function or appearance. Monitoring, wound care and rehabilitation are part of treatment. Ask about donor-site symptoms, the risk of flap failure, whether further surgery could be needed and how the plan fits other care.",
    microsurgery,
  ],
  [
    "Understanding finger replantation",
    "Replantation is an emergency procedure that may reconnect an amputated finger in selected cases.",
    "The decision considers which digit is injured, how the injury occurred, the tissue condition and time without blood flow. Repair may involve bone, tendons, vessels and nerves. Reattachment does not always restore normal sensation or movement, and survival cannot be guaranteed.",
    "Go immediately to an emergency department after an amputation or a severe hand injury. Do not rely on a website enquiry. The emergency team can arrange specialist assessment and provide appropriate advice. Surviving digits may still require prolonged rehabilitation.",
    reconstructive + "/hand-surgery",
  ],
  [
    "Diabetic foot care and prevention",
    "Diabetes can affect sensation, circulation and the ability of foot wounds to heal.",
    "A wound may be more serious than it feels when sensation is reduced. Clinical assessment looks for infection, poor blood flow, pressure and other barriers to healing. Treatment can include specialist wound care, pressure relief, diabetes management and selected surgery.",
    "Discuss footwear, regular foot checks and a prevention plan with the diabetes team. Seek prompt assessment for a new wound. Rapidly spreading redness, fever, blackening skin or feeling acutely unwell requires urgent medical attention. Do not attempt to remove tissue yourself.",
    "https://www.suratdiabeticfootcare.in/diabetic-foot-surgery/",
  ],
  [
    "Understanding post-burn scars",
    "Burn scars can change skin texture, cause discomfort and restrict movement.",
    "Scar tissue changes as it matures. A scar across a joint can tighten and reduce movement; this is called a contracture. Assessment considers symptoms, scar maturity, the skin around it and how movement is affected. Treatment is individualized and may be staged.",
    "Therapy, splinting and clinician-directed scar care may be recommended. Selected scars may be considered for revision, release, grafts or flaps. Surgery creates new scars and tightening can return. Ask about aftercare and the possibility of further treatment.",
    reconstructive + "/scar-revision",
  ],
  [
    "Reconstructive surgery after cancer",
    "Reconstruction can address tissue defects after tumour removal while supporting the wider cancer treatment plan.",
    "The priority is appropriate cancer treatment. Reconstructive planning considers the defect, nearby structures and whether radiotherapy or other treatment is planned. Local flaps, free tissue transfer or other options may be considered with the cancer team.",
    "Ask whether reconstruction is immediate or delayed and how it may affect speech, swallowing, mobility or other relevant functions. Wound healing can affect the timing of further care. Rehabilitation, surveillance and specialist follow-up remain important after reconstruction.",
    "https://tmckolkata.com/in/department-of-plastic-reconstructive-microsurgery/",
  ],
  [
    "Understanding cleft lip and palate",
    "Cleft lip and palate are differences present at birth that can affect feeding, speech, hearing and facial development.",
    "A cleft team may include a plastic surgeon, pediatrician, speech therapist, hearing specialist and dental professionals. Treatment is planned around development and the individual child. Lip and palate repair address different needs and are not necessarily performed together.",
    "Ask about feeding support, assessment of hearing and the expected sequence of care. Further treatment may be needed as the child grows. No single operation guarantees normal speech or eliminates the need for developmental follow-up.",
    reconstructive + "/cleft-lip-and-cleft-palate-repair",
  ],
  [
    "Preparing for a plastic surgery consultation",
    "A useful consultation begins with your goals, medical history and questions.",
    "Bring relevant reports, a medication and allergy list, and any referral information. Tell the team about previous operations, smoking or nicotine use and medical conditions. Do not stop prescribed medicines without advice from the treating clinician.",
    "Ask about alternatives, expected benefits, risks, scars, recovery support and follow-up. Check the planned hospital, costs and any insurance pre-authorization directly. You can take time to consider your options. A consultation does not commit you to surgery.",
    reconstructive,
  ],
  [
    "What to expect during surgical recovery",
    "Recovery is a process shaped by the operation, your health and the original condition.",
    "The treating team provides individualized advice on wound care, medicines, activity and follow-up. Some procedures require splints, compression or physiotherapy. Arrange practical help and discuss work and travel plans before treatment rather than relying on general timelines.",
    "Ask whom to contact if something changes. New severe pain, breathing difficulty, uncontrolled bleeding, rapidly spreading redness or feeling very unwell needs prompt medical assessment. Follow the discharge advice provided by your team; online information cannot replace it.",
    reconstructive,
  ],
  [
    "Reconstructive surgery versus cosmetic surgery",
    "Reconstructive and aesthetic procedures overlap in techniques but may have different primary goals.",
    "Reconstructive care usually addresses tissue loss, a congenital difference or impaired function. Aesthetic treatment focuses on selected changes in appearance. Some operations address both function and appearance, so the purpose must be discussed individually.",
    "Both require assessment, realistic expectations and informed consent. Neither offers a guaranteed result. Ask about non-surgical options and the consequences of choosing no treatment. Insurance coverage depends on the actual indication, policy and insurer, not simply the name of an operation.",
    reconstructive,
  ],
  [
    "Understanding scar management",
    "A scar is part of wound healing, and its appearance and symptoms can change over time.",
    "Treatment depends on scar type, maturity, location and the effect on comfort or movement. A raised scar differs from a widened or contracted scar. Options may include clinician-directed non-surgical care, selected laser treatment or surgical revision.",
    "Scar revision cannot erase every scar. Changes in pigmentation, recurrence or a new noticeable scar are possible. Ask about realistic improvement and follow-up before choosing treatment. A new, changing or non-healing skin lesion should be assessed rather than assumed to be a scar.",
    reconstructive + "/scar-revision",
  ],
];
export const resources: Resource[] = entries.map(
  ([title, intro, understanding, planning, reference]) => ({
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, ""),
    title,
    intro,
    sections: [
      { title: "Understanding the topic", text: understanding },
      { title: "What to discuss with your care team", text: planning },
      {
        title: "An individual plan matters",
        text: "The appropriate approach depends on an examination, the diagnosis and your wider medical needs. Discuss expected benefits, limitations and follow-up with a qualified clinician. This article is general education and has not yet been approved by Dr. Siddhartha.",
      },
    ],
    references: [reference],
    reviewStatus: "pending",
  }),
);
