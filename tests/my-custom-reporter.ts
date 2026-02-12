import type { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';

class MyReporter implements Reporter {
  //[cite_start]// פועל פעם אחת בתחילת כל ההרצה [cite: 74]
  onBegin(config: FullConfig, suite: Suite) {
    console.log(`\n🚀 היי יהודה, מתחילים הרצה של ${suite.allTests().length} טסטים!\n`); [cite_start]// [cite: 76]
  }

  //[cite_start]// פועל בתחילת כל טסט ספציפי [cite: 77]
  onTestBegin(test: TestCase) {
    console.log(`⏳ מתחיל לעבוד על: ${test.title}...`); [cite_start]// [cite: 79]
  }

  //[cite_start]// פועל בסיום כל טסט [cite: 80]
  onTestEnd(test: TestCase, result: TestResult) {
    const status = result.status === 'passed' ? '✅ עבר בהצלחה' : '❌ נכשל';
    console.log(`🏁 סיימתי את ${test.title}: ${status}\n`); [cite_start]// [cite: 82]
  }

  //[cite_start]// פועל בסיום כל הריצה [cite: 83]
  onEnd(result: FullResult) {
    console.log(`✅ ההרצה הסתיימה בסטטוס: ${result.status}`); [cite_start]// [cite: 84]
  }
}

export default MyReporter;