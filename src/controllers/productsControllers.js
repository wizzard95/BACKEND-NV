import ProductModel from '../models/ProductModel.js'

// crear producto
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, imageUrl } = req.body

        const product = await ProductModel.create({
            name,
            description,
            price,
            stock,
            imageUrl,
        })

        return res
            .status(201)
            .json({ message: 'Producto creado exitosamente', product })
    } catch (error) {
        return res.status(500).json({ message: 'Error al crear el producto' })
    }
}

// actualizar producto
export const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await ProductModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Producto no encontrado' })
        }
        return res.status(200).json(updatedProduct)
    } catch (error) {
        return res.status(500).json({ message: 'Error al actualizar producto' })
    }
}

//* Obtener producto por ID
export const getProductById = async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id)
        return res.status(200).json(product)
    } catch (error) {
        return res.status(500).json({ message: 'Error al obtener el producto' })
    }
}

//* Obtener todos los productos
export const getAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find()
        return res.status(200).json(products)
    } catch (error) {
        return res
            .status(500)
            .json({ message: 'Error al obtener los productos' })
    }
}

//* Eliminar un producto por ID
export const deleteProduct = async (req, res) => {
    try {
        const product = await ProductModel.findByIdAndDelete(req.params.id)
        return res.status(200).json(product)
    } catch (error) {
        return res
            .status(500)
            .json({ message: 'Error al eliminar el producto' })
    }
}
