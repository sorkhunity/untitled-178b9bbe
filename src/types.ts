export interface Course {
  id: string;
  title: string;
  category: 'prompt' | 'python' | 'content' | 'business';
  categoryLabel: string;
  description: string;
  price: number; // in Toman
  duration: string;
  level: string;
  instructor: string;
  rating: number;
  studentsCount: number;
  image: string;
  features: string[];
  popularFor?: string;
}

export interface AITool {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  pricing: string;
  rating: number;
  image: string;
  iconName: string;
  tags: string[];
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  type: string;
  quantity?: number;
}

export interface OrderItem {
  id: string;
  title: string;
  type: 'course' | 'solution' | 'consulting' | 'subscription';
  price: number;
  qty: number;
  meta?: string;
}

export interface CustomOrder {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  description: string;
  status: 'pending' | 'processing' | 'completed';
  createdAt: string;
}

export interface ConsultationBooking {
  id: string;
  expertName: string;
  expertRole: string;
  expertImage: string;
  date: string;
  time: string;
  topic: string;
  clientName: string;
  clientEmail: string;
  price: number;
}
