import * as productRepository from '../product/product.repository'
import * as categoryRepository from '../category/category.repository'
import * as usersRepository from '../users/users.repository'
import { QueryParams } from '../../interface';
import ExcelJS from 'exceljs';
import { Response } from 'express';
// import { PDFDocument, rgb } from 'pdf-lib';
import PDFDocument from 'pdfkit'
import fs from 'fs'
import { buildPDF } from './dashboard.helper';

interface GroupedData {
    [key: string]: { createdAt: string; total: number };
}

export const getDashboard = async () => {

    const countProduct = await productRepository._countProduct()
    const countCategory = await categoryRepository._countCategory()
    const countUser = await usersRepository._countUsers()

    return {
        users: countUser,
        products: countProduct,
        categories: countCategory
    }
}

export const getDashboardProduct = async () => {

    const totalProducts = await productRepository.getDashboardProduct()
    const formattedResults = totalProducts.map(item => ({
        createdAt: new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(item.createdAt)),
        total: item._count.id,
    }));

    const groupedData = formattedResults.reduce((acc, curr) => {
        const date = curr.createdAt;

        if (!acc[date]) {
            acc[date] = { createdAt: date, total: 0 };
        }

        acc[date].total += curr.total;

        return acc;
    }, {} as GroupedData);

    const result = Object.values(groupedData);

    return result;
}

export const getDownloadProduct = async (res: Response, query: QueryParams) => {
    try {

        const produkData = await productRepository.getProduct(query);

        // Buat workbook dan worksheet baru
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Produk');

        // Definisikan kolom untuk worksheet
        worksheet.columns = [
            { header: 'Id', key: 'id', width: 10 },
            { header: 'Nama Produk', key: 'nama', width: 30 },
            { header: 'Kode', key: 'kode', width: 25 },
            { header: 'Kategori', key: 'kategori', width: 25 },
            { header: 'Stok', key: 'stok', width: 10 },
            { header: 'Tanggal Registerasi', key: 'createdAt', width: 20 },
        ];

        // Tambahkan data ke worksheet
        produkData.forEach((produk, index) => {
            const row = worksheet.addRow({
                id: produk.id,
                nama: produk.nama,
                kode: produk.kode,
                kategori: produk.kategori.nama,
                stok: produk.stok?.jumlah || 0,
                createdAt: new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(produk.createdAt))
            });

            // Atur format kolom
            row.eachCell({ includeEmpty: true }, (cell) => {
                cell.alignment = { horizontal: 'left' };
            });
        });

        worksheet.getRow(1).eachCell((cell) => {
            cell.alignment = { horizontal: 'left' };
        });

        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=' + `List-Produk-(${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date())}).xlsx`
        );


        await workbook.xlsx.write(res);


        res.end();
    } catch (error) {
        console.error('Error generating Excel file', error);
        res.status(500).send('Error generating Excel file');
    }
}



export const getDownloadReport = async (res: Response, query: QueryParams) => {
    try {
        // const products = await productRepository.getProduct(query);
        const categories = await categoryRepository.getCategory(query);

        const stream = res.writeHead(200, {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment;filename=Laporan-(${new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date())}).pdf`,
        });

        buildPDF(
            (bufferPdf: Buffer) => stream.write(bufferPdf),
            () => stream.end(),
            categories
        );
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while generating the report.' });
    }
}
