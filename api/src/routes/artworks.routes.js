// TODO: Routing for artworks
import { Router } from 'express';
import { listArtworks, getArtwork, getArtworkImage, searchArtworks, getRandomArtwork } from '../controllers/artworks.controllers.js';

export const artworkRouter = Router();

artworkRouter.get('/', listArtworks);
artworkRouter.get('/search', searchArtworks);
artworkRouter.get('/image/:imageId', getArtworkImage);
artworkRouter.get('/random', getRandomArtwork);
artworkRouter.get('/:id', getArtwork);