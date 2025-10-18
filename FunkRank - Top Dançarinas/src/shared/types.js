import z from "zod";

export const DancarinaSchema = z.object({
  id: z.number(),
  nome: z.string(),
  instagram: z.string(),
  foto: z.string(),
  posicao: z.number(),
  alcance: z.number(),
  video: z.string().optional(),
});
