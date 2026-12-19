import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const dataDirectory = path.resolve(process.cwd(), 'src/data');

export function loadYaml<T>(filename: string): T {
  const source = fs.readFileSync(path.join(dataDirectory, filename), 'utf8');
  return yaml.load(source) as T;
}

export type SiteData = {
  title: string;
  site_name: string;
  description: string;
  url: string;
  og_image?: string;
  keywords: string[];
  navigation: Array<{ label_en: string; href: string; external_asset?: boolean }>;
  content_notice?: string;
  footer: string;
};

export type ProfileData = {
  name_en: string;
  name_zh?: string;
  lab_name?: string;
  lab_tagline?: string;
  role_en: string;
  organization_en: string;
  tagline_en: string;
  photo: string;
  photo_alt: string;
  links: Array<{ label: string; href: string; icon: string }>;
  interests: string[];
  application_domains: string[];
};

export type Publication = {
  id: string;
  title: string;
  authors: Array<{ name: string; first_author?: boolean; corresponding_author?: boolean }>;
  status?: 'Accepted';
  venue: string;
  year: number;
  thumbnail?: string;
  summary?: string;
  tags?: string[];
  paper_url?: string;
  video_url?: string;
  ppt_url?: string;
  doi?: string;
  bibtex?: string;
  selected?: boolean;
};

export type ContentData = {
  about: {
    lead: string;
    body: string[];
  };
  admissions: {
    graduate: string;
    undergraduate: string;
  };
  research_news: Array<{ date: string; text: string }>;
};

export const site = loadYaml<SiteData>('site.yml');
export const profile = loadYaml<ProfileData>('profile.yml');
export const publications = loadYaml<Publication[]>('publications.yml').sort((a, b) => b.year - a.year);
export const content = loadYaml<ContentData>('content.yml');
