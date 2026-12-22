export type SearchCategory = 'all' | 'project' | 'experience' | 'skill' | 'page';

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<SearchCategory, 'all'>;
  tags: string[];
  href: string;
  external?: boolean;
}
