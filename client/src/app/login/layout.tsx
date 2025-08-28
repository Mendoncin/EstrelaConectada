export default function LoginLayout({children}: Readonly<{children: React.ReactNode;}>) {
    return (
        <div className="w-full h-full flex items-center justify-center bg-gray-900">
        {children}
        </div>
    );
    }
    