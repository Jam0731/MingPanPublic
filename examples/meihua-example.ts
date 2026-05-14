/**
 * 梅花易数 (Meihua) 计算示例
 */
import { calculateMeihua } from '../src/index';

// 方式一：时间起卦
const timeResult = calculateMeihua({
  method: 'time',
  year: 2024,
  month: 5,
  day: 14,
  hour: 10,
});

console.log('=== 梅花易数（时间起卦）===');
console.log(timeResult.text);

// 方式二：数字起卦
const numberResult = calculateMeihua({
  method: 'number',
  upperNumber: 3,
  lowerNumber: 7,
  yaoNumber: 5,
});

console.log('\n=== 梅花易数（数字起卦）===');
console.log(numberResult.text);
