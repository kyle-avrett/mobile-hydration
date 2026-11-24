import { NavLink } from 'react-router'

export default function Navbar() {
    return (
        <header className="flex shrink-0 justify-center p-4">
            <nav className="flex rounded-lg border border-gray-200 bg-white p-1">
                {[
                    { to: '/', name: 'Map' },
                    { to: '/integrations', name: 'Integrations' },
                    { to: '/flows', name: 'Flows' },
                ].map((view) => (
                    <NavLink
                        key={view.to}
                        to={view.to}
                        end
                        className={({ isActive }) => `rounded-md px-4 py-2
                            ${
                                isActive
                                    ? 'bg-gray-100 text-gray-950'
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {view.name}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}
