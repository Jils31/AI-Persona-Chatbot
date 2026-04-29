import { anshuman } from "./anshuman";
import { abhimanyu } from "./abhimanyu";
import { kshitij } from "./kshitij";
import type { Persona, PersonaId } from "./types";

export const PERSONAS: Persona[] = [anshuman, abhimanyu, kshitij];

export const PERSONAS_BY_ID: Record<PersonaId, Persona> = {
  anshuman,
  abhimanyu,
  kshitij,
};

export function getPersona(id: string): Persona | undefined {
  return PERSONAS_BY_ID[id as PersonaId];
}

export type { Persona, PersonaId } from "./types";
