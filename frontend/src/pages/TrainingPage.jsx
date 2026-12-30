
import SolarBusinessTraining from "./training/SolarTraining.jsx";
import SolarInstallationTraining from "./training/SolarInstallationTraining.jsx";
import MwSolarTraining from "./training/MwSolarTraining.jsx";
import BessTraining from "./training/BessTraining.jsx";
import PracticalSolarTraining from "./training/PracticalSolarTraining.jsx";

import { AdSlot } from "../components/AdSlot.jsx";

const pages = {
  "solar-business-training": SolarBusinessTraining,
  "solar-installation-training": SolarInstallationTraining,
  "mw-solar-training": MwSolarTraining,
  "bess-training": BessTraining,
  "practical-solar-training": PracticalSolarTraining,
};

export default function TrainingPage({ slug }) {
  const Page = pages[slug];

  if (!Page) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold">Training page not found</h1>
        <p className="mt-3 text-gray-600">
          The requested training course could not be found.
        </p>
      </div>
    );
  }

  return (
    <>
      <Page />
      <AdSlot placement="training" />
    </>
  );
}
