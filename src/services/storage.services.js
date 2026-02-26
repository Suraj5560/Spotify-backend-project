import {ImageKit} from '@imagekit/nodejs';

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file) {
    const result = await ImageKitClient.files.upload({
        file,
        fileName: "music" + Date.now(),
        folder: "BACKEND_PROJECT/music"
    })

    return result
}

export {uploadFile}