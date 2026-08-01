const {ImageKit} = require('@imagekit/nodejs')

const imageKit = new ImageKit({
    privateKey: process.env.IMAGREKIT
})

async function uploadImage(buffers) {

    const response  = imageKit.files.upload({
        file: buffers.toString("base64"),
        fileName: "image.jpg"
    })
    return response;
    
}

module.exports = uploadImage
