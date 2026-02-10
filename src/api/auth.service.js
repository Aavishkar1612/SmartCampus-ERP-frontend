export const loginApi = async (role) => {
  // Mock API response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        role,
        token: "mock-jwt-token",
      })
    }, 500)
  })
}
