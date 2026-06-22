export type Education = {
  school: string
  studyName: string
  period: string
};

export type Experience = {
  company: string
  role: string
  period: string
  highlights: string[]
};

export type Project = {
  name: string;
  imageUrl?: string;
  about: string
  details: string
  stack: string
  highlights: string[]
};
