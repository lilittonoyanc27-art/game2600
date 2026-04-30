export interface PuzzleQuestion {
  id: number;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  translation: string;
}

export const THEORY_INDEFINITES = [
  {
    title: "1. Անորոշ դերանուններ (Palabras Indefinidas)",
    description: "Երբ խոսում ենք անհայտ առարկաների կամ մարդկանց մասին.",
    subrules: [
      "Algo (Ինչ-որ բան) — Երբ չգիտենք, թե կոնկրետ ինչ է (անհայտ առարկա):",
      "Alguien (Ինչ-որ մեկը) — Օգտագործվում է միայն մարդկանց համար:",
      "Algún / Alguno / Alguna — Որևէ մեկը / Ինչ-որ մի: Փոխվում են ըստ սեռի:",
      "Algún դրվում է արական սեռի եզակի գոյականից առաջ (Algún libro):"
    ]
  },
  {
    title: "2. Ժխտական բառեր (Palabras Negativas)",
    description: "Իսպաներենի հիմնական ժխտական ձևերը.",
    subrules: [
      "No — Ոչ / Չ (ամենահիմնական ժխտումը):",
      "Nada — Ոչինչ (վերաբերում է առարկաներին):",
      "Nadie — Ոչ ոք (վերաբերում է մարդկանց):",
      "Ninguno / Ninguna / Ningunos / Ningunas — Ոչ մի / Ոչ մեկը (փոխվում է ըստ սեռի):",
      "Ningún — Գոյականից առաջ դառնում է Ningún (Ningún amigo):",
      "Nunca / Jamás — Երբեք (Jamás-ը ավելի ուժեղ ձև է):"
    ]
  },
  {
    title: "Կարևոր կանոններ",
    description: "Հիշեք այս նրբությունները.",
    subrules: [
      "1. Algo/Alguien և Nada/Nadie — երբեք չեն փոխվում (չունեն սեռ):",
      "2. Alguno/Ninguno — միշտ փոխվում են ըստ գոյականի սեռի և թվի:",
      "3. Կրկնակի ժխտում. Իսպաներենում կարելի է ասել 'No veo a nadie' (Ոչ ոքի չեմ տեսնում):"
    ]
  }
];

export const PUZZLE_QUESTIONS: PuzzleQuestion[] = [
  {
    id: 1,
    text: "No hay _______ en la caja. Está vacía.",
    options: ["nadie", "nada", "algo"],
    correct: 1,
    translation: "Տուփի մեջ ոչինչ չկա: Այն դատարկ է:",
    explanation: "Առարկաների ժխտման համար օգտագործում ենք 'nada':"
  },
  {
    id: 2,
    text: "¿Hay _______ en la oficina?",
    options: ["nada", "alguien", "nadie"],
    correct: 1,
    translation: "Գրասենյակում ինչ-որ մեկը կա՞:",
    explanation: "Մարդկանց մասին հարցնելիս՝ 'alguien':"
  },
  {
    id: 3,
    text: "No tengo _______ amigo en esta ciudad.",
    options: ["algún", "ninguno", "ningún"],
    correct: 2,
    translation: "Այս քաղաքում ոչ մի ընկեր չունեմ:",
    explanation: "Արական սեռի եզակի գոյականից առաջ՝ 'ningún':"
  },
  {
    id: 4,
    text: "_______ de mis amigos habla español.",
    options: ["Ninguno", "Ninguna", "Nadie"],
    correct: 0,
    translation: "Իմ ընկերներից ոչ մեկը չի խոսում իսպաներեն:",
    explanation: "Արական սեռի խմբից 'ոչ մեկը' = 'ninguno':"
  },
  {
    id: 5,
    text: "No veo _______ aquí abajo.",
    options: ["alguien", "nada", "nadie"],
    correct: 1,
    translation: "Այստեղ ներքևում ոչինչ չեմ տեսնում:",
    explanation: "Առարկաների ժխտում (ոչինչ) = 'nada':"
  },
  {
    id: 6,
    text: "Yo _______ como carne porque soy vegetariano.",
    options: ["nadie", "nunca", "algo"],
    correct: 1,
    translation: "Ես երբեք միս չեմ ուտում, որովհետև բուսակեր եմ:",
    explanation: "'Երբեք' = 'nunca':"
  },
  {
    id: 7,
    text: "¿Quieres _______ de comer?",
    options: ["algo", "nada", "nadie"],
    correct: 0,
    translation: "Ուտելու ինչ-որ բան ուզու՞մ ես:",
    explanation: "Ինչ-որ բան = 'algo':"
  },
  {
    id: 8,
    text: "No hay _______ en la calle a esta hora.",
    options: ["alguien", "nadie", "nada"],
    correct: 1,
    translation: "Այս ժամին փողոցում ոչ ոք չկա:",
    explanation: "Մարդկանց ժխտում = 'nadie':"
  },
  {
    id: 9,
    text: "No tengo _______ ganas de salir.",
    options: ["ningún", "ningunas", "ninguna"],
    correct: 1,
    translation: "Դուրս գալու ոչ մի ցանկություն չունեմ (ganas-ը հոգնակի է):",
    explanation: "'Ganas'-ը իգական հոգնակի է՝ 'ningunas':"
  },
  {
    id: 10,
    text: "_______ sabe la respuesta correcta.",
    options: ["Nada", "Nadie", "Ningún"],
    correct: 1,
    translation: "Ոչ ոք չգիտի ճիշտ պատասխանը:",
    explanation: "Մարդկանց ժխտում = 'nadie':"
  },
  {
    id: 11,
    text: "¿Tienes _______ libro interesante?",
    options: ["algún", "alguno", "algunas"],
    correct: 0,
    translation: "Որևէ հետաքրքիր գիրք ունե՞ս:",
    explanation: "'Libro'-ից առաջ օգտագործվում է 'algún':"
  },
  {
    id: 12,
    text: "Él no dice _______ nunca.",
    options: ["nadie", "nada", "alguien"],
    correct: 1,
    translation: "Նա երբեք ոչինչ չի ասում:",
    explanation: "Ոչինչ = 'nada':"
  },
  {
    id: 13,
    text: "Tengo _______ dudas sobre el examen.",
    options: ["algunas", "ninguna", "nadie"],
    correct: 0,
    translation: "Քննության վերաբերյալ որոշ կասկածներ ունեմ:",
    explanation: "Հոգնակի իգական՝ 'algunas':"
  },
  {
    id: 14,
    text: "No hay _______ banco cerca.",
    options: ["ninguno", "ninguna", "ningún"],
    correct: 2,
    translation: "Մոտակայքում ոչ մի բանկ չկա:",
    explanation: "Արական սեռի գոյականից առաջ՝ 'ningún':"
  },
  {
    id: 15,
    text: "No voy al cine _______.",
    options: ["nada", "nadie", "nunca"],
    correct: 2,
    translation: "Ես երբեք կինո չեմ գնում:",
    explanation: "Երբեք = 'nunca':"
  }
];

export const CAT_IMAGE = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1000&auto=format&fit=crop";
