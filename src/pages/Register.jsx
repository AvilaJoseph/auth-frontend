import { useState } from "react";

export function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        console.log('Datos listos para enviar:', { name, email, password });
    };

    return (
        <div className="flex h-screen lg:p-6 gap-4 bg-[#fcfafa]">
            <div className="hidden lg:block md:flex-1 bg-blue-500 rounded-lg">
            </div>

            <div className="flex-1 flex flex-col h-full">
                <div className="px-[5%] sm:px-[15%] lg:px-[10%] py-6 flex flex-col justify-between h-full w-full max-w-xl mx-auto">

                    <div className="flex-1 flex flex-col justify-center w-full">
                        <div className="mb-8">
                            <h3 className="font-normal text-3xl text-gray-900 mb-1">Create your account</h3>
                            <p className="text-gray-500">Please enter your details to get started</p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col">
                                <label className="flex flex-col gap-2 font-medium text-gray-700">
                                    Full Name
                                    <input
                                        type="text"
                                        name="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="John Doe"
                                        required
                                    />
                                </label>
                            </div>

                            <div className="flex flex-col">
                                <label className="flex flex-col gap-2 font-medium text-gray-700">
                                    Email
                                    <input
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </label>
                            </div>

                            <div className="flex flex-col">
                                <label className="flex flex-col gap-2 font-medium text-gray-700">
                                    Password
                                    <input
                                        type="password"
                                        name="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="••••••••"
                                        required
                                    />
                                </label>
                            </div>

                            <div className="flex flex-col">
                                <label className="flex flex-col gap-2 font-medium text-gray-700">
                                    Confirm Password
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="••••••••"
                                        required
                                    />
                                </label>
                            </div>

                            <div className="flex flex-row justify-between items-center my-2">
                                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
                                    <input
                                        type="checkbox"
                                        name="acceptTerms"
                                        required
                                        className="rounded text-blue-500 focus:ring-blue-500"
                                    />
                                    I agree to the Terms & Conditions
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-blue-500 text-white py-2 rounded-md font-medium hover:bg-blue-600 transition-colors mt-2">
                                Sign Up
                            </button>
                        </form>
                    </div>

                    <div className="text-center pt-4">
                        <p className="text-sm text-gray-400">
                            By creating an account, you agree to our <span className="underline cursor-pointer">Terms of Use</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}