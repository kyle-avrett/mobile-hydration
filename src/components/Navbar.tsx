import { NavLink } from 'react-router'

export default function Navbar() {
    return (
        <header className="flex shrink-0 justify-center p-4">
            <nav className="flex w-72 max-w-full rounded-lg border-2 border-stone-300 bg-white p-1">
                {[
                    { to: '/', name: 'Map' },
                    { to: '/integrations', name: 'Integrations' },
                    { to: '/flows', name: 'Flows' },
                ].map((view) => (
                    <NavLink
                        key={view.to}
                        to={view.to}
                        end
                        className={({ isActive }) => `flex-1 rounded-md px-4 py-2 text-center
                            ${isActive ? 'bg-stone-200 text-gray-950' : 'text-gray-600'}`}
                    >
                        {view.name}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}
