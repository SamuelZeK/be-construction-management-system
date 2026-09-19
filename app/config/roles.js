const ROLES = {
  superadmin: {
    admins: {
      view: true,
      create: true,
      demote: true,
    },
    users: {
      create: true,
      promoteToAdmin: true,
      view: true,
    },
    projects: {
      view: true,
      create: true,
      update: true,
    },
    contractors: {
      view: true,
      remove: true,
      add: true,
    },
    crews: {
      view: true,
      remove: true,
      add: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  admin: {
    users: {
      create: true,
      view: true,
    },
    projects: {
      view: true,
      create: true,
      update: true,
    },
    contractors: {
      view: true,
      remove: true,
      add: true,
    },
    crews: {
      view: true,
      remove: true,
      add: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  contractor: {
    projects: {
      view: true,
    },
    crews: {
      view: true,
      remove: true,
    },
    instructions: {
      view: true,
      create: true,
    },
    platform: {
      access: true,
    },
  },
  crew: {
    instructions: {
      view: true,
    },
    platform: {
      access: true,
    },
  },
};

export default ROLES;
