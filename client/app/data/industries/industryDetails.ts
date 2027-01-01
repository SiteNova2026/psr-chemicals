import agroRefineries from "../../../public/data/industries/details/agro-refineries.json";
import aminesManufacturing from "../../../public/data/industries/details/amines-manufacturing.json";
import automotiveBattery from "../../../public/data/industries/details/automotive-battery.json";
import automotiveParts from "../../../public/data/industries/details/automotive-parts.json";
import bariumManufacturers from "../../../public/data/industries/details/barium-manufacturers.json";
import beverageIndustries from "../../../public/data/industries/details/beverage-industries.json";
import breweriesDistilleries from "../../../public/data/industries/details/breweries-distilleries.json";
import cementManufacturers from "../../../public/data/industries/details/cement-manufacturers.json";
import detergentIndustries from "../../../public/data/industries/details/detergent-industries.json";
import effluentTreatment from "../../../public/data/industries/details/effluent-treatment.json";
import electroplating from "../../../public/data/industries/details/electroplating.json";
import fertiliserManufacturers from "../../../public/data/industries/details/fertiliser-manufacturers.json";
import galvanising from "../../../public/data/industries/details/galvanising.json";
import ironSteel from "../../../public/data/industries/details/iron-steel.json";
import paperPulp from "../../../public/data/industries/details/paper-pulp.json";
import pharmaceuticals from "../../../public/data/industries/details/pharmaceuticals.json";
import pigmentManufacturers from "../../../public/data/industries/details/pigment-manufacturers.json";
import powerPlants from "../../../public/data/industries/details/power-plants.json";
import rubberIndustry from "../../../public/data/industries/details/rubber-industry.json";
import sewageTreatment from "../../../public/data/industries/details/sewage-treatment.json";
import specialityChemicals from "../../../public/data/industries/details/speciality-chemicals.json";
import tanneries from "../../../public/data/industries/details/tanneries.json";
import wastewaterTreatment from "../../../public/data/industries/details/wastewater-treatment.json";
import waterTreatment from "../../../public/data/industries/details/water-treatment.json";
import zeroLiquidDischarge from "../../../public/data/industries/details/zero-liquid-discharge.json";
import type { IndustryDetailData } from "../../components/industries-we-serve/IndustryDetail";

const industryDetails = {
  "agro-refineries": agroRefineries,
  "amines-manufacturing": aminesManufacturing,
  "automotive-battery": automotiveBattery,
  "automotive-parts": automotiveParts,
  "barium-manufacturers": bariumManufacturers,
  "beverage-industries": beverageIndustries,
  "breweries-distilleries": breweriesDistilleries,
  "cement-manufacturers": cementManufacturers,
  "detergent-industries": detergentIndustries,
  "effluent-treatment": effluentTreatment,
  electroplating,
  "fertiliser-manufacturers": fertiliserManufacturers,
  galvanising,
  "iron-steel": ironSteel,
  "paper-pulp": paperPulp,
  pharmaceuticals,
  "pigment-manufacturers": pigmentManufacturers,
  "power-plants": powerPlants,
  "rubber-industry": rubberIndustry,
  "sewage-treatment": sewageTreatment,
  "speciality-chemicals": specialityChemicals,
  tanneries,
  "wastewater-treatment": wastewaterTreatment,
  "water-treatment": waterTreatment,
  "zero-liquid-discharge": zeroLiquidDischarge,
} satisfies Record<string, IndustryDetailData>;

export default industryDetails;
