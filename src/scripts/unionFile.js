const path = require("path");
const fs = require("fs");

// Thêm "src/" vào trước "app/" để đúng với cấu trúc dự án của bạn
const ROOT_DIR = path.resolve(__dirname, "../app/(modules)/category/[id]/css");
const OUTPUT_FILE = path.resolve(
  __dirname,
  "../app/(modules)/category/[id]/union.css",
);

function readCssFiles(rootDir) {
  const results = [];

  function walk(dir) {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (err) {
      console.error(`Cannot read ${dir}:`, err.message);
      console.error(err);
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && fullPath.endsWith(".css")) {
        // Chặn không cho gộp chính file union.css nếu chạy script này từ lần thứ 2 trở đi
        if (fullPath !== path.normalize(OUTPUT_FILE)) {
          results.push(fullPath);
        }
      }
    }
  }

  walk(rootDir);
  return results;
}

function main() {
  const files = readCssFiles(ROOT_DIR);

  if (files.length === 0) {
    console.log("Không tìm thấy file CSS nào trong thư mục.");
    return;
  }

  let unionContent = "";

  // 1. Đọc và gộp nội dung các file CSS
  for (const file of files) {
    try {
      const fileContent = fs.readFileSync(file, "utf8");
      unionContent += `/* File: ${path.basename(file)} */\n${fileContent}\n\n`;
    } catch (error) {
      console.error(`Lỗi khi đọc file ${file}:`, error.message);
    }
  }

  // 2. Tạo thư mục đích nếu chưa tồn tại và ghi file union.css
  try {
    const outputDir = path.dirname(OUTPUT_FILE);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(OUTPUT_FILE, unionContent, "utf-8");
    console.log(` Đã gộp thành công vào file: ${OUTPUT_FILE}`);
    console.log(" Hoàn thành toàn bộ quá trình (Giữ nguyên các file cũ)!");
  } catch (error) {
    console.error("Lỗi khi ghi file union.css:", error.message);
  }
}

if (require.main === module) {
  main();
}
