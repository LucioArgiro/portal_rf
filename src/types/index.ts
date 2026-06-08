export interface JobOffer {
  id: string;
  title: string;
  company: string;
  location: string; // Ej: "Rosario de la Frontera, Centro"
  type: 'Tiempo Completo' | 'Medio Tiempo' | 'Pasantía';
  modality: 'Presencial' | 'Híbrido' | 'Remoto';
  salary?: string; // Opcional
  postedAt: string;
}