/**
 * 六大术数系统完整示例
 */
import {
  calculateBazi,
  calculateZiwei,
  calculateLiuyao,
  calculateMeihua,
  calculateDaliuren,
  calculateQimen,
} from '../src/index';

const birthInfo = {
  year: 1990,
  month: 5,
  day: 15,
  hour: 10,
  gender: 'male' as const,
};

async function main() {
  console.log('╔══════════════════════════════════════╗');
  console.log('║     釀玄齋 · 命盘计算引擎演示       ║');
  console.log('╚══════════════════════════════════════╝\n');

  // 1. 八字
  console.log('━━━ 1. 八字 ━━━');
  const bazi = await calculateBazi(birthInfo);
  console.log(bazi.text.slice(0, 500) + '...\n');

  // 2. 紫微斗数
  console.log('━━━ 2. 紫微斗数 ━━━');
  const ziwei = await calculateZiwei({ ...birthInfo, gender: 'male' });
  console.log(ziwei.text.slice(0, 500) + '...\n');

  // 3. 六爻
  console.log('━━━ 3. 六爻 ━━━');
  const liuyao = calculateLiuyao({
    yaoValues: [7, 8, 9, 7, 8, 6],
    ...birthInfo,
  });
  console.log(liuyao.text.slice(0, 500) + '...\n');

  // 4. 梅花易数
  console.log('━━━ 4. 梅花易数 ━━━');
  const meihua = calculateMeihua({
    method: 'time',
    ...birthInfo,
  });
  console.log(meihua.text.slice(0, 500) + '...\n');

  // 5. 大六壬
  console.log('━━━ 5. 大六壬 ━━━');
  const daliuren = calculateDaliuren({
    jieqi: '立夏',
    lunarMonth: 4,
    dayGanZhi: '甲辰',
    hourGanZhi: '庚午',
  });
  console.log(daliuren.text.slice(0, 500) + '...\n');

  // 6. 奇门遁甲
  console.log('━━━ 6. 奇门遁甲 ━━━');
  const qimen = calculateQimen(birthInfo);
  console.log(qimen.text.slice(0, 500) + '...\n');
}

main().catch(console.error);
