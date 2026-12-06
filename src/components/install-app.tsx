import { useEffect, useState } from "react";

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallApp() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [platform, setPlatform] = useState<"ios" | "android" | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)");
    const syncDisplay = () => setInstalled(standalone.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    syncDisplay();
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
      setPlatform("ios");
    } else if (/Android/i.test(navigator.userAgent)) {
      setPlatform("android");
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => { setInstalled(true); setPrompt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    standalone.addEventListener("change", syncDisplay);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      standalone.removeEventListener("change", syncDisplay);
    };
  }, []);

  if (installed || (!platform && !prompt)) return null;
  if (!prompt) {
    return <details><summary className="cursor-pointer">Install Dr. Zoya</summary>
      <p>{platform === "ios"
        ? "In Safari, tap Share, then Add to Home Screen. If shown, enable Open as Web App and tap Add."
        : "Open your browser menu and choose Install app or Add to Home screen."}</p>
    </details>;
  }
  async function install() {
    if (!prompt) return;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      // Some browsers withdraw the prompt; the mobile menu instructions remain available.
    } finally {
      setPrompt(null);
    }
  }
  return <button type="button" className="cursor-pointer text-left" onClick={install}>Install Dr. Zoya</button>;
}
