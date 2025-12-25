
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
  isMain?: boolean;
}

export interface Location {
  name: string;
  address: string;
  mapsUrl: string;
}


