export interface Specialty {
  slug: string;
  title: string;
  short: string;
  summary: string;
  focus: string;
  approach: string;
  recovery: string;
  risks: string[];
  reference: string;
}
export const specialties: Specialty[] = [
  {
    slug: "head-neck-surgery",
    title: "Head & Neck Surgery",
    short: "Restoring identity. Rebuilding possibility.",
    summary:
      "Reconstruction of the face, head and neck after injury or cancer surgery.",
    focus:
      "Speech, swallowing, facial form and protection of vital structures guide reconstructive planning.",
    approach:
      "Assessment may include imaging and coordination with cancer, dental or facial trauma teams. Local tissue or a microsurgical free flap may be considered according to the defect.",
    recovery:
      "Recovery may involve wound monitoring, nutritional support and speech or swallowing rehabilitation. Follow-up is coordinated with any cancer treatment.",
    risks: [
      "Changes in sensation or facial symmetry",
      "Flap complications and further surgery",
      "Speech or swallowing limitations",
    ],
    reference:
      "https://tmckolkata.com/in/department-of-plastic-reconstructive-microsurgery/",
  },
  {
    slug: "hand-microvascular-surgery",
    title: "Hand & Microvascular Surgery",
    short: "Precision that supports everyday movement.",
    summary:
      "Specialist care for hand injuries, nerves, tendons and microsurgical reconstruction.",
    focus:
      "Preserving useful movement, sensation and tissue blood supply is central to hand reconstruction.",
    approach:
      "An examination assesses circulation, sensation, tendon function and bone stability. Repair, tissue transfer or rehabilitation may be recommended depending on the injury.",
    recovery:
      "Splinting, hand therapy and repeated assessments may be needed. Return of movement and sensation varies with injury severity and nerve involvement.",
    risks: [
      "Stiffness and reduced movement",
      "Incomplete nerve recovery",
      "Loss of blood supply to repaired tissues",
    ],
    reference:
      "https://www.plasticsurgery.org/reconstructive-procedures/hand-surgery",
  },
  {
    slug: "burn-reconstruction",
    title: "Burn Reconstruction",
    short: "Helping movement return after burns.",
    summary:
      "Acute burn assessment and reconstruction of scars, contractures and deformities.",
    focus:
      "Reconstruction aims to improve movement, protect vulnerable skin and address restrictive scarring.",
    approach:
      "Burn depth, affected area and joint movement are assessed. Later reconstruction may use scar release, skin grafts, local flaps or staged tissue expansion.",
    recovery:
      "Scar maturation takes time. Therapy, splints and individualized scar care may continue after wounds heal, with further procedures sometimes needed.",
    risks: [
      "Recurrent tightening or contracture",
      "Graft loss or wound breakdown",
      "Persistent colour and texture differences",
    ],
    reference:
      "https://www.plasticsurgery.org/reconstructive-procedures/scar-revision",
  },
  {
    slug: "diabetic-foot",
    title: "Diabetic Foot Care",
    short: "Thoughtful care for complex wounds.",
    summary:
      "Assessment, infection care and pressure relief for diabetes-related foot wounds.",
    focus:
      "Blood flow, sensation, pressure and infection all affect the ability of a foot wound to heal.",
    approach:
      "Care is coordinated with diabetes, vascular and infection specialists when needed. Wound treatment, removal of unhealthy tissue and pressure reduction are considered individually.",
    recovery:
      "Wounds require close review, appropriate pressure relief and diabetes management. Healing may be delayed when circulation is poor or infection persists.",
    risks: [
      "Persistent or recurrent ulceration",
      "Delayed healing and spreading infection",
      "Further surgery or amputation despite treatment",
    ],
    reference: "https://www.suratdiabeticfootcare.in/diabetic-foot-surgery/",
  },
  {
    slug: "lower-limb-reconstruction",
    title: "Lower Limb Reconstruction",
    short: "Rebuilding the foundations of mobility.",
    summary:
      "Soft-tissue coverage and wound reconstruction after leg injuries and infection.",
    focus:
      "Stable tissue coverage and control of infection can support limb preservation and rehabilitation.",
    approach:
      "Bone stability, blood supply and wound condition are assessed with orthopaedic and other teams. Treatment may be staged and can include debridement, grafting or flap coverage.",
    recovery:
      "Weight-bearing depends on bone and soft-tissue healing. Wound review and physiotherapy are important, and a staged return to activity may be necessary.",
    risks: [
      "Persistent infection or wound breakdown",
      "Flap or graft complications",
      "Limited mobility or need for further reconstruction",
    ],
    reference:
      "https://www.plasticsurgery.org/reconstructive-procedures/microsurgery",
  },
  {
    slug: "general-plastic-surgery",
    title: "General Plastic Surgery",
    short: "Individual care for complex concerns.",
    summary:
      "Scar, nerve, lymphatic and soft-tissue conditions requiring reconstructive evaluation.",
    focus:
      "Treatment is directed toward the effect a condition has on comfort, skin health and function.",
    approach:
      "Examination and selected investigations help distinguish conditions that benefit from observation, rehabilitation, medical management or surgery.",
    recovery:
      "Follow-up depends on the procedure and the underlying condition. Compression, wound care or longer-term rehabilitation may be part of the plan.",
    risks: [
      "Scarring and altered sensation",
      "Recurrence or incomplete improvement",
      "Wound healing problems",
    ],
    reference: "https://www.plasticsurgery.org/reconstructive-procedures",
  },
  {
    slug: "pediatric-plastic-surgery",
    title: "Pediatric Plastic Surgery",
    short: "Care that grows with your child.",
    summary:
      "Reconstructive care for clefts and congenital differences of the hand and ear.",
    focus:
      "Growth, development, communication and family priorities shape the treatment plan.",
    approach:
      "Children may need assessment by several specialists. Surgery, when appropriate, is planned around development and may be performed in stages.",
    recovery:
      "Follow-up can extend through growth. Speech support, hearing assessment or hand therapy may be appropriate depending on the condition.",
    risks: [
      "Need for additional procedures during growth",
      "Scarring or asymmetry",
      "Anaesthetic and wound healing risks",
    ],
    reference:
      "https://www.plasticsurgery.org/reconstructive-procedures/cleft-lip-and-cleft-palate-repair",
  },
  {
    slug: "breast-surgery",
    title: "Breast Surgery",
    short: "Informed choices. Personalised care.",
    summary:
      "Reconstructive and aesthetic assessment for breast shape, size and tissue loss.",
    focus:
      "The plan considers body proportions, symptoms, cancer care where relevant and personal preferences.",
    approach:
      "Assessment includes a medical history and breast examination, with imaging when indicated. Options may involve tissue reshaping, implants or reconstruction using the person’s own tissue.",
    recovery:
      "Activity restrictions, wound checks and support garments may be advised. Implant procedures require discussion of longer-term monitoring and possible future surgery.",
    risks: [
      "Changes in breast or nipple sensation",
      "Asymmetry and visible scars",
      "Implant complications when implants are used",
    ],
    reference:
      "https://www.plasticsurgery.org/reconstructive-procedures/breast-reconstruction",
  },
  {
    slug: "aesthetic-surgery",
    title: "Aesthetic Surgery",
    short: "Considered decisions, realistic expectations.",
    summary:
      "Individualized face and body procedures guided by suitability and informed consent.",
    focus:
      "Aesthetic treatment starts with understanding goals, alternatives and the limits of what a procedure can change.",
    approach:
      "A detailed assessment considers health, anatomy and expectations. Surgical and non-surgical alternatives, including no treatment, should be discussed before a decision.",
    recovery:
      "Swelling and bruising can temporarily affect appearance. Recovery and final settling vary by procedure, health and individual healing.",
    risks: [
      "Asymmetry or dissatisfaction with the result",
      "Scarring, bleeding and infection",
      "Procedure-specific complications and further treatment",
    ],
    reference: "https://www.plasticsurgery.org/cosmetic-procedures",
  },
];
export const serviceBySlug = (slug: string) =>
  specialties.find((s) => s.slug === slug);
