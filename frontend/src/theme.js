export function useTheme(dark) {
    return {
        bg: dark ? "bg-[#0A0E1A]" : "bg-[#F8FAFB]",
        card: dark ? "bg-[#131825]" : "bg-white",
        cardB: dark ? "bg-[#1A1F2E]" : "bg-gray-50",
        hover: dark ? "hover:bg-[#1A1F2E]" : "hover:bg-gray-50",
        text: dark ? "text-gray-100" : "text-gray-900",
        muted: dark ? "text-gray-400" : "text-gray-600",
        border: dark ? "border-[#1E2433]" : "border-gray-200",
        input: dark ? "bg-[#0A0E1A] border-[#1E2433] text-gray-100" : "bg-white border-gray-200 text-gray-900",
        sidebar: dark ? "bg-[#0F1419]" : "bg-white",
    };
}
