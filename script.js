const cropProfiles = [
  {
    name: "Rice",
    ranges: { n: [70, 140], p: [30, 70], k: [30, 80], moisture: [70, 100], ph: [5, 7], temp: [20, 35], rainfall: [150, 500] }
  },
  {
    name: "Wheat",
    ranges: { n: [60, 120], p: [25, 60], k: [20, 60], moisture: [40, 65], ph: [6, 7.5], temp: [12, 27], rainfall: [40, 150] }
  },
  {
    name: "Maize",
    ranges: { n: [60, 130], p: [30, 70], k: [20, 70], moisture: [45, 75], ph: [5.5, 7.5], temp: [18, 32], rainfall: [60, 250] }
  },
  {
    name: "Cotton",
    ranges: { n: [50, 110], p: [20, 60], k: [20, 80], moisture: [35, 60], ph: [5.8, 8], temp: [20, 35], rainfall: [50, 200] }
  },
  {
    name: "Sugarcane",
    ranges: { n: [90, 160], p: [35, 80], k: [40, 100], moisture: [65, 90], ph: [6, 8], temp: [20, 38], rainfall: [100, 350] }
  },
  {
    name: "Pulses",
    ranges: { n: [20, 70], p: [20, 55], k: [15, 50], moisture: [30, 55], ph: [6, 8], temp: [18, 32], rainfall: [30, 140] }
  },
  {
    name: "Groundnut",
    ranges: { n: [20, 60], p: [15, 50], k: [15, 45], moisture: [35, 60], ph: [5.5, 7.5], temp: [22, 33], rainfall: [40, 160] }
  }
];

const keys = ["n", "p", "k", "moisture", "ph", "temp", "rainfall"];

function scoreRange(value, [min, max]) {
  if (value >= min && value <= max) return 1;
  const distance = value < min ? min - value : value - max;
  const tolerance = Math.max((max - min) * 0.45, 1);
  return Math.max(0, 1 - distance / tolerance);
}

function recommendCrops(inputs) {
  const results = cropProfiles.map((crop) => {
    let score = 0;
    for (const key of keys) {
      score += scoreRange(inputs[key], crop.ranges[key]);
    }

    const percent = Math.round((score / keys.length) * 100);
    return { name: crop.name, percent };
  });

  return results.sort((a, b) => b.percent - a.percent).slice(0, 4);
}

const form = document.getElementById("predict-form");
const resultsSection = document.getElementById("results");
const cropList = document.getElementById("crop-list");
const explanation = document.getElementById("explanation");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const inputs = {
    n: Number(formData.get("nitrogen")),
    p: Number(formData.get("phosphorus")),
    k: Number(formData.get("potassium")),
    moisture: Number(formData.get("moisture")),
    ph: Number(formData.get("ph")),
    temp: Number(formData.get("temperature")),
    rainfall: Number(formData.get("rainfall"))
  };

  const recommendations = recommendCrops(inputs);
  cropList.innerHTML = "";

  recommendations.forEach((crop) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${crop.name}</span><strong>${crop.percent}% match</strong>`;
    cropList.appendChild(li);
  });

  explanation.textContent = `Top matches for your entered soil/weather values are shown below. Higher match percentage means closer alignment with that crop's ideal profile.`;
  resultsSection.classList.remove("hidden");
});
