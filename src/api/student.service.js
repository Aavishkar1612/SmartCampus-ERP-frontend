export const getStudents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Rahul Sharma", class: "10-A", status: "Active" },
        { id: 2, name: "Sneha Patil", class: "9-B", status: "Active" },
        { id: 3, name: "Amit Verma", class: "10-C", status: "Inactive" },
      ])
    }, 500)
  })
}
