import companiesRepository from '../repositories/companiesRepository.js';

export const postCompany = async (req, res, next) => {
    try {
        const companyId = await companiesRepository.addCompany(req.body);
        return res.status(201).json({
        status: 'success',
        message: 'Perusahaan berhasil ditambahkan',
        data: { id: companyId },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getCompanies = async (req, res, next) => {
    try {
        const companies = await companiesRepository.getCompanies();
        return res.status(200).json({
        status: 'success',
        data: { companies },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getCompanyById = async (req, res, next) => {
    try {
        const company = await companiesRepository.getCompanyById(req.params.id);
        return res.status(200).json({
        status: 'success',
        data: company,
        });
    } catch (error) {
        return next(error);
    }
    };

    export const putCompanyById = async (req, res, next) => {
    try {
        await companiesRepository.editCompanyById(req.params.id, req.body);
        return res.status(200).json({
        status: 'success',
        message: 'Perusahaan berhasil diperbarui',
        });
    } catch (error) {
        return next(error);
    }
    };

    export const deleteCompanyById = async (req, res, next) => {
    try {
        await companiesRepository.deleteCompanyById(req.params.id);
        return res.status(200).json({
        status: 'success',
        message: 'Perusahaan berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};