import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        const dbURI = process.env.MONGO_DB_URI
        console.log('URI siendo usada:', dbURI)

        await mongoose.connect(dbURI, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            retryWrites: true,
            w: 'majority',
        })
        console.log('Conectado a MongoDB')
    } catch (error) {
        console.error('Error al conectarse a MongoDB:', error.message || error)
        process.exit(1)
    }
}

export const disconnectDB = async () => {
    try {
        await mongoose.disconnect()
        console.log('Base de datos MongoDB desaconectada')
    } catch (error) {
        console.error('Error al desconectar desde MongoDB:', error)
    }
}
