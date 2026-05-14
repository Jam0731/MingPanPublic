/**
 * MingPan - Chinese Divination Calculation Engine
 *
 * Provides pure calculation functions for six traditional Chinese divination systems.
 * No authentication, no database, no HTTP server — just computation.
 */

import { BaziService } from './mingpan/services/bazi/BaziService';
import { ZiweiService } from './mingpan/services/ziwei/ZiweiService';
import { LiuyaoService } from './mingpan/services/liuyao/LiuyaoService';
import { MeihuaService } from './mingpan/services/meihua/MeihuaService';
import { DaliurenService } from './mingpan/services/daliuren/DaliurenService';
import { QimenService } from './mingpan/services/qimen/QimenService';

import { renderBaziText, renderZiweiText } from './mingpan/output/fortuneTextRenderer';
import { renderLiuyaoText } from './mingpan/output/liuyaoTextRenderer';
import { renderMeihuaText } from './mingpan/output/meihuaTextRenderer';
import { renderDaliurenText } from './mingpan/output/daliurenTextRenderer';
import { renderQimenText } from './mingpan/output/qimenTextRenderer';

import { normalizeBirthDateTime } from './mingpan/utils/timeNormalization';

// ─── Service instances (stateless, reusable) ───────────────────────────────────
const baziService = new BaziService();
const ziweiService = new ZiweiService();
const liuyaoService = new LiuyaoService();
const meihuaService = new MeihuaService();
const daliurenService = new DaliurenService();
const qimenService = new QimenService();

// ─── Helper: normalize birth info (handles lunar-to-solar conversion) ──────────
function normalizeBirthInfo(input: {
  year: number; month: number; day: number; hour: number;
  minute?: number; isLunar?: boolean;
}) {
  const normalized = normalizeBirthDateTime({
    year: input.year,
    month: input.month,
    day: input.day,
    hour: input.hour,
    minute: input.minute,
    isLunar: input.isLunar,
  });
  return {
    year: normalized.year,
    month: normalized.month,
    day: normalized.day,
    hour: normalized.hour,
    minute: normalized.minute,
    isLunar: false as const,
  };
}

// ─── 八字 (BaZi / Four Pillars of Destiny) ─────────────────────────────────────
export async function calculateBazi(params: {
  year: number; month: number; day: number; hour: number;
  minute?: number; gender?: string; isLunar?: boolean;
}): Promise<{ data: any; text: string }> {
  const normalized = normalizeBirthInfo(params);
  const result = await baziService.calculate({
    year: normalized.year,
    month: normalized.month,
    day: normalized.day,
    hour: normalized.hour,
    minute: normalized.minute,
    gender: (params.gender as 'male' | 'female') || 'male',
    useLunar: false,
  });
  const birthDate = new Date(normalized.year, normalized.month - 1, normalized.day, normalized.hour, normalized.minute);
  const text = renderBaziText(
    { bazi: result, gender: (params.gender as 'male' | 'female') || 'male', birthDate },
    { detail: 'standard', includePersonal: false, includeLocation: false }
  );
  return { data: result, text };
}

// ─── 紫微斗数 (Ziwei Doushu / Purple Star Astrology) ──────────────────────────
export async function calculateZiwei(params: {
  year: number; month: number; day: number; hour: number;
  minute?: number; gender: string; isLunar?: boolean;
}): Promise<{ data: any; text: string }> {
  const normalized = normalizeBirthInfo(params);
  const result = await ziweiService.calculate({
    year: normalized.year,
    month: normalized.month,
    day: normalized.day,
    hour: normalized.hour,
    gender: params.gender as 'male' | 'female',
  });
  const birthDate = new Date(normalized.year, normalized.month - 1, normalized.day, normalized.hour, normalized.minute);
  const text = renderZiweiText(
    { ziwei: result, gender: params.gender as 'male' | 'female', birthDate, mutagen: result.mutagenInfo },
    { detail: 'standard', includePersonal: false }
  );
  return { data: result, text };
}

