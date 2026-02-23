import Image from 'next/image';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e7d1f5] to-[#c7b0e6]">
      <div className="w-[900px] h-[600px] bg-white rounded-3xl shadow-xl flex overflow-hidden">
        {/* Left: Astronaut + Text */}
        <div className="w-1/2 bg-[#a47cf3] flex flex-col justify-between p-10 relative">
          <div>
            <span className="text-white text-lg font-semibold">Astro</span>
            <h1 className="mt-16 text-white text-3xl font-bold leading-tight">Exploring new frontiers, one step at a Time.</h1>
          </div>
          <div className="flex justify-center items-end h-full">
            <Image src="/astronauta.jpg" alt="Astronaut" width={300} height={300} className="object-contain" />
          </div>
          <span className="text-white text-xs mt-4">Beyond Earth's grasp</span>
        </div>
        {/* Right: Form */}
        <div className="w-1/2 flex flex-col justify-center px-16 relative">
          <span className="absolute top-8 right-8 text-sm text-gray-500">Already a member? <a href="#" className="text-[#6c3fcf] font-semibold">Sign in</a></span>
          <h2 className="text-3xl font-bold mb-8">Create Account</h2>
          <div className="flex gap-4 mb-6">
            <button className="flex-1 bg-[#6c3fcf] text-white py-2 rounded-full shadow-md font-semibold">G Sign up with Google</button>
            <button className="flex-1 bg-[#e7d1f5] text-[#6c3fcf] py-2 rounded-full shadow-md font-semibold">with Facebook</button>
          </div>
          <span className="text-gray-400 text-sm mb-4">Or sign up using your email address</span>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Name" className="bg-[#f5f3fa] rounded-full px-4 py-2 text-sm" />
            <input type="text" placeholder="Email or Phone no." className="bg-[#f5f3fa] rounded-full px-4 py-2 text-sm" />
            <input type="text" placeholder="Username" className="bg-[#f5f3fa] rounded-full px-4 py-2 text-sm" />
            <input type="password" placeholder="Password" className="bg-[#f5f3fa] rounded-full px-4 py-2 text-sm" />
            <div className="flex items-center mt-2">
              <input type="checkbox" id="terms" className="mr-2" />
              <label htmlFor="terms" className="text-xs text-gray-500">I agree to all terms and Privacy Policy</label>
            </div>
            <button type="submit" className="bg-[#2d1457] text-white rounded-full py-2 mt-4 font-semibold text-lg shadow-md">Sign up</button>
          </form>
          <span className="mt-6 text-xs text-gray-500">Already have an account? <a href="#" className="text-[#6c3fcf] font-semibold">Log in</a></span>
        </div>
      </div>
    </div>
  );
}
