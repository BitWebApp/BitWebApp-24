import { Router } from "express";
import {
  allotMentorFromStatus,
  getApplicationStatus,
  undoRejectionFromStatus,
} from "../controllers/applicationStatus.controller.js";
import { getPlatformSummary } from "../controllers/platformSummary.controller.js";
import {
  createBatchAdmin,
  deleteAdmin,
  getAllAdmins,
  getAllMajorProjects,
  getAllMinorProjects,
  getAllProfessors,
  getBatchStats,
  getCurrendAdmin,
  getUnverifiedUsers,
  loginAdmin,
  logoutAdmin,
  reassignMajorMentor,
  registerAdmin,
  rejectUser,
  updateAdmin,
  verifyUser,
  resetSummerTrainingSeats,
  searchStudentForRemoval,
  removeStudentRecord,
  getStudentMarks,
  unfreezeStudentMarks,
} from "../controllers/admin.controller.js";
import { addbacklogSubject } from "../controllers/backlog.controller.js";
import {
  verifyAdmin,
  verifyMasterAdmin,
} from "../middlewares/auth.middleware.js";
import { Admin } from "../models/admin.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import {
  addCompany,
  assignCompany,
  getAllCompanies,
} from "../controllers/company.controller.js";
import {
  downloadUserImportTemplate,
  getMailQuotaStatus,
  importUsersFromCSV,
  listPendingWelcomeMails,
  previewUserImport,
  registerUserByAdmin,
  sendWelcomeMails,
} from "../controllers/userImport.controller.js";
import {
  getAdminRemovalRequests,
  getPendingRemovalCount,
  reviewRemovalRequest,
} from "../controllers/groupRemoval.controller.js";
import { singleCSV } from "../middlewares/csvUpload.middleware.js";
const router = Router();

/**
 * Bootstrap guard middleware - allows registration only when no admins exist.
 * This prevents unauthorized admin creation after initial setup.
 */
const bootstrapGuard = asyncHandler(async (req, res, next) => {
  const adminCount = await Admin.countDocuments();
  if (adminCount > 0) {
    throw new ApiError(
      403,
      "Admin registration is disabled. Please contact an existing admin."
    );
  }
  next();
});

// Public routes
router.route("/register").post(bootstrapGuard, registerAdmin);
router.route("/login").post(loginAdmin);

// Protected routes (any admin)
router.route("/unverifiedUsers").get(verifyAdmin, getUnverifiedUsers);
router.route("/verifyUser").patch(verifyAdmin, verifyUser);
router.route("/logout").post(verifyAdmin, logoutAdmin);
router.route("/get-admin").get(verifyAdmin, getCurrendAdmin);
router.route("/add-backlog").post(verifyAdmin, addbacklogSubject);
router.route("/rejectUser").patch(verifyAdmin, rejectUser);
router.route("/add-company").post(verifyAdmin, addCompany);
router.route("/get-companies").get(getAllCompanies);
router.route("/assign-company").post(verifyAdmin, assignCompany);
router.route("/get-minor-projects").get(verifyAdmin, getAllMinorProjects);
router.route("/get-major-projects").get(verifyAdmin, getAllMajorProjects);
router.route("/batch-stats").get(verifyAdmin, getBatchStats);
router.route("/platform-summary").get(verifyAdmin, getPlatformSummary);
// Students not applied / not allotted yet, with faculty preferences
router.route("/application-status").get(verifyAdmin, getApplicationStatus);
router
  .route("/application-status/allot")
  .post(verifyAdmin, allotMentorFromStatus);
router
  .route("/application-status/undo-rejection")
  .post(verifyAdmin, undoRejectionFromStatus);

// Group removal requests (Batch Admin & Master Admin)
router
  .route("/group-removal-requests")
  .get(verifyAdmin, getAdminRemovalRequests);
router
  .route("/group-removal-requests/pending-count")
  .get(verifyAdmin, getPendingRemovalCount);
router
  .route("/review-group-removal-request")
  .post(verifyAdmin, reviewRemovalRequest);

// User onboarding: CSV bulk import + single registration
router
  .route("/user-import/template")
  .get(verifyAdmin, downloadUserImportTemplate);
router
  .route("/user-import/preview")
  .post(verifyAdmin, singleCSV("file"), previewUserImport);
router
  .route("/user-import/import")
  .post(verifyAdmin, singleCSV("file"), importUsersFromCSV);
router.route("/user-import/register").post(verifyAdmin, registerUserByAdmin);
router.route("/user-import/pending").get(verifyAdmin, listPendingWelcomeMails);
router.route("/user-import/quota").get(verifyAdmin, getMailQuotaStatus);
router.route("/user-import/send-mails").post(verifyAdmin, sendWelcomeMails);

// Master admin only routes
router.route("/admins").get(verifyMasterAdmin, getAllAdmins);
router.route("/admins/create").post(verifyMasterAdmin, createBatchAdmin);
router.route("/admins/:adminId").patch(verifyMasterAdmin, updateAdmin);
router.route("/admins/:adminId").delete(verifyMasterAdmin, deleteAdmin);
router.route("/reset-summer-seats").post(verifyMasterAdmin, resetSummerTrainingSeats);
router.route("/get-all-professors").get(verifyMasterAdmin, getAllProfessors);
router.route("/reassign-major-mentor").post(verifyMasterAdmin, reassignMajorMentor);

// Student record removal (when student leaves institute)
router
  .route("/students/search")
  .get(verifyMasterAdmin, searchStudentForRemoval)
  .post(verifyMasterAdmin, searchStudentForRemoval);
router
  .route("/students/remove")
  .delete(verifyMasterAdmin, removeStudentRecord)
  .post(verifyMasterAdmin, removeStudentRecord);

// Unfreeze and clear a student's group project marks
router.route("/marks/search").get(verifyMasterAdmin, getStudentMarks);
router.route("/marks/unfreeze").post(verifyMasterAdmin, unfreezeStudentMarks);

export default router;
