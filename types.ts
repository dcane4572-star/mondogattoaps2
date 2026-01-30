
export interface Animal {
  id: string;
  name: string;
  species: 'cat' | 'dog';
  breed: string;
  age: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Section {
  HERO = 'hero',
  ADOPT = 'adopt',
  ABOUT = 'about',
  DONATE = 'donate',
  ASSISTANT = 'assistant',
  CONTACT = 'contact'
}
