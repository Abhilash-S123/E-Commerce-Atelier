import Order from "../models/orderModel.js";
import User from "../models/userModel.js";

const addOrder = async (req, res, next) => {
  try {
    const { userId, items, totalAmount, status } = req.body;
    if ((!userId || !items || !totalAmount || !status)) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }

    const order = await Order.create({ userId, items, totalAmount, status });
    res.status(201).json({ status: true, order });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('User');
    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, order });
  } catch (error) {
    next(error);
  }
};

const updateStatusById = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, order });
  } catch (error) {
    next(error);
  }
};

export { addOrder, getOrderById, updateStatusById };
