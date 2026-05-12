// src/utils/expertSystem.ts
import { Rule } from '../data/rules';

export interface CalculationStep {
  kriteria: string;
  mb: number;
  userWeight: number;
  cfIndividual: number;
  runningCF: number;
}

export interface DiagnosisResult {
  rule: Rule;
  finalCF: number;
  steps: CalculationStep[];
}

export const calculateFullCF = (
  selectedBeban: string, wBeban: number,
  selectedLokasi: string, wLokasi: number,
  selectedFungsi: string, wFungsi: number,
  allRules: Rule[]
): DiagnosisResult[] => {
  return allRules.map(rule => {
    const steps: CalculationStep[] = [];
    
    // Hitung CF Individual (CF = MB * Bobot User) 
    // Kita cek apakah kriteria produk ini cocok dengan pilihan user
    const c1 = rule.beban === selectedBeban ? rule.mb * wBeban : 0;
    const c2 = rule.lokasi === selectedLokasi ? rule.mb * wLokasi : 0;
    const c3 = rule.fungsi === selectedFungsi ? rule.mb * wFungsi : 0;

    const inputs = [
      { name: `Beban (${rule.beban})`, mb: rule.mb, weight: rule.beban === selectedBeban ? wBeban : 0, cf: c1 },
      { name: `Lokasi (${rule.lokasi})`, mb: rule.mb, weight: rule.lokasi === selectedLokasi ? wLokasi : 0, cf: c2 },
      { name: `Fungsi (${rule.fungsi})`, mb: rule.mb, weight: rule.fungsi === selectedFungsi ? wFungsi : 0, cf: c3 },
    ];

    // Proses Kombinasi (CFcombine = CFold + CFnew * (1 - CFold)) [cite: 1453]
    let currentCF = 0;
    inputs.forEach((input, index) => {
      if (index === 0) {
        currentCF = input.cf;
      } else {
        currentCF = currentCF + input.cf * (1 - currentCF);
      }
      steps.push({
        kriteria: input.name,
        mb: input.mb,
        userWeight: input.weight,
        cfIndividual: input.cf,
        runningCF: currentCF
      });
    });

    return { rule, finalCF: currentCF, steps };
  }).filter(res => res.finalCF > 0).sort((a, b) => b.finalCF - a.finalCF);
};