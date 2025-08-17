# 📢 Design Patterns – Homework 09: Template Method & Iterators  
This is a homework assignment for the Design Patterns course.  

---

## ✨ Description  
The goal of this homework is to implement **user statistics export** using the **Template Method** design pattern and extend the solution with **iterators** for traversing exported data files.  

The system loads user data from the public API `https://jsonplaceholder.typicode.com/users`, extracts specific fields, and supports exporting into three formats: **CSV, JSON, and XML**.  

Each export format is encapsulated in a separate subclass, while the core algorithm is defined in a **base class**.  

Additionally, custom **iterators** are implemented to traverse the generated files in a consistent way, independent of their format.  

---

## 🛠 Features  
- **Template Method Pattern** for structured export:  
  - `load()` → fetch user data from API.  
  - `transform()` → filter fields (`id, name, email, phone`) and sort by name.  
  - `beforeRender()` → hook (default: empty).  
  - `render()` → abstract, implemented per format (CSV, JSON, XML).  
  - `afterRender()` → hook (default: empty, but overridden in XML to add timestamp).  
  - `save()` → abstract, writes formatted result to file.  
- **Three Exporters**:  
  - `CsvExporter` → creates `users.csv`.  
  - `JsonExporter` → creates `users.json`.  
  - `XmlExporter` → creates `users.xml`.  
- **Iterators for exported files**:  
  - `CsvIterator`  
  - `JsonIterator`  
  - `XmlIterator`  
- Each iterator parses its file and yields `UserData` objects.  
- Fully supports `for...of` iteration.  

---

## 🧩 Design Pattern: Template Method  
The Template Method pattern is implemented as follows:  

- **Abstract Base Class**: `DataExporter`  
  - Defines the **fixed algorithm** for exporting.  
  - Contains hooks (`beforeRender`, `afterRender`) and abstract steps (`render`, `save`).  

- **Concrete Exporters**:  
  - `CsvExporter`  
  - `JsonExporter`  
  - `XmlExporter`  

---

## 🔄 Iterators  
Each iterator class encapsulates the logic of reading and parsing one format.  
All iterators implement `[Symbol.iterator]()` so they can be used in `for...of`.  

- **CsvIterator** → reads `users.csv` line by line.  
- **JsonIterator** → reads and parses `users.json`.  
- **XmlIterator** → parses `users.xml` and yields objects.  

This ensures uniform iteration across all file formats.  

---

## 📁 File Structure  
```
src/
├── exporters/
│   ├── DataExporter.ts
│   ├── CsvExporter.ts
│   ├── JsonExporter.ts
│   └── XmlExporter.ts
├── iterators/
│   ├── CsvIterator.ts
│   ├── JsonIterator.ts
│   └── XmlIterator.ts
├── data/
│   └── UserData.ts
├── main.ts
└── main-iterate.ts
```  

---

## 🚀 How to Run  

### 1. Install dependencies  
```bash
npm install
```  

### 2. Run exporters (generate files)  
```bash
npx ts-node ./src/main.ts
```  
Generated files:  
- `users.csv`  
- `users.json`  
- `users.xml`  

### 3. Run iterators (traverse exported files)  
```bash
npx ts-node ./src/main-iterate.ts
```  

---

## 🖥 Example Output  

### Export files created:  
**users.csv**  
```
id,name,email,phone
5,Chelsey Dietrich,Lucio_Hettinger@annie.ca,(254)954-1289
10,Clementina DuBuque,Rey.Padberg@karina.biz,024-648-3804
...
```

**users.json**  
```json
[
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "email": "Lucio_Hettinger@annie.ca",
    "phone": "(254)954-1289"
  },
]
```

**users.xml**  
```xml
<?xml version="1.0" encoding="UTF-8"?>
<users>
  <user>
    <id>5</id>
    <name>Chelsey Dietrich</name>
    <email>Lucio_Hettinger@annie.ca</email>
    <phone>(254)954-1289</phone>
  </user>
  ...
</users>
<!-- Export generated: 2025-08-17T18:00:30.123Z -->
```

---

### Iteration example:  
```ts
import { CsvIterator } from './iterators/CsvIterator';

console.log('--- CSV ---');
for (const user of new CsvIterator('./dist/users.csv')) {
    console.log(user);
}
```

Output:  
```
--- CSV ---
{ id: 5, name: 'Chelsey Dietrich', email: 'Lucio_Hettinger@annie.ca', phone: '(254)954-1289' }
{ id: 10, name: 'Clementina DuBuque', email: 'Rey.Padberg@karina.biz', phone: '024-648-3804' }
...
```
