export function calculateBmi(weightKg:number,heightCm:number):number|null {
 if(!Number.isFinite(weightKg)||!Number.isFinite(heightCm)||weightKg<=0||heightCm<=0)return null;
 const result=weightKg/((heightCm/100)**2);
 return Number.isFinite(result)?Math.round(result*10)/10:null;
}
