import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import PDFDocument from 'pdfkit';

// get the directory of the current script
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Function to convert an image to a PDF
const convertImageToPDF = (imagePath, outputPath) => {
    const doc = new PDFDocument({ autoFirstPage: false });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    // Get image dimensions
    const imageSize = doc.openImage(imagePath);
    doc.addPage({ size: [imageSize.width, imageSize.height] });
    doc.image(imagePath, 0, 0, { width: imageSize.width, height: imageSize.height });

    doc.end();

    console.log(`Converted: ${imagePath} -> ${outputPath}`);
};

// Get all image files in the directory
const convertAllImages = () => {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp'];

    fs.readdirSync(__dirname).forEach((file) => {
        const filePath = path.join(__dirname, file);
        const ext = path.extname(file).toLowerCase();

        if (imageExtensions.includes(ext)) {
            const outputPDF = path.join(__dirname, `${path.basename(file, ext)}.pdf`);
            convertImageToPDF(filePath, outputPDF);
        }
    });
};
// convert all images in the current directory to PDFs
convertAllImages();
