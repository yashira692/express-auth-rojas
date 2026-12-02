import User from '../models/User.js';

export const userRepository = {
  getAll: () => User.find(),
  getById: (id) => User.findById(id),
  getByEmail: (email) => User.findOne({ email: email.toLowerCase() }),
  create: (data) => User.create(data)
};
