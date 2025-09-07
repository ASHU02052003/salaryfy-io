import { Link, NavLink } from "react-router-dom";

function NavItem({to, children}) {
  return (
    <NavLink to={to} className={({isActive}) =>
      "px-3 py-2 rounded-md text-sm font-medium " + (isActive?"bg-slate-100 dark:bg-slate-800":"hover:bg-slate-50 dark:hover:bg-slate-800")
    }>
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">Salaryfy.io</Link>
        <ul className="flex gap-6 items-center">
          <li><NavItem to="/">Home</NavItem></li>
          <li><NavItem to="/salary">Salary</NavItem></li>
          <li><NavItem to="/tax">Tax Info</NavItem></li>
          <li><NavItem to="/education">Education</NavItem></li>
          <li>
            <Link to="/salary" className="ml-4 inline-block bg-white text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Try Calculator</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
