import xlsx from 'xlsx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Replace spaces and special characters to create a clean URL slug
function generateSlug(name, id) {
  if (!name) return `client-${id}`;
  const cleanName = name.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  return `${cleanName}-${id}`;
}

const sourceFile = path.resolve(__dirname, '../../lead-gen-scraper/exports/wv-businesses-cleaned-organized.xlsx');
const targetFile = path.resolve(__dirname, '../src/data/businesses.json');

try {
  console.log(`Reading from: ${sourceFile}`);
  const workbook = xlsx.readFile(sourceFile);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet, { defval: "" });

  const processedData = data.map((row, index) => {
    // Attempt to find intuitive keys
    const keys = Object.keys(row);
    let name = row['Company Name'] || row['Business Name'] || row['Name'] || row['name'] || row['Company'] || null;
    let email = row['Email'] || row['email'] || row['Email Address'] || null;
    let website = row['Website'] || row['website'] || row['URL'] || null;

    if (!name && keys.length > 0) name = row[keys[0]]; // fallback to first column
    
    return {
      id: index + 1,
      slug: generateSlug(name, index + 1),
      name: name || `Client ${index + 1}`,
      email: email,
      website: website,
      originalData: row
    };
  });

  fs.writeFileSync(targetFile, JSON.stringify(processedData, null, 2));
  console.log(`Successfully converted ${processedData.length} records. Saved to ${targetFile}`);
} catch (error) {
  console.error("Error processing excel file:", error);
}
