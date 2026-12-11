export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  roleOrBusiness: string;
  location?: string;
  serviceUsed: string;
}

export interface TestimonialsConfig {
  /** Set to true only after adding verified, genuine client reviews below */
  enabled: boolean;
  items: TestimonialItem[];
}

/**
 * Ready-to-enable Testimonials store.
 * Kept empty and disabled initially so no fabricated reviews or ratings are ever shown.
 */
export const testimonialsConfig: TestimonialsConfig = {
  enabled: false,
  items: [],
};
