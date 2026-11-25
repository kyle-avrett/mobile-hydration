import { NavLink } from 'react-router'

import xIcon from '~/assets/x.svg'

interface NavbarProps {
    hasSelection: boolean
    onClear: () => void
}

export default function Navbar({ hasSelection, onClear }: NavbarProps) {
    return (
        <header className="flex shrink-0 justify-center px-14 py-4">
            <div className="relative w-72 max-w-full">
                <nav className="flex rounded-lg border-2 border-stone-300 bg-white p-1">
                    {[
                        { to: '/', name: 'Map' },
                        { to: '/integrations', name: 'Integrations' },
                        { to: '/flows', name: 'Flows' },
                    ].map((view) => (
                        <NavLink
                            key={view.to}
                            to={view.to}
                            end
                            className={({
                                isActive,
                            }) => `flex-1 rounded-md px-2 py-2 text-center
                            text-sm sm:px-4 sm:text-base
                            ${isActive ? 'bg-stone-200 text-gray-950' : 'text-gray-600'}`}
                        >
                            {view.name}
                        </NavLink>
                    ))}
                </nav>
                {hasSelection && (
                    <button
                        type="button"
                        onClick={onClear}
                        title="Clear selection"
                        className="absolute top-1/2 left-full ml-2 grid size-10 -translate-y-1/2
                            cursor-pointer place-items-center rounded-lg border-2
                            border-stone-300 bg-white text-gray-600"
                    >
                        <span
                            className="block h-5 w-5 bg-current"
                            style={{ maskImage: `url("${xIcon}")` }}
                        />
                    </button>
                )}
            </div>
        </header>
    )
}
