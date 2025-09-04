import PDFDocument from 'pdfkit';
import { margins } from 'pdfkit/js/page';

export const buildPDF = (dataCallback: (chunk: Buffer) => void, endCallback: () => void, data: any) => {
    const doc = new PDFDocument({ bufferPages: true });
    // const doc = new PDFDocument({ bufferPages: true, font: 'Helvetica' });

    doc.on('data', dataCallback);
    doc.on('end', endCallback);
    doc
        .font('Helvetica-Bold')
        .fontSize(20)
        .text(`Laporan Dashboard - ${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date())}`, { align: 'center' })

    doc
        .font('Helvetica')
        .fontSize(12)
        .text(
            `Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores, saepe.`
        );
    // const { outline } = doc;

    // Add a top-level bookmark


    // // Add a sub-section
    // top.addItem('Sub-section');



    const label = data.map((item: any) => item.nama)

    const value = data.map((item: any) => item._count.produk)

    doc.lineCap('butt')
        .moveTo(150, 135)
        .lineTo(150, label.length * 20 + 135)
        .stroke()



    function textInRowFirst(doc: any, text: string, heigth: number, justify = 'justify', x = 30) {
        doc.y = heigth;
        doc.x = x || 30;
        doc.fillColor('black')
        doc.text(text, {
            paragraphGap: 5,
            indent: 5,
            align: justify,
            columns: 1,
        });
        return doc
    }


    function row(doc: any, heigth: number) {
        doc.lineJoin('miter')
            .rect(30, heigth, 500, 20)
            .stroke()
        return doc
    }

    let a = 115
    const str = [...label, '']
    str.forEach(() => {
        row(doc, a);
        a += 20
    })



    textInRowFirst(doc, 'Top Categories on Product', 120, 'center');

    const initialValue = 140;
    let currentValue = initialValue;

    label.forEach((item: any, index: any) => {
        textInRowFirst(doc, item, currentValue);
        currentValue += 20; // Tambahkan 20 pada setiap iterasi
    });

    const initialValue2 = 140;
    let currentValue2 = initialValue2;

    value.forEach((item: any, index: any) => {
        textInRowFirst(doc, `${item} product`, currentValue2, 'left', 155);
        currentValue2 += 20; // Tambahkan 20 pada setiap iterasi
    });


    doc.end();
}