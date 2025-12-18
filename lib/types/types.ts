export interface Subject {
  id: number;
  subject_name: string;
}

export interface Destination {
  regions: string[];
  countries: string[];
}

export interface University {
  id: number;
  name: string;
  country: string;
  region: string;
  subject_rank_2025: string;
  global_rank_2026: string;
}

export interface SearchMetadata {
  total_count: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface SearchResult {
  universities: University[];
  metadata: SearchMetadata;
}

export interface SearchAutocompleteProps {
  inputValue: Subject;
  setInputValue: (value: Subject) => void;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface GenericSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  options: SelectOption[] | string[]; // Accept array of strings or objects
  placeholder?: string;
  label?: string;
  clearable?: boolean;
}

export interface UniversityCardProps {
  institutionName: string;
  subjectName: string;
  subjectRank: string;
  country: string;
  globalRank: string;
  imageUrl?: string;
}
