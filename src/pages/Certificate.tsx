
import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import upthinkLogo from "../assets/upthink-logo.png";
import { useNavigate } from "react-router-dom";
import {
  FaDownload,
  FaWhatsapp,
  FaFacebook,
  FaXTwitter,
  FaInstagram,
  FaShareNodes,
} from "react-icons/fa6";

import banner from "../assets/doctors-day-banner.jpg";


type Cert = {
  name: string;
  email: string;
  years: number;
  patients: number;
  impacted: number;
  image: string | null;
};



function formatIN(n: number) {
  return new Intl.NumberFormat("en-IN").format(n);
}

function Certificate() {
  const navigate = useNavigate();

  const [data, setData] = useState<Cert | null>(null);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("cert");

    if (!raw) {
      navigate("/details");
      return;
    }

    setData(JSON.parse(raw));
  }, [navigate]);

  const downloadJPEG = async () => {
    if (!cardRef.current) return;

    const canvas = await html2canvas(cardRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const link = document.createElement("a");
    link.download = `${data?.name || "doctor"}-certificate.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.85);
    link.click();
  };

  const downloadPDF = async () => {
    if (!cardRef.current) return;

    const canvas = await html2canvas(cardRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.85);

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(
      imgData,
      "JPEG",
      0,
      0,
      canvas.width,
      canvas.height
    );

    pdf.save(`${data?.name || "doctor"}-certificate.pdf`);
  };

  const email = () => {
    if (!data) return;

    const subject = encodeURIComponent(
      "Your Doctor's Day Certificate from UPTHINK"
    );

    const body = encodeURIComponent(
      `Dear ${data.name},

Thank you for positively impacting ${formatIN(
        data.impacted
      )} patients' lives.

With gratitude,
UPTHINK`
    );

    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
  };

  const shareText =
    "I proudly received my Doctors' Day Certificate from UPTHINK.";

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        shareText + " " + shareUrl
      )}`,
      "_blank"
    );
  };

  const shareFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl
      )}`,
      "_blank"
    );
  };

  const shareX = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText
      )}`,
      "_blank"
    );
  };

  const shareInstagram = () => {
    alert(
      "Instagram does not allow direct web sharing. Download the certificate and upload it manually."
    );
  };

  const shareMore = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Doctors Day Certificate",
        text: shareText,
        url: shareUrl,
      });
    }
  };

  if (!data) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="px-6 pt-6 pb-2 flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <span className="block w-7 h-1 bg-brand rounded" />
          <span className="block w-7 h-1 bg-brand rounded" />
          <span className="block w-7 h-1 bg-brand rounded" />
        </div>

        <div className="flex justify-center">
          <img
            src={upthinkLogo}
            alt="UPThink"
            className="h-16 w-auto object-contain"
          />
        </div>

        <div className="w-7" />
      </div>

      <main className="flex-1 px-4 py-10 max-w-[1200px] mx-auto">
        <div className="overflow-x-auto pb-4">
          <div
            ref={cardRef}
            className="
              relative
              w-[1100px]
              mx-auto
              overflow-hidden
              rounded-[24px]
              shadow-2xl
            "
          >
            {/* FULL BACKGROUND IMAGE */}

            <img
              src={banner}
              alt="Doctors Day Banner"
              className="
                w-full
                h-[700px]
                object-cover
                object-center
              "
            />

            {/* WHITE CERTIFICATE OVERLAY */}

            <div
              className="
                absolute
                top-[30px]
                left-[30px]
                right-[30px]
                bg-[#f7f7f7]
                border-[3px]
                border-orange-500
                shadow-lg
              "
              style={{
                borderRadius: "0 0 50% 50% / 0 0 18% 18%",
              }}
            >
              <div className="px-14 pt-14 pb-28">

                <div className="grid grid-cols-[1fr_320px] gap-10">

                  {/* LEFT */}

                  <div>

                    <p className="text-[26px]">
                      Dear Doctor,
                    </p>

                    <p className="mt-8 text-[24px]">
                      You have positively impacted
                    </p>

                    <h1 className="mt-4 text-[68px] font-black leading-none text-[#c40000]">
                      {formatIN(data.impacted)} Patients
                    </h1>

                    <p className="mt-6 text-[22px]">
                      Lives by making healthcare accessible
                      and affordable for them
                    </p>

                    <p className="mt-10 text-[22px]">
                      For this{" "}
                      <span className="font-bold text-orange-500">
                        UPTHINK
                      </span>
                      , wishes you a heartfelt Thank You!
                    </p>

                  </div>

                  {/* RIGHT */}

                  <div className="text-center">

                    <div
                      className="
                        mx-auto
                        h-[260px]
                        w-[260px]
                        rounded-full
                        overflow-hidden
                        border-[4px]
                        border-orange-500
                        bg-white
                      "
                    >
                      {data.image ? (
                        <img
                          src={data.image}
                          alt={data.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          No Photo
                        </div>
                      )}
                    </div>

                    <h2 className="mt-6 text-[36px]">
                      Dr {data.name.replace(/^Dr\.?\s*/i, "")}
                    </h2>

                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Download + Email */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <div className="relative">
            <button
              onClick={() =>
                setDownloadOpen(!downloadOpen)
              }
              className="flex items-center gap-2 bg-brand text-brand-foreground px-6 py-3 rounded-lg shadow"
            >
              <FaDownload />
              Download
            </button>

            {downloadOpen && (
              <div className="absolute left-0 mt-2 w-44 rounded-lg border bg-white shadow-xl z-20">
                <button
                  onClick={() => {
                    downloadJPEG();
                    setDownloadOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-100"
                >
                  Download JPG
                </button>

                <button
                  onClick={() => {
                    downloadPDF();
                    setDownloadOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-100"
                >
                  Download PDF
                </button>
              </div>
            )}
          </div>

          <button
            onClick={email}
            className="bg-white border-2 border-brand text-brand px-6 py-3 rounded-lg shadow"
          >
            Email
          </button>
        </div>

        {/* Share */}
        <div className="mt-10 text-center">
          <h3 className="font-bold text-lg mb-4">
            Share Certificate
          </h3>

          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={shareWhatsApp}
              className="p-3 rounded-full bg-green-500 text-white"
            >
              <FaWhatsapp size={20} />
            </button>

            <button
              onClick={shareFacebook}
              className="p-3 rounded-full bg-blue-600 text-white"
            >
              <FaFacebook size={20} />
            </button>

            <button
              onClick={shareX}
              className="p-3 rounded-full bg-black text-white"
            >
              <FaXTwitter size={20} />
            </button>

            <button
              onClick={shareInstagram}
              className="p-3 rounded-full bg-pink-500 text-white"
            >
              <FaInstagram size={20} />
            </button>

            <button
              onClick={shareMore}
              className="p-3 rounded-full bg-gray-700 text-white"
            >
              <FaShareNodes size={20} />
            </button>
          </div>
        </div>

        <button
          onClick={() => navigate("/details")}
          className="block mx-auto mt-6 text-sm text-muted-foreground underline"
        >
          Generate another
        </button>
      </main>
    </div>
  );
}
export default Certificate;