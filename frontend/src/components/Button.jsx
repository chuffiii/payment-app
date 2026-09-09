export function Button({ label, onClick }) {
    return <button 
                onClick={onClick} 
                type="button" 
                className="w-full text-white mr-4 px-3 py-1 bg-gray-800 hover:bg-gray-900 text-white rounded cursor-pointer">
                    {label}
            </button>
}