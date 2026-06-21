
import { useState } from "react";
import banner from "../assets/doctors-day-banner.jpg";
import upthinkLogo from "../assets/upthink-logo.png";
import { useNavigate } from "react-router-dom";

function Details() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [years, setYears] = useState("");
  const [patients, setPatients] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const onFile = (file: File | undefined) => {
    if (!file) return;

    // Max upload size: 5 MB
    const MAX_FILE_SIZE = 5 * 1024 * 1024;

    if (file.size > MAX_FILE_SIZE) {
      alert("Please upload an image smaller than 5 MB.");
      return;
    }

    // Only image files allowed
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image.");
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");

        // Resize large images
        const MAX_WIDTH = 500;

        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          const ratio = MAX_WIDTH / width;
          width = MAX_WIDTH;
          height = height * ratio;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        ctx.drawImage(img, 0, 0, width, height);

        // Convert everything to compressed JPEG
        const compressedImage = canvas.toDataURL(
          "image/jpeg",
          0.75
        );

        setImage(compressedImage);
      };

      img.src = e.target?.result as string;
    };

    reader.readAsDataURL(file);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const y = parseInt(years) || 0;
    const p = parseInt(patients) || 0;
    const impacted = y * p * 400; // working days approximation
    try {
      sessionStorage.setItem(
        "cert",
        JSON.stringify({
          name,
          email,
          years: y,
          patients: p,
          impacted,
          image,
        })
      );

      navigate("/certificate");
    } catch (err) {
      alert(
        "Image is too large. Please upload a smaller photo."
      );
    }
  }
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-[oklch(0.69_0.18_45)] h-3" />
      <div className="px-6 pt-6 pb-2 flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <span className="block w-7 h-1 bg-brand rounded" />
          <span className="block w-7 h-1 bg-brand rounded" />
          <span className="block w-7 h-1 bg-brand rounded" />
        </div>
        <h1 className="text-2xl font-bold text-brand border-b-2 border-brand pb-1">Add Doctor Details</h1>
        <div className="flex justify-center">
          <img
            src={upthinkLogo}
            alt="UPThink"
            className="h-16 w-auto object-contain"
          />
        </div>
      </div>

      <form onSubmit={submit} className="px-6 py-8 max-w-2xl w-full mx-auto space-y-5 flex-1">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Doctor Name*"
          className="w-full border-2 border-brand/40 rounded-lg px-4 py-3 bg-card outline-none focus:border-brand" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Doctor Email*"
          className="w-full border-2 border-brand/40 rounded-lg px-4 py-3 bg-card outline-none focus:border-brand" />
        <input required value={years} onChange={(e) => setYears(e.target.value)} placeholder="Years of practice*"
          className="w-full border-2 border-brand/40 rounded-lg px-4 py-3 bg-card outline-none focus:border-brand" />
        <input required type="number" min="1" value={patients} onChange={(e) => setPatients(e.target.value)}
          placeholder="Average no of Patients per day? *"
          className="w-full border-2 border-brand/40 rounded-lg px-4 py-3 bg-card outline-none focus:border-brand" />

        <div>
          <p className="text-sm text-muted-foreground mb-2">Upload Image (Only Doctor's Image)</p>
          <label className="flex items-stretch border-2 border-brand/40 rounded-lg overflow-hidden cursor-pointer bg-card">
            <span className="bg-brand text-brand-foreground px-5 py-3 font-semibold">Choose File</span>
            <span className="flex-1 px-4 py-3 text-muted-foreground truncate">{fileName || "no file selected"}</span>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
        </div>

        <button type="submit"
          className="w-full bg-brand text-brand-foreground font-semibold text-lg py-3 rounded-lg shadow-md mt-4 hover:opacity-95 active:scale-[0.99] transition">
          Submit
        </button>
      </form>

      <div className="h-[320px] bg-[oklch(0.69_0.18_45)] flex items-center justify-center overflow-hidden">
  <img
    src={banner}
    alt="Doctors Day Banner"
    className="h-full w-auto object-contain"
  />
</div>
    </div>
  );
}
export default Details;