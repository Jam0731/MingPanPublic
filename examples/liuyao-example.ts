/**
 * 六爻 (Liuyao) 计算示例
 */
import { calculateLiuyao } from '../src/index';

const result = calculateLiuyao({
  yaoValues: [7, 8, 9, 7, 8, 6], // 6=老阴, 7=少阳, 8=少阴, 9=老阳
  year: 2024,
  month: 5,
  day: 14,
  hour: 10,
});

console.log('=== 六爻排盘结果 ===');
console.log(result.text);
