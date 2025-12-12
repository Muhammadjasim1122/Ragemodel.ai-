function Header({ title = "Task Management" }) {
  return (
    <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
      {title}
    </h1>
  )
}

export default Header

