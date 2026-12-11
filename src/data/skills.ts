import { SAMPLE, sample } from './sample';
import { pick, type L10n, type Locale } from '../i18n/locales';

/** A skill. `name` may be a plain string or { en, 'zh-tw' }. `children` are optional sub-items shown beneath it. */
export interface SkillItem {
  name: string | L10n;
  description?: L10n;
  children?: SkillItem[];
}

export interface SkillGroupData {
  category: L10n;
  items: SkillItem[];
  order?: number;
}

export const skillName = (i: SkillItem, locale: Locale): string => (typeof i.name === 'string' ? i.name : pick(i.name, locale));

/** "EDA (Thermal analysis, Warpage analysis, PINN)" — used by the terminal and the CV. */
export const skillLabel = (i: SkillItem, locale: Locale): string => {
  const kids = (i.children ?? []).map((c) => skillName(c, locale)).filter(Boolean);
  return kids.length ? `${skillName(i, locale)} (${kids.join(', ')})` : skillName(i, locale);
};

/**
 * Technical skills. Names only — no percentages or proficiency scores.
 */
const real: SkillGroupData[] = [
  {
    order: 1,
    category: { en: 'Semiconductor & Circuits', 'zh-tw': '半導體與電路' },
    items: [
      {
        name: 'EDA',
        children: [
          {
            name: { en: 'Thermal analysis', 'zh-tw': '熱分析' },
            description: {
              en: 'Thermal-related analysis in EDA: how heat is generated and spreads, and the resulting temperature distribution.',
              'zh-tw': 'EDA 中與熱相關的分析：熱的產生與傳遞，以及所形成的溫度分布。',
            },
          },
          {
            name: { en: 'Warpage analysis', 'zh-tw': '翹曲分析' },
            description: {
              en: 'Warpage-related analysis in EDA: how temperature changes and material differences lead to out-of-plane deformation.',
              'zh-tw': 'EDA 中與翹曲相關的分析：溫度變化與材料差異如何造成面外變形。',
            },
          },
          {
            name: 'PINN',
            description: {
              en: 'Physics-informed neural networks: neural networks trained with the governing physical equations as constraints.',
              'zh-tw': '物理資訊神經網路（PINN）：以物理控制方程式作為限制來訓練的神經網路。',
            },
          },
        ],
      },
      { name: 'IC Design' },
    ],
  },
  {
    order: 2,
    category: { en: 'AI & Data', 'zh-tw': '人工智慧與數據' },
    items: [{ name: 'AI' }, { name: 'Machine Learning' }, { name: 'Deep Learning' }, { name: 'Design of Experiments' }],
  },
].sort((a, b) => a.order - b.order);

const source: SkillGroupData[] = SAMPLE ? sample.skills : real;
export const skills: SkillGroupData[] = source
  .slice()
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
