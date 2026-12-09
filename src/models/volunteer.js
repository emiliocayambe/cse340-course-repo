import db from "./db.js";

const addVolunteer = async (userId, projectId) => {
  const query = `
    INSERT INTO public.project_volunteer (user_id, project_id)
    VALUES ($1, $2)
    ON CONFLICT (user_id, project_id) DO NOTHING
    RETURNING user_id, project_id, created_at
  `;
  const queryParams = [userId, projectId];

  const result = await db.query(query, queryParams);

  if (process.env.ENABLE_SQL_LOGGING === "true") {
    console.log("Volunteer signup processed:", {
      userId,
      projectId,
      added: result.rows.length > 0,
    });
  }

  return result.rows[0] || null;
};

const removeVolunteer = async (userId, projectId) => {
  const query = `
    DELETE FROM public.project_volunteer
    WHERE user_id = $1 AND project_id = $2
    RETURNING user_id, project_id
  `;
  const queryParams = [userId, projectId];

  const result = await db.query(query, queryParams);

  if (process.env.ENABLE_SQL_LOGGING === "true") {
    console.log("Volunteer removed:", {
      userId,
      projectId,
      removed: result.rows.length > 0,
    });
  }

  return result.rows.length > 0;
};

const getProjectsByVolunteer = async (userId) => {
  const query = `
    SELECT 
      sp.project_id,
      sp.organization_id,
      sp.title,
      sp.description,
      sp.location,
      sp.date,
      o.name AS organization_name,
      pv.created_at AS volunteered_at
    FROM public.project_volunteer pv
    JOIN public.service_project sp ON pv.project_id = sp.project_id
    JOIN public.organization o ON sp.organization_id = o.organization_id
    WHERE pv.user_id = $1
    ORDER BY sp.date ASC
  `;
  const queryParams = [userId];

  const result = await db.query(query, queryParams);
  return result.rows;
};

const isUserVolunteering = async (userId, projectId) => {
  const query = `
    SELECT 1
    FROM public.project_volunteer
    WHERE user_id = $1 AND project_id = $2
  `;
  const queryParams = [userId, projectId];

  const result = await db.query(query, queryParams);
  return result.rows.length > 0;
};

export {
  addVolunteer,
  removeVolunteer,
  getProjectsByVolunteer,
  isUserVolunteering,
};
