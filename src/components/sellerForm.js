// components/SellerForm.js
"use client";
import { useMemo, useState } from "react";

const CURRENT_YEAR = new Date().getFullYear();

const PACKAGE_CONFIG = {
  paid: { label: "Paid — Featured", minPhotos: 1, maxPhotos: 25, video: true, duration: 60 },
  nonpaid_quick: { label: "Non‑Paid — Quick Sell", minPhotos: 6, maxPhotos: 12, video: false, duration: 30 },
  nonpaid_average: { label: "Non‑Paid — Average", minPhotos: 1, maxPhotos: 8, video: false, duration: 30 },
};

const FUEL_TYPES = ["Petrol", "Diesel", "Hybrid", "Electric"]; 
const TRANSMISSIONS = ["Manual", "Automatic", "CVT"]; 
const BODY_TYPES = ["Sedan", "Hatchback", "SUV", "Crossover", "Pickup", "Coupe", "Wagon", "Van"];

export default function SellerForm() {
  const [images, setImages] = useState([]); // {file, previewUrl}
  const [coverIndex, setCoverIndex] = useState(0);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [packageType, setPackageType] = useState("nonpaid_quick");
  const pkg = PACKAGE_CONFIG[packageType];

  const [formData, setFormData] = useState({
    // Seller
    name: "",
    email: "",
    phone: "",
    whatsapp: true,
    preferredHours: "Anytime",
    sellerType: "Individual", // or Dealer

    // Location & Registration
    city: "",
    area: "",
    registrationCity: "",
    registrationYear: "",

    // Vehicle basics
    carMake: "",
    carModel: "",
    variant: "",
    year: "",
    mileage: "",
    color: "",
    bodyType: "",
    engineCC: "",
    fuel: "",
    transmission: "",
    drivetrain: "",

    // Pricing
    price: "",
    acceptsOffers: true,

    // Condition
    serviceHistory: "No",
    accidentHistory: "None", // None / Minor / Major
    accidentNotes: "",
    repaintPanels: [],
    tyreCondition: "",
    spareKey: "Yes",

    // Media
    videoUrl: "",

    // Description
    description: "",
  });

  const [errors, setErrors] = useState({});

  const recommendedPriceHint = useMemo(() => {
    // Placeholder: In production you would compute based on comps
    if (!formData.carMake || !formData.carModel || !formData.year) return "";
    return `Similar ${formData.year} ${formData.carMake} ${formData.carModel} sell around ZMW 180,000 – 220,000`;
  }, [formData.carMake, formData.carModel, formData.year]);

  const onField = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const toggleRepaintPanel = (panel) => {
    setFormData((s) => {
      const exists = s.repaintPanels.includes(panel);
      const repaintPanels = exists ? s.repaintPanels.filter((p) => p !== panel) : [...s.repaintPanels, panel];
      return { ...s, repaintPanels };
    });
  };

  const onFilesSelected = (fileList) => {
    const files = Array.from(fileList || []);
    const accepted = [];
    const MAX_SIZE_MB = 10;
    for (const f of files) {
      const isImage = /image\/(jpeg|jpg|png|webp)/i.test(f.type);
      const isSmallEnough = f.size <= MAX_SIZE_MB * 1024 * 1024;
      if (isImage && isSmallEnough) {
        accepted.push({ file: f, previewUrl: URL.createObjectURL(f) });
      }
    }
    setImages((prev) => {
      const merged = [...prev, ...accepted].slice(0, pkg.maxPhotos);
      // ensure cover index valid
      if (merged.length && coverIndex >= merged.length) setCoverIndex(0);
      return merged;
    });
  };

  const removeImage = (idx) => {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (coverIndex === idx) setCoverIndex(0);
      return next;
    });
  };

  const setAsCover = (idx) => setCoverIndex(idx);

  const validate = () => {
    const err = {};
    const num = (v) => Number(String(v).replace(/[^0-9.]/g, ""));

    if (!formData.name.trim()) err.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) err.email = "Invalid email";
    if (!/^[0-9+\-\s]{7,15}$/.test(formData.phone)) err.phone = "Invalid phone";

    if (!formData.city) err.city = "Required";
    if (!formData.carMake) err.carMake = "Required";
    if (!formData.carModel) err.carModel = "Required";

    const y = num(formData.year);
    if (!y) err.year = "Required";
    else if (y < 1985 || y > CURRENT_YEAR + 1) err.year = `Year must be between 1985 and ${CURRENT_YEAR + 1}`;

    const price = num(formData.price);
    if (!price) err.price = "Required";
    else if (price < 5000) err.price = "Price too low";

    if (images.length < pkg.minPhotos) err.images = `Add at least ${pkg.minPhotos} photo(s) for this package`;

    if (formData.accidentHistory !== "None" && !formData.accidentNotes.trim()) {
      err.accidentNotes = "Please describe the accident repairs";
    }

    if (!acceptTerms) err.terms = "You must accept the terms to continue";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Build multipart payload
    const fd = new FormData();
    fd.append("packageType", packageType);
    Object.entries(formData).forEach(([k, v]) => {
      if (Array.isArray(v)) fd.append(k, JSON.stringify(v));
      else fd.append(k, String(v ?? ""));
    });
    images.forEach((img, idx) => {
      fd.append("photos", img.file, img.file.name || `photo_${idx + 1}.jpg`);
    });
    fd.append("coverIndex", String(coverIndex));

    // TODO: send to your API endpoint
    // await fetch('/api/listings', { method: 'POST', body: fd });

    console.log("Listing payload (FormData)", Object.fromEntries(fd.entries()));
    alert("Listing submitted! We'll review and publish shortly.");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 md:p-8 bg-white shadow-xl rounded-2xl">
      {/* Title & Package */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Sell Your Car</h2>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Ad Package</label>
          <select
            name="packageType"
            value={packageType}
            onChange={(e) => setPackageType(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm"
          >
            <option value="paid">Paid — Featured</option>
            <option value="nonpaid_quick">Non‑Paid — Quick Sell</option>
            <option value="nonpaid_average">Non‑Paid — Average</option>
          </select>
        </div>
      </div>

      {/* Package info ribbon */}
      <div className="mb-8 text-sm bg-gray-50 border border-gray-200 rounded-xl p-4">
        <p className="text-gray-700">
          <span className="font-semibold">{PACKAGE_CONFIG[packageType].label}</span> ·
          <span className="ml-1">Max photos: {pkg.maxPhotos}</span> ·
          <span className="ml-1">Min photos: {pkg.minPhotos}</span> ·
          <span className="ml-1">Duration: {pkg.duration} days</span>
          {packageType === "nonpaid_quick" && (
            <span className="ml-1 text-emerald-700 font-medium">· Quick Sell badges require smart pricing</span>
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Your Information */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-gray-800">Your Information</h3>
            <p className="text-xs text-gray-500">We verify contact by OTP for buyer safety.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={onField}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.name ? "border-red-400 focus:ring-red-300" : "border-gray-300 focus:ring-indigo-300"}`}
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={onField}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.email ? "border-red-400 focus:ring-red-300" : "border-gray-300 focus:ring-indigo-300"}`}
              />
              {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
            </div>
            <div>
              <input
                type="text"
                name="phone"
                placeholder="Phone (e.g., +260 97 123 4567)"
                value={formData.phone}
                onChange={onField}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${errors.phone ? "border-red-400 focus:ring-red-300" : "border-gray-300 focus:ring-indigo-300"}`}
              />
              {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-600">WhatsApp</label>
              <input type="checkbox" name="whatsapp" checked={formData.whatsapp} onChange={onField} />
            </div>
            <div>
              <select name="sellerType" value={formData.sellerType} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
                <option>Individual</option>
                <option>Dealer</option>
              </select>
            </div>
            <div>
              <select name="preferredHours" value={formData.preferredHours} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
                <option>Anytime</option>
                <option>9am–12pm</option>
                <option>12pm–3pm</option>
                <option>3pm–7pm</option>
              </select>
            </div>
          </div>
        </section>

        {/* Location & Registration */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Location & Registration</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <input name="city" placeholder="City (e.g., Lusaka)" value={formData.city} onChange={onField} className={`w-full px-4 py-3 border rounded-lg ${errors.city ? "border-red-400" : "border-gray-300"}`} />
              {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
            </div>
            <input name="area" placeholder="Area (optional)" value={formData.area} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <input name="registrationCity" placeholder="Registration City" value={formData.registrationCity} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <input name="registrationYear" placeholder="Registration Year" value={formData.registrationYear} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
          </div>
          <p className="text-xs text-gray-500 mt-2">Tip: Add accurate city & area—buyers filter by location.</p>
        </section>

        {/* Vehicle Information */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Car Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input name="carMake" placeholder="Make (e.g., Toyota)" value={formData.carMake} onChange={onField} className={`w-full px-4 py-3 border rounded-lg ${errors.carMake ? "border-red-400" : "border-gray-300"}`} />
              {errors.carMake && <p className="text-xs text-red-600 mt-1">{errors.carMake}</p>}
            </div>
            <div>
              <input name="carModel" placeholder="Model (e.g., Corolla)" value={formData.carModel} onChange={onField} className={`w-full px-4 py-3 border rounded-lg ${errors.carModel ? "border-red-400" : "border-gray-300"}`} />
              {errors.carModel && <p className="text-xs text-red-600 mt-1">{errors.carModel}</p>}
            </div>
            <div>
              <input type="number" name="year" placeholder="Year" value={formData.year} onChange={onField} className={`w-full px-4 py-3 border rounded-lg ${errors.year ? "border-red-400" : "border-gray-300"}`} />
              {errors.year && <p className="text-xs text-red-600 mt-1">{errors.year}</p>}
            </div>
            <input name="variant" placeholder="Variant/Trim (e.g., 1.6 Altis)" value={formData.variant} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <select name="bodyType" value={formData.bodyType} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
              <option value="">Body Type</option>
              {BODY_TYPES.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <input type="number" name="mileage" placeholder="Mileage (km)" value={formData.mileage} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <input type="number" name="engineCC" placeholder="Engine (CC)" value={formData.engineCC} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <select name="fuel" value={formData.fuel} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
              <option value="">Fuel</option>
              {FUEL_TYPES.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
            <select name="transmission" value={formData.transmission} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
              <option value="">Transmission</option>
              {TRANSMISSIONS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <input name="color" placeholder="Color (e.g., White)" value={formData.color} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            <input name="drivetrain" placeholder="Drivetrain (e.g., FWD/AWD)" value={formData.drivetrain} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
          </div>
        </section>

        {/* Pricing */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-gray-800">Pricing</h3>
            {recommendedPriceHint && packageType === "nonpaid_quick" && (
              <p className="text-xs text-emerald-700">{recommendedPriceHint}</p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                type="number"
                name="price"
                placeholder="Price (ZMW)"
                value={formData.price}
                onChange={onField}
                className={`w-full px-4 py-3 border rounded-lg ${errors.price ? "border-red-400" : "border-gray-300"}`}
              />
              {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-600">Accept Offers</label>
              <input type="checkbox" name="acceptsOffers" checked={formData.acceptsOffers} onChange={onField} />
            </div>
          </div>
          {packageType === "nonpaid_quick" && (
            <p className="text-xs text-gray-500 mt-2">Quick Sell badge activates when your price is within our recommended range.</p>
          )}
        </section>

        {/* Condition */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Condition Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Service History</label>
              <select name="serviceHistory" value={formData.serviceHistory} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
                <option>No</option>
                <option>Partial</option>
                <option>Full</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Accident History</label>
              <select name="accidentHistory" value={formData.accidentHistory} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
                <option>None</option>
                <option>Minor</option>
                <option>Major</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Tyre Condition (%)</label>
              <input name="tyreCondition" placeholder="e.g., 70" value={formData.tyreCondition} onChange={onField} className="w-full px-4 py-3 border rounded-lg border-gray-300" />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Spare Key</label>
              <select name="spareKey" value={formData.spareKey} onChange={onField} className="w-full px-4 py-3 border rounded-lg">
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          {formData.accidentHistory !== "None" && (
            <div className="mt-4">
              <textarea
                name="accidentNotes"
                rows={3}
                placeholder="Briefly describe the repairs (panel replacement, paint work, airbag deployment, etc.)"
                value={formData.accidentNotes}
                onChange={onField}
                className={`w-full px-4 py-3 border rounded-lg ${errors.accidentNotes ? "border-red-400" : "border-gray-300"}`}
              />
              {errors.accidentNotes && <p className="text-xs text-red-600 mt-1">{errors.accidentNotes}</p>}
            </div>
          )}

          <div className="mt-4">
            <label className="text-sm text-gray-600 mb-2 block">Repainted Panels</label>
            <div className="flex flex-wrap gap-2">
              {[
                "Front Bumper",
                "Rear Bumper",
                "Bonnet",
                "Roof",
                "Trunk",
                "Left Doors",
                "Right Doors",
                "Left Fender",
                "Right Fender",
              ].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => toggleRepaintPanel(p)}
                  className={`px-3 py-1 rounded-full text-sm border ${formData.repaintPanels.includes(p) ? "bg-indigo-600 text-white border-indigo-700" : "bg-white text-gray-700 border-gray-300"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Photos / Media */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-gray-800">Photos & Media</h3>
            <p className="text-xs text-gray-500">JPEG/PNG/WebP • Max {pkg.maxPhotos} photos • Up to 10MB each</p>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 mb-4">
            <p className="font-medium mb-1">Photo Tips</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Take photos in daylight (front, back, sides, interior, odometer, engine bay, wheels).</li>
              <li>Clean the car and avoid heavy filters; sharp, well‑lit images get 3× more leads.</li>
              <li>Include close‑ups of any scratches so buyers trust your listing.</li>
            </ul>
          </div>

          {/* Uploader */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              onFilesSelected(e.dataTransfer.files);
            }}
            className={`border-2 border-dashed rounded-xl p-6 text-center ${errors.images ? "border-red-300 bg-red-50" : "border-gray-300 bg-gray-50"}`}
          >
            <p className="text-sm text-gray-600">Drag & drop photos here, or</p>
            <label className="inline-block mt-2 px-4 py-2 rounded-lg bg-gray-900 text-white cursor-pointer hover:bg-black">
              Browse files
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => onFilesSelected(e.target.files)}
              />
            </label>
            {errors.images && <p className="text-xs text-red-600 mt-2">{errors.images}</p>}
          </div>

          {/* Previews */}
          {images.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className={`relative group rounded-lg overflow-hidden border ${idx === coverIndex ? "border-indigo-600" : "border-gray-200"}`}>
                  <img src={img.previewUrl} alt={`photo-${idx + 1}`} className="aspect-square object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-end justify-center gap-2 p-2">
                    <button type="button" onClick={() => setAsCover(idx)} className={`text-xs px-2 py-1 rounded ${idx === coverIndex ? "bg-indigo-600 text-white" : "bg-white text-gray-700"}`}>{idx === coverIndex ? "Cover" : "Set Cover"}</button>
                    <button type="button" onClick={() => removeImage(idx)} className="text-xs px-2 py-1 rounded bg-white text-red-600">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Optional video for Paid */}
          {pkg.video && (
            <div className="mt-4">
              <input
                name="videoUrl"
                placeholder="Optional short video URL (YouTube/Drive)"
                value={formData.videoUrl}
                onChange={onField}
                className="w-full px-4 py-3 border rounded-lg border-gray-300"
              />
              <p className="text-xs text-gray-500 mt-1">Paid listings can include one short walkaround video.</p>
            </div>
          )}
        </section>

        {/* Description */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Description</h3>
          <textarea
            name="description"
            placeholder="E.g., First owner, neatly kept, no major accidents, recently serviced, new tyres, fuel efficient."
            value={formData.description}
            onChange={onField}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
          <p className="text-xs text-gray-500 mt-1">Avoid phone numbers or external links in the description. They will be removed by moderation.</p>
        </section>

        {/* Safety & Terms */}
        <section>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm">
              <p className="font-semibold mb-2">Safety Checklist</p>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Meet in a public place and bring a friend.</li>
                <li>Never pay a token/advance to buyers or sellers.</li>
                <li>Verify registration, chassis & engine numbers match the card.</li>
                <li>Prefer bank transfer at handover, with sale agreement.</li>
              </ul>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm">
              <p className="font-semibold mb-2">Listing Rules</p>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                <li>Only upload clear photos of your own vehicle.</li>
                <li>No watermarks, dealer banners, or stock imagery.</li>
                <li>Duplicate ads or misleading info may be removed.</li>
              </ul>
              <div className="mt-3 flex items-center gap-2">
                <input id="terms" type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
                <label htmlFor="terms" className="text-sm text-gray-700">I confirm the details are accurate and I agree to the Terms & Privacy Policy.</label>
              </div>
              {errors.terms && <p className="text-xs text-red-600 mt-1">{errors.terms}</p>}
            </div>
          </div>
        </section>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#E8303A] text-white py-3 rounded-lg hover:bg-[#ad2229] font-semibold text-lg"
        >
          Submit Listing
        </button>
        <p className="text-xs text-gray-500 text-center">By submitting, your ad may go through a quick moderation review.</p>
      </form>
    </div>
  );
}
