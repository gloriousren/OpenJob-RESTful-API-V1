import usersRepository from '../repositories/usersRepository.js';

export const postUser = async (req, res, next) => {
    try {
        const userId = await usersRepository.addUser(req.body);
        return res.status(201).json({
        status: 'success',
        message: 'User berhasil ditambahkan',
        data: { id: userId },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getUserById = async (req, res, next) => {
    try {
        const user = await usersRepository.getUserById(req.params.id);
        return res.status(200).json({
        status: 'success',
        data: user,
        });
    } catch (error) {
        return next(error);
    }
};