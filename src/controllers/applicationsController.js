import applicationsRepository from '../repositories/ApplicationsRepository.js';

export const postApplication = async (req, res, next) => {
    try {
        const userId = req.body.user_id || req.user.id;
        const { job_id, status } = req.body;
        const applicationId = await applicationsRepository.addApplication({
        user_id: userId,
        job_id,
        status,
        });

        return res.status(201).json({
        status: 'success',
        message: 'Lamaran berhasil dikirim',
        data: { id: applicationId },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getApplications = async (req, res, next) => {
    try {
        const applications = await applicationsRepository.getApplications();
        return res.status(200).json({
        status: 'success',
        data: { applications },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getApplicationById = async (req, res, next) => {
    try {
        const application = await applicationsRepository.getApplicationById(req.params.id);
        return res.status(200).json({
        status: 'success',
        data: application,
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getApplicationsByUserId = async (req, res, next) => {
    try {
        const applications = await applicationsRepository.getApplicationsByUserId(req.params.userId);
        return res.status(200).json({
        status: 'success',
        data: { applications },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getApplicationsByJobId = async (req, res, next) => {
    try {
        const applications = await applicationsRepository.getApplicationsByJobId(req.params.jobId);
        return res.status(200).json({
        status: 'success',
        data: { applications },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const putApplicationStatusById = async (req, res, next) => {
    try {
        await applicationsRepository.editApplicationStatusById(req.params.id, req.body.status);
        return res.status(200).json({
        status: 'success',
        message: 'Status lamaran berhasil diperbarui',
        });
    } catch (error) {
        return next(error);
    }
    };

    export const deleteApplicationById = async (req, res, next) => {
    try {
        await applicationsRepository.deleteApplicationById(req.params.id);
        return res.status(200).json({
        status: 'success',
        message: 'Lamaran berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};