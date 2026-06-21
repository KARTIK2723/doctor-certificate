
import { useState } from "react";
import banner from "../assets/doctors-day-banner.jpg";
import upthinkLogo from "../assets/upthink-logo.png";
import { useNavigate } from "react-router-dom";


function Landing() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [pwd, setPwd] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="relative overflow-hidden bg-[oklch(0.69_0.18_45)]">
        <div className="h-[320px] bg-[oklch(0.69_0.18_45)] flex items-center justify-center">
          <img
            src={banner}
            alt="Doctors Day Banner"
            className="h-full w-auto object-contain"
          />
        </div>
      </div>

      <main className="flex-1 px-6 py-10 max-w-md w-full mx-auto flex flex-col">
        <div className="flex justify-center mb-10">
          <img
            src={upthinkLogo}
            alt="UPThink"
            className="h-24 w-auto object-contain"
          />
        </div>

        <form
          onSubmit={(e) => { e.preventDefault();navigate("/details"); }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 border-2 border-brand/40 rounded-lg px-4 py-3 bg-card">
            <span className="text-brand text-xl">👤</span>
            <input
              value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Enter Name" required
              className="flex-1 bg-transparent outline-none text-base"
            />
          </div>
          <div className="flex items-center gap-3 border-2 border-brand/40 rounded-lg px-4 py-3 bg-card">
            <span className="text-brand text-xl">✉️</span>
            <input
              type="password" value={pwd} onChange={(e) => setPwd(e.target.value)}
              placeholder="Enter Password" required
              className="flex-1 bg-transparent outline-none text-base"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-brand text-brand-foreground font-semibold text-lg py-3 rounded-lg shadow-md hover:opacity-95 active:scale-[0.99] transition"
          >
            Get Started
          </button>
        </form>
      </main>
    </div>
  );
  
}
export default Landing;




