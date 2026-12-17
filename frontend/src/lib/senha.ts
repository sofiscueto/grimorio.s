/** Regras de senha mostradas ao vivo (o backend confere as mesmas). */
export const PASSWORD_RULES = [
  { label: "8 caracteres ou mais", test: (s: string) => s.length >= 8 },
  { label: "Uma letra maiúscula", test: (s: string) => /[A-Z]/.test(s) },
  { label: "Uma letra minúscula", test: (s: string) => /[a-z]/.test(s) },
  { label: "Um número ou símbolo", test: (s: string) => /[^A-Za-z]/.test(s) },
];
