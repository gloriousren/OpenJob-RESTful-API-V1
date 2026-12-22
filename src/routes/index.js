import express from 'express';
import usersRoutes from './usersRoutes.js';
import authenticationRoutes from './authenticationRoutes.js';
import companiesRoutes from './companiesRoutes.js';
import categoriesRoutes from './categoriesRoutes.js';
import jobsRoutes from './jobsRoutes.js';
import applicationsRoutes from './applicationsRoutes.js';
import bookmarksRoutes from './bookmarksRoutes.js';
import profileRoutes from './profileRoutes.js';

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/authentications', authenticationRoutes);
router.use('/companies', companiesRoutes);
router.use('/categories', categoriesRoutes);
router.use('/jobs', jobsRoutes);
router.use('/applications', applicationsRoutes);
router.use('/bookmarks', bookmarksRoutes);
router.use('/profile', profileRoutes);

export default router;