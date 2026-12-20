export function calculateTdee(weightKg:number,heightCm:number,age:number,sex:'female'|'male',activity:number){if(![weightKg,heightCm,age,activity].every(v=>Number.isFinite(v)&&v>0)||age<18||age>120)return null;const bmr=10*weightKg+6.25*heightCm-5*age+(sex==='male'?5:-161);return bmr>0?{bmr:Math.round(bmr),tdee:Math.round(bmr*activity)}:null;}

// Convert imperial inputs before applying the unchanged Mifflin–St Jeor equation.
export function calculateTdeeImperial(weightLbs:number,feet:number,inches:number,age:number,sex:'female'|'male',activity:number){
 if(!Number.isFinite(feet)||!Number.isInteger(feet)||feet<0||!Number.isFinite(inches)||inches<0||inches>=12)return null;
 return calculateTdee(weightLbs*0.45359237,(feet*12+inches)*2.54,age,sex,activity);
}
