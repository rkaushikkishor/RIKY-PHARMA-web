export interface Product {
  id: string;
  name: string;
  composition: string;
  mrp: number;
  category: 'Tablet' | 'Syrup' | 'Gel' | 'Capsule' | 'Herbal' | 'Other';
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    composition: 'Paracetamol',
    mrp: 25.50,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '2',
    name: 'Amoxicillin 250mg',
    composition: 'Amoxicillin Trihydrate',
    mrp: 85.00,
    category: 'Capsule',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400'
  },
  {
    id: '3',
    name: 'Cetirizine 10mg',
    composition: 'Cetirizine Hydrochloride',
    mrp: 32.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '4',
    name: 'Cough Syrup',
    composition: 'Dextromethorphan + Chlorpheniramine',
    mrp: 125.00,
    category: 'Syrup',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400'
  },
  {
    id: '5',
    name: 'Vitamin D3',
    composition: 'Cholecalciferol 60000 IU',
    mrp: 45.00,
    category: 'Capsule',
    image: 'https://images.unsplash.com/photo-1550572017-4a6a590bfaa4?w=400'
  },
  {
    id: '6',
    name: 'Omeprazole 20mg',
    composition: 'Omeprazole',
    mrp: 95.00,
    category: 'Capsule',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400'
  },
  {
    id: '7',
    name: 'Diclofenac Gel',
    composition: 'Diclofenac Diethylamine 1.16%',
    mrp: 145.00,
    category: 'Gel',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400'
  },
  {
    id: '8',
    name: 'Multivitamin Syrup',
    composition: 'Vitamins A, B, C, D, E',
    mrp: 165.00,
    category: 'Syrup',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400'
  },
  {
    id: '9',
    name: 'Ashwagandha Capsules',
    composition: 'Withania Somnifera Extract 500mg',
    mrp: 450.00,
    category: 'Herbal',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400'
  },
  {
    id: '10',
    name: 'Metformin 500mg',
    composition: 'Metformin Hydrochloride',
    mrp: 68.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '11',
    name: 'Azithromycin 500mg',
    composition: 'Azithromycin',
    mrp: 125.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '12',
    name: 'Aloe Vera Gel',
    composition: 'Aloe Barbadensis Extract 98%',
    mrp: 185.00,
    category: 'Gel',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400'
  },
  {
    id: '13',
    name: 'Calcium + D3',
    composition: 'Calcium Carbonate 500mg + Vitamin D3',
    mrp: 95.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '14',
    name: 'Iron Syrup',
    composition: 'Ferrous Ascorbate + Folic Acid',
    mrp: 135.00,
    category: 'Syrup',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400'
  },
  {
    id: '15',
    name: 'Pain Relief Gel',
    composition: 'Methyl Salicylate + Menthol',
    mrp: 110.00,
    category: 'Gel',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400'
  },
  {
    id: '16',
    name: 'Triphala Tablets',
    composition: 'Amla + Haritaki + Bibhitaki',
    mrp: 225.00,
    category: 'Herbal',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400'
  },
  {
    id: '17',
    name: 'Atorvastatin 10mg',
    composition: 'Atorvastatin Calcium',
    mrp: 145.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '18',
    name: 'Baby Diapers (S)',
    composition: 'Cotton + Super Absorbent Polymer',
    mrp: 385.00,
    category: 'Other',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400'
  },
  {
    id: '19',
    name: 'Baby Diapers (M)',
    composition: 'Cotton + Super Absorbent Polymer',
    mrp: 425.00,
    category: 'Other',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400'
  },
  {
    id: '20',
    name: 'Baby Diapers (L)',
    composition: 'Cotton + Super Absorbent Polymer',
    mrp: 465.00,
    category: 'Other',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400'
  },
  {
    id: '21',
    name: 'Antiseptic Cream',
    composition: 'Povidone Iodine 5%',
    mrp: 75.00,
    category: 'Gel',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400'
  },
  {
    id: '22',
    name: 'Tulsi Drops',
    composition: 'Ocimum Sanctum Extract',
    mrp: 95.00,
    category: 'Herbal',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400'
  },
  {
    id: '23',
    name: 'Levocetrizine 5mg',
    composition: 'Levocetrizine Dihydrochloride',
    mrp: 42.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  },
  {
    id: '24',
    name: 'Ranitidine 150mg',
    composition: 'Ranitidine Hydrochloride',
    mrp: 38.00,
    category: 'Tablet',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400'
  }
];
