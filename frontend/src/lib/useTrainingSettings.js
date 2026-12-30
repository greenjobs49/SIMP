import { useEffect, useState } from "react";
import { mergeTraining } from "./trainingDefaults.js";

export default function useTrainingSettings(slug) {
  const [settings, setSettings] = useState(() => mergeTraining(slug));
  useEffect(() => {
    let active = true;
    fetch(`/api/settings/training-${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => active && setSettings(mergeTraining(slug, data)))
      .catch(() => {});
    return () => { active = false; };
  }, [slug]);
  return { settings };
}
