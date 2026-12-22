import bookmarksRepository from '../repositories/bookmarksRepository.js';

export const postBookmark = async (req, res, next) => {
    try {
        const bookmarkId = await bookmarksRepository.addBookmark({
        userId: req.user.id,
        jobId: req.params.jobId,
        });

        return res.status(201).json({
        status: 'success',
        message: 'Bookmark berhasil ditambahkan',
        data: { id: bookmarkId },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getBookmarks = async (req, res, next) => {
    try {
        const bookmarks = await bookmarksRepository.getBookmarksByUserId(req.user.id);
        return res.status(200).json({
        status: 'success',
        data: { bookmarks },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getBookmarkById = async (req, res, next) => {
    try {
        const bookmark = await bookmarksRepository.getBookmarkById(req.params.jobId, req.params.id);
        return res.status(200).json({
        status: 'success',
        data: bookmark,
        });
    } catch (error) {
        return next(error);
    }
    };

    export const deleteBookmark = async (req, res, next) => {
    try {
        await bookmarksRepository.deleteBookmarkByUserAndJob(req.user.id, req.params.jobId);
        return res.status(200).json({
        status: 'success',
        message: 'Bookmark berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};