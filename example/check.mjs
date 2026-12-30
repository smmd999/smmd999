import {readFileSync} from 'node:fs';
// Narrow fixture test. Never execute submitted HTML.
const html=readFileSync(process.argv[2] || 'reference.html','utf8').trim();
const input=html.match(/<input\b[^>]*>/gi)||[];
const checks={
  'use kit tokens': !/style\s*=|<style|#[\da-f]{3,8}\b|(?:rgb|hsl)a?\(/i.test(html),
  'use the shared row and exact copy': /^<label class="setting">\s*<span>\s*<strong>Weekly digest<\/strong>\s*<small>Every Monday at 9 am\.<\/small>\s*<\/span>\s*<input\b[^>]*>\s*<\/label>$/.test(html),
  'use the native switch, initially on': input.length===1 && ['class="switch"','type="checkbox"','name="digest"','role="switch"','checked'].every(x=>new RegExp('\\s'+x+'(?=\\s|/?>)').test(input[0])) && !/disabled|tabindex|aria-hidden|on\w+=/i.test(input[0])
};
for(const [label,pass] of Object.entries(checks)) {
 console.log(pass?'PASS':'FAIL',label);
 if(!pass) process.exitCode=1;
}
