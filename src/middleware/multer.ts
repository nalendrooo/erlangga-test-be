import multer from 'multer'

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: any) {
        cb(null, 'public/assets/image-products')
    },
    filename: function (req: any, file: any, cb: any) {
        const timestamp = new Date().getTime()

        const namaFile = `${timestamp}-${file.originalname}`

        if (!req.body.namaFile) {
            req.body.namaFile = [];
        }

        req.body.namaFile.push(namaFile);

        cb(null, namaFile)
    },
})

export const upload = multer({ storage, limits: { fileSize: 3 * 1024 * 1024 } })