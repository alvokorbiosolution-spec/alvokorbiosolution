import { NextResponse } from 'next/server';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, HeadingLevel, AlignmentType, BorderStyle, WidthType } from 'docx';

import {ultiGlowCategories, ultiWellCategories} from '@/data/brand-catalogue';

export async function GET(request: Request) {
  const glow = new URL(request.url).searchParams.get('brand') === 'ultiglow';
  const productCategories = glow ? ultiGlowCategories : [...ultiWellCategories, ...ultiGlowCategories];
  const brand = glow ? 'UltiGlow™' : 'UltiWell® & UltiGlow™';
  const file = glow ? 'UltiGlow' : 'Alvokor';

  const children: (Paragraph | Table)[] = [];

  // Title
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: brand + ' Product Catalogue 2026',
          bold: true,
          size: 48,
          color: 'A1BA80',
        }),
      ],
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    })
  );

  // Subtitle
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'Confirm current formulation, specifications and availability before ordering.',
          size: 24,
          color: '666666',
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  // Company Info
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'Shanghai Alvokor Biotechnology Co., Ltd.',
          size: 22,
          color: '333333',
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'www.alvokorbiosolution.com | info@alvokorbio.com',
          size: 20,
          color: '666666',
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 600 },
    })
  );

  // Product Categories
  productCategories.forEach((cat) => {
    // Category Header
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: cat.category,
            bold: true,
            size: 28,
            color: 'A1BA80',
          }),
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 100 },
      })
    );

    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: cat.products.length + ' products',
            italics: true,
            size: 20,
            color: '666666',
          }),
        ],
        spacing: { after: 200 },
      })
    );

    // Products Table
    const tableRows = [
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'Product Name', bold: true, size: 20 })],
              }),
            ],
            width: { size: 40, type: WidthType.PERCENTAGE },
          }),
          new TableCell({
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'Listed ingredients', bold: true, size: 20 })],
              }),
            ],
            width: { size: 60, type: WidthType.PERCENTAGE },
          }),
        ],
      }),
    ];

    cat.products.forEach((product) => {
      tableRows.push(
        new TableRow({
          children: [
            new TableCell({
              children: [
                new Paragraph({
                  children: [new TextRun({ text: product.name, size: 20 })],
                }),
              ],
            }),
            new TableCell({
              children: [
                new Paragraph({
                  children: [new TextRun({ text: product.ingredients.join(', '), size: 18 })],
                }),
              ],
            }),
          ],
        })
      );
    });

    children.push(
      new Table({
        rows: tableRows,
        width: { size: 100, type: WidthType.PERCENTAGE },
      })
    );

    children.push(new Paragraph({ spacing: { after: 200 } }));
  });

  // Contact Section
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'Contact Us',
          bold: true,
          size: 28,
          color: 'A1BA80',
        }),
      ],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'For OEM/ODM services, bulk ingredient supply, and partnership inquiries:',
          size: 20,
        }),
      ],
      spacing: { after: 100 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({ text: 'Email: ', size: 20 }),
        new TextRun({ text: 'info@alvokorbio.com', size: 20, color: 'A1BA80' }),
      ],
      spacing: { after: 50 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({ text: 'Phone/WhatsApp: ', size: 20 }),
        new TextRun({ text: '+86 13918629532', size: 20 }),
      ],
      spacing: { after: 50 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({ text: 'Website: ', size: 20 }),
        new TextRun({ text: 'www.alvokorbiosolution.com', size: 20, color: 'A1BA80' }),
      ],
      spacing: { after: 50 },
    })
  );

  children.push(
    new Paragraph({
      children: [
        new TextRun({ text: 'Address: ', size: 20 }),
        new TextRun({
          text: 'Room 207-2, No. 20 Jiafeng Road, Shanghai Free Trade Zone, Pudong District, Shanghai, China',
          size: 18,
        }),
      ],
      spacing: { after: 300 },
    })
  );

  // Copyright
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: '© 2026 Alvokor Biotechnology. All rights reserved.',
          size: 18,
          color: '999999',
        }),
      ],
      alignment: AlignmentType.CENTER,
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'attachment; filename="' + file + '-Product-Catalogue-2026.docx"',
    },
  });
}
