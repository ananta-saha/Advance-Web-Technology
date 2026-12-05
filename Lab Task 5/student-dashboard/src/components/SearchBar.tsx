
interface SearchBarProps {
    query: string,
    setQuery: (value: string) => void
}

export default function SearchBar({ query, setQuery }: SearchBarProps) {
    return (
        <div>
            <input
                type="text"
                placeholder="Search by name or major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    )
}