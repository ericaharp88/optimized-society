export type ReconstitutionInput={peptideMg:number;waterMl:number;dose:number;unit:'mg'|'mcg';perWeek:number;vialMl?:number|null};
export function calculateReconstitution(input:ReconstitutionInput){
 const empty={concentration:0,doseMl:0,drawUnits:0,dosesPerVial:0,weeks:0,days:0};
 if(![input.peptideMg,input.waterMl,input.dose,input.perWeek].every(v=>Number.isFinite(v)&&v>0))return {...empty,error:'Enter positive numbers for peptide amount, water, dose, and frequency.'};
 if(input.vialMl&&input.waterMl>input.vialMl)return {...empty,error:'Water volume exceeds the selected vial capacity.'};
 const doseMcg=input.unit==='mg'?input.dose*1000:input.dose;
 const concentration=input.peptideMg*1000/input.waterMl;const doseMl=doseMcg/concentration;const drawUnits=doseMl*100;const dosesPerVial=input.peptideMg*1000/doseMcg;const weeks=dosesPerVial/input.perWeek;
 if(![concentration,doseMl,drawUnits,dosesPerVial,weeks].every(Number.isFinite))return {...empty,error:'These inputs are outside the supported calculation range.'};
 return {concentration,doseMl,drawUnits,dosesPerVial,weeks,days:weeks*7,error:drawUnits>100?'Calculated volume exceeds a full U-100 syringe. Review the inputs with a qualified professional.':null};
}
