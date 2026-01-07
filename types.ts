
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  type?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}
