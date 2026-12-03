const express = require('express');
const app = express();
const PORT = 3000;

// เปิดใช้งานการรับข้อมูลแบบ JSON
app.use(express.json());

// ข้อมูลตัวอย่างในหน่วยความจำ
let items = [
  { id: 1, name: 'หนังสือ' },
  { id: 2, name: 'สมุดโน้ต' }
];

// GET: ดึงข้อมูลทั้งหมด
app.get('/api/items', (req, res) => {
  res.json(items);
});

// POST: เพิ่มข้อมูลใหม่
app.post('/api/items', (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// DELETE: ลบข้อมูลตาม id
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  items = items.filter(item => item.id !== id);
  res.json({ message: 'ลบข้อมูลเรียบร้อยแล้ว' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});