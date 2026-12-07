import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { validateBody } from '../middleware/validate.js';
import {
  articlePayloadSchema,
  categoryPayloadSchema,
  collectionPayloadSchema,
  enquiryStatusSchema,
  productPayloadSchema,
} from '../utils/validators.js';
import { getOverview } from '../controllers/adminController.js';
import { uploadProductImage } from '../controllers/uploadController.js';
import {
  adminCreateProduct,
  adminDeleteProduct,
  adminGetProducts,
  adminUpdateProduct,
} from '../controllers/productController.js';
import {
  adminCreateCategory,
  adminDeleteCategory,
  adminGetCategories,
  adminUpdateCategory,
} from '../controllers/categoryController.js';
import {
  adminCreateCollection,
  adminDeleteCollection,
  adminGetCollections,
  adminUpdateCollection,
} from '../controllers/collectionController.js';
import {
  adminCreateArticle,
  adminDeleteArticle,
  adminGetArticles,
  adminUpdateArticle,
} from '../controllers/articleController.js';
import { adminGetEnquiries, adminUpdateEnquiry } from '../controllers/enquiryController.js';
import { adminGetSubscribers, adminUpdateSubscriber } from '../controllers/newsletterController.js';

const router = Router();

router.use(requireAdmin);

router.get('/overview', getOverview);
router.post('/upload', uploadProductImage);

router.get('/products', adminGetProducts);
router.post('/products', validateBody(productPayloadSchema), adminCreateProduct);
router.put('/products/:id', validateBody(productPayloadSchema), adminUpdateProduct);
router.patch('/products/:id', validateBody(productPayloadSchema), adminUpdateProduct);
router.delete('/products/:id', adminDeleteProduct);

router.get('/categories', adminGetCategories);
router.post('/categories', validateBody(categoryPayloadSchema), adminCreateCategory);
router.put('/categories/:id', validateBody(categoryPayloadSchema), adminUpdateCategory);
router.patch('/categories/:id', validateBody(categoryPayloadSchema), adminUpdateCategory);
router.delete('/categories/:id', adminDeleteCategory);

router.get('/collections', adminGetCollections);
router.post('/collections', validateBody(collectionPayloadSchema), adminCreateCollection);
router.put('/collections/:id', validateBody(collectionPayloadSchema), adminUpdateCollection);
router.delete('/collections/:id', adminDeleteCollection);

router.get('/articles', adminGetArticles);
router.post('/articles', validateBody(articlePayloadSchema), adminCreateArticle);
router.put('/articles/:id', validateBody(articlePayloadSchema), adminUpdateArticle);
router.delete('/articles/:id', adminDeleteArticle);

router.get('/enquiries', adminGetEnquiries);
router.patch('/enquiries/:id', validateBody(enquiryStatusSchema), adminUpdateEnquiry);

router.get('/newsletter', adminGetSubscribers);
router.patch('/newsletter/:id', adminUpdateSubscriber);

export default router;
