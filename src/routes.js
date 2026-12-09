import express from "express";
import { showHomePage } from "./controllers/index.js";
import {
  showOrganizationsPage,
  showOrganizationDetailsPage,
  showNewOrganizationForm,
  processNewOrganizationForm,
  organizationValidation,
  showEditOrganizationForm,
  processEditOrganizationForm,
} from "./controllers/organizations.js";
import {
  showProjectsPage,
  showProjectDetailsPage,
  showNewProjectForm,
  processNewProjectForm,
  projectValidation,
  showEditProjectForm,
  processEditProjectForm,
} from "./controllers/projects.js";
import {
  showCategoriesPage,
  showCategoryDetailsPage,
  showAssignCategoriesForm,
  processAssignCategoriesForm,
  showNewCategoryForm,
  categoryValidation,
  processNewCategoryForm,
  showEditCategoryForm,
  processEditCategoryForm,
} from "./controllers/categories.js";

import {
  showUserRegistrationForm,
  processUserRegistrationForm,
  processLoginForm,
  processLogout,
  showLoginForm,
  showDashboard,
  requireLogin,
  requireRole,
  showUsersPage,
} from "./controllers/users.js";

import {
  volunteerForProject,
  unvolunteerFromProject,
} from "./controllers/volunteer.js";

import { testErrorPage } from "./controllers/errors.js";

const router = express.Router();
router.get("/", showHomePage);
router.get("/organizations", showOrganizationsPage);
router.get("/organization/:id", showOrganizationDetailsPage);
router.get("/projects", showProjectsPage);
router.get("/project/:id", showProjectDetailsPage);
router.get("/categories", showCategoriesPage);
router.get("/category/:id", showCategoryDetailsPage);
router.get("/users", requireRole("admin"), showUsersPage);
// Route for new organization page
router.get("/new-organization", requireRole("admin"), showNewOrganizationForm);

// Route to display the edit organization form
router.get(
  "/edit-organization/:id",
  requireRole("admin"),
  showEditOrganizationForm,
);

// Route to handle the edit organization form submission
router.post(
  "/edit-organization/:id",
  requireRole("admin"),
  organizationValidation,
  processEditOrganizationForm,
);

// Route to handle new organization form submission
router.post(
  "/new-organization",
  requireRole("admin"),
  organizationValidation,
  processNewOrganizationForm,
);

// Route to handle the edit projectform submission
router.post(
  "/edit-project/:id",
  requireRole("admin"),
  projectValidation,
  processEditProjectForm,
);
// Route for new project page
router.get("/new-project", requireRole("admin"), showNewProjectForm);

// Route for show edit project form
router.get("/edit-project/:id", requireRole("admin"), showEditProjectForm);

// Route to handle new project form submission
router.post(
  "/new-project",
  requireRole("admin"),
  projectValidation,
  processNewProjectForm,
);

// Routes to handle the assign categories to project form
router.get(
  "/assign-categories/:projectId",
  requireRole("admin"),
  showAssignCategoriesForm,
);

router.post(
  "/assign-categories/:projectId",
  requireRole("admin"),
  processAssignCategoriesForm,
);

// Route for new category page
router.get("/new-category", requireRole("admin"), showNewCategoryForm);
// Route to handle new category form submission
router.post(
  "/new-category",
  requireRole("admin"),
  categoryValidation,
  processNewCategoryForm,
);
// Route for show edit category form
router.get("/edit-category/:id", requireRole("admin"), showEditCategoryForm);
// Route to handle the edit projectform submission
router.post(
  "/edit-category/:id",
  requireRole("admin"),
  categoryValidation,
  processEditCategoryForm,
);

//error'handling routes
router.get("/test-error", testErrorPage);

// User registration routes
router.get("/register", showUserRegistrationForm);
router.post("/register", processUserRegistrationForm);

// User login routes
router.get("/login", showLoginForm);
router.post("/login", processLoginForm);
router.get("/logout", processLogout);

// Protected dashboard route
router.get("/dashboard", requireLogin, showDashboard);

// Volunteer routes
router.post("/volunteer/:id", requireLogin, volunteerForProject);
router.post("/unvolunteer/:id", requireLogin, unvolunteerFromProject);

export default router;
