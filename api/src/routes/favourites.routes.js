// TODO: Routing for the favourites

import { Router } from "express";
import { createFavouriteController, findFavouritesController, getFavouriteById, updateFavouriteController,  deleteFavouriteController} from '../controllers/favourites.controllers.js';
import { requireAuth } from '../middleware/require-auth.js';


export const favouritesRouter = Router();

// - /api/favourites
favouritesRouter.get('/', requireAuth, findFavouritesController);
favouritesRouter.get('/:id', getFavouriteById);
favouritesRouter.post('/', requireAuth, createFavouriteController);
favouritesRouter.patch('/:id', requireAuth, updateFavouriteController);
favouritesRouter.delete('/:id', requireAuth, deleteFavouriteController);