// ─── 六爻 (Liuyao / Six Lines Divination) ──────────────────────────────────────
export function calculateLiuyao(params: {
  yaoValues: number[]; year: number; month: number; day: number; hour: number;
  minute?: number; isLunar?: boolean;
}): { data: any; text: string } {
  const normalized = normalizeBirthInfo({
    year: params.year, month: params.month, day: params.day,
    hour: params.hour, minute: params.minute, isLunar: params.isLunar,
  });
  const result = liuyaoService.calculate({
    yaoValues: params.yaoValues as [6|7|8|9, 6|7|8|9, 6|7|8|9, 6|7|8|9, 6|7|8|9, 6|7|8|9],
    year: normalized.year,
    month: normalized.month,
    day: normalized.day,
    hour: normalized.hour,
    isLunar: false,
  });
  const text = renderLiuyaoText(result);
  return { data: result, text };
}

// ─── 梅花易数 (Meihua / Plum Blossom Numerology) ───────────────────────────────
export function calculateMeihua(params: {
  method: 'time' | 'number';
  year?: number; month?: number; day?: number; hour?: number;
  minute?: number;
  isLunar?: boolean;
  upperNumber?: number; lowerNumber?: number; yaoNumber?: number;
}): { data: any; text: string } {
  let calcParams: any = { method: params.method };

  if (params.method === 'time') {
    const normalized = normalizeBirthInfo({
      year: params.year!, month: params.month!, day: params.day!,
      hour: params.hour!, minute: params.minute, isLunar: params.isLunar,
    });
    calcParams = {
      ...calcParams,
      year: normalized.year,
      month: normalized.month,
      day: normalized.day,
      hour: normalized.hour,
      isLunar: false,
    };
  } else {
    calcParams = {
      ...calcParams,
      upperNumber: params.upperNumber,
      lowerNumber: params.lowerNumber,
      yaoNumber: params.yaoNumber,
    };
  }

  const result = meihuaService.calculate(calcParams);
  const text = renderMeihuaText(result);
  return { data: result, text };
}

// ─── 大六壬 (Daliuren / Great Six Ren) ─────────────────────────────────────────
export function calculateDaliuren(params: {
  jieqi: string; lunarMonth: number; dayGanZhi: string; hourGanZhi: string;
  guirenMethod?: number;
}): { data: any; text: string } {
  const result = daliurenService.calculate({
    jieqi: params.jieqi,
    lunarMonth: params.lunarMonth,
    dayGanZhi: params.dayGanZhi,
    hourGanZhi: params.hourGanZhi,
    guirenMethod: (params.guirenMethod || 0) as 0 | 1,
  });
  const text = renderDaliurenText(result);
  return { data: result, text };
}

// ─── 奇门遁甲 (Qimen Dunjia) ───────────────────────────────────────────────────
export function calculateQimen(params: {
  year: number; month: number; day: number; hour: number;
  minute?: number; isLunar?: boolean;
  panType?: string; panStyle?: string; zhiRunMethod?: string;
}): { data: any; text: string } {
  const normalized = normalizeBirthInfo(params);
  const result = qimenService.calculate({
    year: normalized.year,
    month: normalized.month,
    day: normalized.day,
    hour: normalized.hour,
    minute: normalized.minute,
    isLunar: false,
    panType: (params.panType as any) || '时盘',
    panStyle: (params.panStyle as any) || '转盘',
    zhiRunMethod: (params.zhiRunMethod as any) || 'chaibu',
  });
  const text = renderQimenText(result);
  return { data: result, text };
}

// ─── Re-export service classes for advanced usage ──────────────────────────────
export { BaziService } from './mingpan/services/bazi/BaziService';
export { ZiweiService } from './mingpan/services/ziwei/ZiweiService';
export { LiuyaoService } from './mingpan/services/liuyao/LiuyaoService';
export { MeihuaService } from './mingpan/services/meihua/MeihuaService';
export { DaliurenService } from './mingpan/services/daliuren/DaliurenService';
export { QimenService } from './mingpan/services/qimen/QimenService';

// ─── Re-export renderers ──────────────────────────────────────────────────────
export { renderBaziText, renderZiweiText } from './mingpan/output/fortuneTextRenderer';
export { renderLiuyaoText } from './mingpan/output/liuyaoTextRenderer';
export { renderMeihuaText } from './mingpan/output/meihuaTextRenderer';
export { renderDaliurenText } from './mingpan/output/daliurenTextRenderer';
export { renderQimenText } from './mingpan/output/qimenTextRenderer';
