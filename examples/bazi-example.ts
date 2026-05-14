/**
 * 八字 (BaZi) 计算示例
 */
import { calculateBazi } from '../src/index';

async function main() {
  const result = await calculateBazi({
    year: 1990,
    month: 5,
    day: 15,
    hour: 10,
    gender: 'male',
  });

  console.log('=== 八字排盘结果 ===');
  console.log(result.text);
}

main().catch(console.error);
