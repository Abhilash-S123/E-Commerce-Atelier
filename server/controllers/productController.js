const getAllProduct = async (req, res, next) => {
      try {
        
      } catch (error) {
        
      }
}

const addProduct = async (req, res, next) => {
    try {
        const {name, description, price, image, category} = req.body
        res.status(201).json({status: true})
    } catch (error) {
        next(error)
    }
    
}

export {getAllProduct, addProduct}