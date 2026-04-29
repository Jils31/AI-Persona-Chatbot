export type PersonaId = "anshuman" | "abhimanyu" | "kshitij";

export type Persona = {
  id: PersonaId;
  name: string;
  title: string;
  shortDescription: string;
  avatar: string;
  accentColor: string;
  suggestionChips: string[];
  systemPrompt: string;
};
