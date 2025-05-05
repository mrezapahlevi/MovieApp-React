import { useState, useEffect } from "react";

const useDeviceType = () => {
  const [isMobile, setIsMobile] = useState(false);

  const checkDevice = () => {
    if (window.innerWidth <= 768) {
      // Sesuaikan breakpoint jika perlu
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  useEffect(() => {
    checkDevice(); // Pertama kali check ukuran layar
    window.addEventListener("resize", checkDevice); // Tambahkan event listener untuk resize

    return () => {
      window.removeEventListener("resize", checkDevice); // Bersihkan event listener saat unmount
    };
  }, []);

  return isMobile;
};

export default useDeviceType;
