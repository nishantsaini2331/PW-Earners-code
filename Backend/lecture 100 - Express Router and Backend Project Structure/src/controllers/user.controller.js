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

export function createUser(req, res) {
  const { name, email, age } = req.body;

  if (!name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  if (name.trim().length > 1) {
    return res.status(400).json({
      success: false,
      message: "Name atleast 2 character long",
    });
  }

  if (!email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  if (email.trim().includes["@"]) {
    return res.status(400).json({
      success: false,
      message: "Invalid Email.",
    });
  }
}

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
