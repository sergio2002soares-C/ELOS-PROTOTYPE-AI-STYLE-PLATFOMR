export type GarmentCategory='top'|'bottom'|'outerwear'|'dress'|'shoes'|'accessory';
export type Garment={id:string;name:string;category:GarmentCategory;primaryColor:string;fabric:string;purchasePriceCents:number|null;wornCount:number;lastWorn:string|null;createdAt:string;imageUri?:string;};
