
export enum SocialPlatform {
  Instagram = 'Instagram',
  Facebook = 'Facebook',
  Twitter = 'Twitter (X)',
  LinkedIn = 'LinkedIn',
}

export enum PostTone {
    Professional = 'Professional',
    Casual = 'Casual',
    Funny = 'Funny',
    Inspirational = 'Inspirational',
    Informative = 'Informative',
}

export enum PostLanguage {
    English = 'English',
    Urdu = 'Urdu',
    RomanUrdu = 'Roman Urdu',
}

export interface GeneratedPost {
  title: string;
  body: string;
  hashtags: string;
}