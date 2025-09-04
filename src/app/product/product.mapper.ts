export const mapperProductData = (data: any) => {
    return data.map((item: any) => ({
        id: item.id,
        nama: item.nama,
        kode: item.kode,
        createdAt: new Date(item.createdAt),
        kategori: {
            id: item.kategori.id,
            nama: item.kategori.nama
        },
        stok: item.stok,
        foto: item.foto.map((fotoItem: any) => ({
            url: fotoItem.url,
            id: fotoItem.id
        }))
    }));
}