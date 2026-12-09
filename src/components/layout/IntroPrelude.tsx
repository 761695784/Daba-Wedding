"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FullscreenEmbossedEnvelope } from "@/components/immersive/FullscreenEmbossedEnvelope";
import { useWeddingStore } from "@/components/providers/WeddingStoreProvider";

// Réinitialisé automatiquement à chaque actualisation du navigateur (F5 / reload),
// tout en restant ouvert durant la navigation interne entre pages.
let openedInCurrentPageLoad = false;

export function IntroPrelude() {
  const pathname = usePathname();
  const { startSoundOnInteraction } = useWeddingStore();
  const [visible, setVisible] = useState(
    () => pathname === "/" && !openedInCurrentPageLoad
  );

  useEffect(() => {
    const handleReplay = () => {
      openedInCurrentPageLoad = false;
      setVisible(true);
    };
    window.addEventListener("dd-replay-envelope", handleReplay);
    return () => {
      window.removeEventListener("dd-replay-envelope", handleReplay);
    };
  }, []);

  const handleOpened = useCallback(() => {
    openedInCurrentPageLoad = true;
    setVisible(false);
  }, []);

  return (
    <FullscreenEmbossedEnvelope
      visible={visible}
      onSealTap={startSoundOnInteraction}
      onOpened={handleOpened}
      onSkip={handleOpened}
    />
  );
}
