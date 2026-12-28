export function getUser(req, res) {
  res.status(200).json({
    data: {
      name: "nishant",
      email: "nishant@example.com",
      age: 24,
    },
  });
}

export function getUsers(req, res) {}

export function createUser(req, res) {}

export function updateUser(req, res) {}

export function deleteUser(req, res) {}

export function blockUser(req, res) {}

// export default {
//   getUser,
//   getUsers,
//   createUser,
//   updateUser,
//   deleteUser,
//   blockUser,
// };
