export type Category = {
  id: number;
  depth: number;
  description?: string;
  image_url?: string;
  name: string;
  slug: string;
  subCategories?: Category[];
};
