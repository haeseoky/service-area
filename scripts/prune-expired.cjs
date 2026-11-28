const fs=require('fs');
const p='C:/Users/haese/projects/service-area/public/events-data.json';
const d=JSON.parse(fs.readFileSync(p,'utf8'));
const t='2026-11-29';
const before=d.list.length;
d.list=d.list.filter(e=>!(e.etime&&e.etime<t));
d.count=d.list.length;
fs.writeFileSync(p,JSON.stringify(d,null,2));
console.log('before',before,'after',d.list.length);