/**
 * Interactive Admin ROI & Bottleneck Calculator Tool
 * Quantifies wasted payroll and annual financial losses from repetitive deskless admin,
 * and calculates the exact net return from deploying ClayBytes v3 automation.
 */

export interface CalculateRoiParams {
  hoursPerWeek: number;
  hourlyRateZar?: number;
  bottleneckType?: 'invoicing' | 'spray_records' | 'missed_calls' | 'general_admin' | string;
  businessName?: string;
}

export interface RoiCalculationResult {
  hoursPerWeek: number;
  hourlyRateZar: number;
  annualHoursWasted: number;
  annualCostZar: number;
  hoursSavedYearly: number;
  netAnnualSavingsZar: number;
  paybackWeeks: number;
  bottleneckType: string;
  afrikaansSummary: string;
  englishSummary: string;
}

export function calculateAdminRoi(params: CalculateRoiParams): RoiCalculationResult {
  const hoursPerWeek = Math.max(1, Math.min(80, Number(params.hoursPerWeek) || 10));
  const hourlyRateZar = Math.max(100, Math.min(2500, Number(params.hourlyRateZar) || 250));
  const bottleneckType = params.bottleneckType || 'general_admin';

  const annualHoursWasted = hoursPerWeek * 52;
  const annualCostZar = Math.round(annualHoursWasted * hourlyRateZar);

  // ClayBytes automates ~85% of repetitive data capture & intake
  const hoursSavedYearly = Math.round(annualHoursWasted * 0.85);
  const netAnnualSavingsZar = Math.round(annualCostZar * 0.85);

  // Typical pilot setup (R11,500) payback period in weeks
  const weeklyWasted = annualCostZar / 52;
  const paybackWeeks = Math.max(1.5, Math.round((11500 / (weeklyWasted * 0.85)) * 10) / 10);

  const formatZar = (amount: number) => `R${amount.toLocaleString('en-ZA')}`;

  const afrikaansSummary = `Op ${hoursPerWeek} ure per week teen ${formatZar(hourlyRateZar)}/uur mors jou besigheid ${formatZar(annualCostZar)} per jaar aan manuele papierwerk en gemorste admin! Met ClayBytes outomatisering spaar jy ${hoursSavedYearly} ure en ${formatZar(netAnnualSavingsZar)} elke jaar. Jou loodsprojek betaal homself binne ${paybackWeeks} weke af!`;

  const englishSummary = `At ${hoursPerWeek} hours/week and ${formatZar(hourlyRateZar)}/hour, your business burns ${formatZar(annualCostZar)} annually on manual admin bottlenecks. ClayBytes automation saves ${hoursSavedYearly} hours and ${formatZar(netAnnualSavingsZar)} net profit every year, fully paying for itself within ${paybackWeeks} weeks!`;

  return {
    hoursPerWeek,
    hourlyRateZar,
    annualHoursWasted,
    annualCostZar,
    hoursSavedYearly,
    netAnnualSavingsZar,
    paybackWeeks,
    bottleneckType,
    afrikaansSummary,
    englishSummary,
  };
}
