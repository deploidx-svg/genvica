export interface Product {
  id: string;
  name: string;
  dosageForm: string;
  description: string;
  image?: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  products: Product[];
}

export const categories: Category[] = [
  {
    id: "tablets",
    title: "Tablets",
    icon: "Pill",
    products: [
      {
        id: "t1",
        name: "Amoxilife 500",
        dosageForm: "500mg Film Coated Tablet",
        description: "Broad-spectrum antibiotic for bacterial infections.",
      },
      {
        id: "t2",
        name: "CardioGuard",
        dosageForm: "10mg Tablet",
        description: "Daily maintenance for cardiovascular health support.",
      },
      {
        id: "t3",
        name: "NeuroCalm",
        dosageForm: "50mg Tablet",
        description: "Supports nervous system function and stress relief.",
      },
      {
        id: "t4",
        name: "Gastrezol",
        dosageForm: "20mg Enteric Coated Tablet",
        description: "Relief from acid reflux and heartburn symptoms.",
      }
    ]
  },
  {
    id: "syrups",
    title: "Syrups",
    icon: "FlaskConical",
    products: [
      {
        id: "s1",
        name: "CoughClear Pro",
        dosageForm: "100ml Syrup",
        description: "Soothing relief for dry and chesty coughs.",
      },
      {
        id: "s2",
        name: "VitaKids Multi",
        dosageForm: "200ml Syrup",
        description: "Essential multivitamins for growing children.",
      },
      {
        id: "s3",
        name: "FeveRest",
        dosageForm: "60ml Suspension",
        description: "Fast-acting fever reducer and pain reliever.",
      }
    ]
  },
  {
    id: "capsules",
    title: "Capsules",
    icon: "Capsule", // Using a placeholder, will map to Lucide icons
    products: [
      {
        id: "c1",
        name: "OmegaHeart",
        dosageForm: "1000mg Softgel",
        description: "High-purity Omega-3 fatty acids for heart health.",
      },
      {
        id: "c2",
        name: "JointFlex Plus",
        dosageForm: "500mg Capsule",
        description: "Glucosamine and Chondroitin for joint mobility.",
      },
      {
        id: "c3",
        name: "ProBioBalance",
        dosageForm: "Delayed Release Capsule",
        description: "Probiotic support for digestive system balance.",
      }
    ]
  },
  {
    id: "ointments",
    title: "Ointments",
    icon: "Droplet",
    products: [
      {
        id: "o1",
        name: "DermaHeal",
        dosageForm: "30g Tube",
        description: "Antiseptic healing cream for cuts and grazes.",
      },
      {
        id: "o2",
        name: "MuscleEase Gel",
        dosageForm: "50g Gel",
        description: "Cooling relief for muscle aches and strains.",
      }
    ]
  },
  {
    id: "supplements",
    title: "Supplements",
    icon: "Apple",
    products: [
      {
        id: "sup1",
        name: "ImmunoBoost",
        dosageForm: "Effervescent Tablets",
        description: "Vitamin C and Zinc complex for immune support.",
      },
      {
        id: "sup2",
        name: "IronVital",
        dosageForm: "Liquid Sachet",
        description: "Gentle iron supplement for energy and vitality.",
      }
    ]
  }
];
