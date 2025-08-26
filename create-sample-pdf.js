const fs = require('fs');
const PDFDocument = require('pdfkit');

// Create a new PDF document
const doc = new PDFDocument();

// Pipe the PDF to a file
const stream = fs.createWriteStream('sample.pdf');
doc.pipe(stream);

// Add content to the PDF
doc.fontSize(25).text('Sample PDF Document', 100, 100);
doc.fontSize(14).text('This is a test PDF file for the PDF viewer.', 100, 150);
doc.fontSize(12).text('Page 1 of 3', 100, 200);

// Add some sample content
doc.fontSize(10).text(`
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
`, 100, 250, { width: 400 });

// Add a second page
doc.addPage();
doc.fontSize(25).text('Page 2', 100, 100);
doc.fontSize(14).text('This is the second page of our sample PDF.', 100, 150);
doc.fontSize(12).text('Page 2 of 3', 100, 200);

doc.fontSize(10).text(`
Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.

Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
`, 100, 250, { width: 400 });

// Add a third page
doc.addPage();
doc.fontSize(25).text('Page 3', 100, 100);
doc.fontSize(14).text('This is the final page of our sample PDF.', 100, 150);
doc.fontSize(12).text('Page 3 of 3', 100, 200);

doc.fontSize(10).text(`
Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?

At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
`, 100, 250, { width: 400 });

// Finalize the PDF
doc.end();

console.log('Sample PDF created successfully!');
console.log('You can now test the PDF viewer with: http://localhost:3000?file=http://localhost:3000/pdf/sample.pdf'); 