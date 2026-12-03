import type { Garment } from '../types';
export function recommendOutfit(items:Garment[]) { const categories:Garment['category'][]=['top','bottom','outerwear','shoes'];return categories.map(category=>items.find(x=>x.category===category)).filter((x):x is Garment=>!!x); }
export function costPerWear(item:Garment){return item.wornCount>0&&item.purchasePriceCents!==null?(item.purchasePriceCents/100/item.wornCount).toFixed(2):null;}
export function isIdle(item:Garment,now=new Date()){return now.getTime()-new Date((item.lastWorn||item.createdAt)+'T12:00:00Z').getTime()>180*86400000;}
