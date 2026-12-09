import { addVolunteer, removeVolunteer } from "../models/volunteer.js";

const volunteerForProject = async (req, res) => {
  const userId = req.session.user.user_id;
  const projectId = req.params.id || req.body.project_id;

  try {
    await addVolunteer(userId, projectId);
    req.flash("success", "You are now volunteering for this project!");
  } catch (error) {
    console.error("Error adding volunteer:", error);
    req.flash(
      "error",
      "Could not sign you up as a volunteer. Please try again.",
    );
  }

  res.redirect(`/project/${projectId}`);
};

const unvolunteerFromProject = async (req, res) => {
  const userId = req.session.user.user_id;
  const projectId = req.params.id || req.body.project_id;
  const redirectTo =
    typeof req.body.redirectTo === "string" &&
    req.body.redirectTo.startsWith("/") &&
    !req.body.redirectTo.startsWith("//")
      ? req.body.redirectTo
      : `/project/${projectId}`;

  try {
    await removeVolunteer(userId, projectId);
    req.flash("success", "You have been removed as a volunteer.");
  } catch (error) {
    console.error("Error removing volunteer:", error);
    req.flash("error", "Could not remove volunteer status. Please try again.");
  }

  res.redirect(redirectTo);
};

export { volunteerForProject, unvolunteerFromProject };
