export interface Guest {
  name: string;
  email: string;
  attending: boolean;
  guestsCount: number;
  dietaryRestrictions?: string;
}

export enum WishTone {
  HEARTFELT = 'Heartfelt',
  FUNNY = 'Funny',
  FORMAL = 'Formal',
  POETIC = 'Poetic'
}

export interface WishRequest {
  guestName: string;
  relationship: string;
  tone: WishTone;
}