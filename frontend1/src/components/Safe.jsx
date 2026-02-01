// import { useState } from "react";
// import { fetchRecommendations, geocodeLocation } from "../services/api";
// import SearchBar from "../components/SearchBar";
// import ResultsList from "../components/ResultsList";
// import MapModal from "../components/MapModal"; // wrapper that exports RouteMapModal
// import "../styles/global.css";

// export default function SearchPage() {
//   const [query, setQuery] = useState("");
//   const [budget, setBudget] = useState("");
//   const [vegOnly, setVegOnly] = useState(false);
//   const [maxDistance, setMaxDistance] = useState("");

//   const [useLocation, setUseLocation] = useState(true);

//   const [locationText, setLocationText] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   const [results, setResults] = useState([]);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   // map routing state
//   const [mapTarget, setMapTarget] = useState(null);
//   const [userCoords, setUserCoords] = useState(null);

//   // ----------------------------------------
//   // AUTOCOMPLETE LOCATION INPUT
//   // ----------------------------------------
//   async function handleLocationTyping(text) {
//     setLocationText(text);

//     if (text.length < 3) {
//       setSuggestions([]);
//       return;
//     }

//     const url =
//       `https://nominatim.openstreetmap.org/search?` +
//       `q=${encodeURIComponent(text)}` +
//       `&format=json&addressdetails=1&countrycodes=in&limit=5`;

//     try {
//       const res = await fetch(url, {
//         headers: { "User-Agent": "FoodFinderApp/1.0" },
//       });
//       const data = await res.json();
//       setSuggestions(Array.isArray(data) ? data : []);
//     } catch (e) {
//       console.error("Autocomplete failed:", e);
//       setSuggestions([]);
//     }
//   }

//   // ----------------------------------------
//   // HANDLE SUBMIT (QUERY + LOCATION)
//   // ----------------------------------------
//   async function handleSubmit() {
//     setError("");
//     setMessage("");
//     setResults([]);
//     setLoading(true);

//     let lat = null;
//     let lng = null;

//     // Use browser location
//     if (useLocation) {
//       try {
//         const coords = await new Promise((resolve, reject) => {
//           navigator.geolocation.getCurrentPosition(
//             (pos) => resolve(pos.coords),
//             () => reject("Unable to access location")
//           );
//         });

//         lat = coords.latitude;
//         lng = coords.longitude;
//         setUserCoords({ lat, lng });
//       } catch {
//         setError("Unable to access your location");
//         setLoading(false);
//         return;
//       }
//     } else {
//       // Manual location entered
//       if (!locationText.trim()) {
//         setError("Please enter a location");
//         setLoading(false);
//         return;
//       }

//       try {
//         const geo = await geocodeLocation(locationText);
//         lat = geo.lat;
//         lng = geo.lng;
//         setUserCoords({ lat, lng });
//       } catch {
//         setError("Could not find that location");
//         setLoading(false);
//         return;
//       }
//     }

//     const payload = {
//       query,
//       budget: budget ? Number(budget) : null,
//       veg_only: vegOnly,
//       max_distance_km: maxDistance ? Number(maxDistance) : null,
//       limit: 5,
//       use_my_location: useLocation,
//       location_text: useLocation ? null : locationText,
//       lat,
//       lng,
//     };

//     try {
//       const data = await fetchRecommendations(payload);
//       setResults(data.recommendations || []);
//       setMessage(data.message || "");
//     } catch {
//       setError("Failed to fetch results");
//     }

//     setLoading(false);
//   }

//   return (
//     <div className="search-page">

//       {/* ⭐ ADDED GOOGLE-STYLE CENTERED TITLE — DOES NOT AFFECT ANY FUNCTIONALITY */}
//       <h1 className="app-title">FoodFinder</h1>

//       {/* Search Bar */}
//       <SearchBar query={query} setQuery={setQuery} onSearch={handleSubmit} />

//       {/* Use My Location Toggle */}
//       <label className="location-toggle">
//         <input
//           type="checkbox"
//           checked={useLocation}
//           onChange={() => setUseLocation(!useLocation)}
//         />
//         Use My Location
//       </label>

//       {/* Manual location input */}
//       {!useLocation && (
//         <div style={{ width: "100%", position: "relative" }}>
//           <input
//             className="manual-location-input"
//             placeholder="Enter a location..."
//             value={locationText}
//             onChange={(e) => handleLocationTyping(e.target.value)}
//           />

//           {suggestions.length > 0 && (
//             <div className="location-dropdown">
//               {suggestions.map((item) => (
//                 <div
//                   key={item.place_id}
//                   onClick={() => {
//                     setLocationText(item.display_name);
//                     setSuggestions([]);
//                   }}
//                 >
//                   {item.display_name}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Filters */}
//       <div className="filters-panel">
//         <div className="filter-item">
//           <label>Budget (₹)</label>
//           <input value={budget} onChange={(e) => setBudget(e.target.value)} />
//         </div>

//         <div className="filter-item">
//           <label>Max Distance (km)</label>
//           <input
//             value={maxDistance}
//             onChange={(e) => setMaxDistance(e.target.value)}
//           />
//         </div>

//         <div className="filter-item" style={{ marginTop: "25px" }}>
//           <label>
//             <input
//               type="checkbox"
//               checked={vegOnly}
//               onChange={() => setVegOnly(!vegOnly)}
//             />
//             Veg Only
//           </label>
//         </div>
//       </div>

//       {error && <div className="error-banner">{error}</div>}

//       {message && (
//         <div className="assistant-message">
//           <h3>Suggestions for you</h3>
//           <p>{message}</p>
//         </div>
//       )}

//       {/* Results */}
//       <ResultsList
//         results={results}
//         loading={loading}
//         onShowRoute={(restaurant) => setMapTarget(restaurant)}
//         userLocation={userCoords}
//       />

//       {/* Map Modal */}
//       {mapTarget && userCoords && (
//         <MapModal
//           user={userCoords}
//           target={mapTarget}
//           onClose={() => setMapTarget(null)}
//         />
//       )}
//     </div>
//   );
// }
import { useState, useRef } from "react";
import { fetchRecommendations, geocodeLocation } from "../services/api";
import SearchBar from "../components/SearchBar";
import ResultsList from "../components/ResultsList";
import MapModal from "../components/MapModal"; // wrapper that exports RouteMapModal
import "../styles/global.css";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [maxDistance, setMaxDistance] = useState("");

  const [useLocation, setUseLocation] = useState(true);

  const [locationText, setLocationText] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // map routing state
  const [mapTarget, setMapTarget] = useState(null);
  const [userCoords, setUserCoords] = useState(null);

  // ---------------------------
  // Wheel / Surprise UI state
  // ---------------------------
  const [wheelOpen, setWheelOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wheelResult, setWheelResult] = useState(null); // {food, budget, dist, offer, coupon}
  const [wheelSuggestions, setWheelSuggestions] = useState([]); // top 3 restaurants fetched for the wheel
  const wheelRef = useRef(null);

  // Wheel definitions: sectors (food label + optional offer)
  const wheelSectors = [
    { label: "Dosa", offer: "10% OFF" },
    { label: "Biryani", offer: "20% OFF" },
    { label: "Pizza", offer: "No Luck" },
    { label: "Chaat", offer: "Free Drink" },
    { label: "Samosa", offer: "5% OFF" },
    { label: "Idli", offer: "No Luck" },
    { label: "Burger", offer: "30% OFF" },
    { label: "Dessert", offer: "No Luck" },
  ];

  // ---------------------------
  // AUTOCOMPLETE LOCATION INPUT
  // ---------------------------
  async function handleLocationTyping(text) {
    setLocationText(text);

    if (text.length < 3) {
      setSuggestions([]);
      return;
    }

    const url =
      `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(text)}` +
      `&format=json&addressdetails=1&countrycodes=in&limit=5`;

    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "FoodFinderApp/1.0" },
      });
      const data = await res.json();
      setSuggestions(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Autocomplete failed:", e);
      setSuggestions([]);
    }
  }

  // ---------------------------
  // HANDLE SUBMIT (QUERY + LOCATION)
  // ---------------------------
  async function handleSubmit() {
    setError("");
    setMessage("");
    setResults([]);
    setLoading(true);

    let lat = null;
    let lng = null;

    // Use browser location
    if (useLocation) {
      try {
        const coords = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => resolve(pos.coords),
            () => reject("Unable to access location")
          );
        });

        lat = coords.latitude;
        lng = coords.longitude;
        setUserCoords({ lat, lng });
      } catch {
        setError("Unable to access your location");
        setLoading(false);
        return;
      }
    } else {
      // Manual location entered
      if (!locationText.trim()) {
        setError("Please enter a location");
        setLoading(false);
        return;
      }

      try {
        const geo = await geocodeLocation(locationText);
        lat = geo.lat;
        lng = geo.lng;
        setUserCoords({ lat, lng });
      } catch {
        setError("Could not find that location");
        setLoading(false);
        return;
      }
    }

    const payload = {
      query,
      budget: budget ? Number(budget) : null,
      veg_only: vegOnly,
      max_distance_km: maxDistance ? Number(maxDistance) : null,
      limit: 5,
      use_my_location: useLocation,
      location_text: useLocation ? null : locationText,
      lat,
      lng,
    };

    try {
      const data = await fetchRecommendations(payload);
      setResults(data.recommendations || []);
      setMessage(data.message || "");
    } catch {
      setError("Failed to fetch results");
    }

    setLoading(false);
  }

  // ---------------------------
  // SURPRISE: open wheel panel
  // ---------------------------
  function openWheel() {
    setWheelOpen(true);
    setWheelResult(null);
    setWheelSuggestions([]);
    // reset wheel rotation for repeatable animation
    setRotation(0);
    setIsSpinning(false);
  }

  function closeWheel() {
    setWheelOpen(false);
    setIsSpinning(false);
    setWheelResult(null);
  }

  // ---------------------------
  // SPIN LOGIC
  // ---------------------------
  async function handleSpin() {
    if (isSpinning) return;
    setIsSpinning(true);
    setWheelResult(null);
    setWheelSuggestions([]);
    // choose target sector randomly
    const sectors = wheelSectors.length;
    const targetIndex = Math.floor(Math.random() * sectors);
    // number of full turns (so spin looks nice)
    const spins = 6 + Math.floor(Math.random() * 3); // 6..8 full turns
    const anglePer = 360 / sectors;
    // We want the arrow at top to point to the sector; compute final rotation so chosen sector lands under the pointer.
    // Adjust so the label center aligns: targetAngle = targetIndex * anglePer + anglePer/2
    const targetAngle = targetIndex * anglePer + anglePer / 2;
    // rotate negative (clockwise) visually nice — multiply by -1
    const finalRotation = -(spins * 360 + targetAngle);
    // apply CSS rotation (degrees)
    // We'll set rotation and rely on CSS transition to animate
    // slight delay to ensure CSS transition triggers
    setTimeout(() => setRotation(finalRotation), 20);

    // wait for transition to finish (duration matches CSS below: 4.4s)
    const waitMs = 4600;
    await new Promise((res) => setTimeout(res, waitMs + 200));

    // Compose random budget & distance
    const randBudget = (Math.floor(Math.random() * 5) + 1) * 100; // 100..500 step100
    const randDist = Math.floor(Math.random() * 5) + 1; // 1..5 km
    const picked = wheelSectors[targetIndex];

    // coupon generation (if offer not "No Luck")
    let coupon = null;
    if (picked.offer && picked.offer !== "No Luck") {
      coupon = `FF-${picked.label.substring(0,3).toUpperCase()}-${Math.floor(1000 + Math.random()*9000)}`;
    }

    const resultObj = {
      food: picked.label,
      budget: String(randBudget),
      distance: String(randDist),
      offer: picked.offer,
      coupon,
    };

    // apply to fields (auto-fill)
    setQuery(resultObj.food);
    setBudget(resultObj.budget);
    setMaxDistance(resultObj.distance);

    setWheelResult(resultObj);

    // fetch 3 nearby restaurants for the wheel panel (does NOT replace the main results list)
    try {
      const payload = {
        query: resultObj.food,
        budget: Number(resultObj.budget) || null,
        veg_only: false,
        max_distance_km: Number(resultObj.distance) || 5,
        limit: 3,
        use_my_location: useLocation,
        location_text: useLocation ? null : locationText,
        lat: userCoords ? userCoords.lat : null,
        lng: userCoords ? userCoords.lng : null,
      };
      const data = await fetchRecommendations(payload);
      setWheelSuggestions(data.recommendations ? data.recommendations.slice(0,3) : []);
    } catch (e) {
      // safe fallback: ignore if network fails
      console.error("Wheel fetch failed", e);
      setWheelSuggestions([]);
    }

    // done
    setIsSpinning(false);

    // auto-close wheel after a short pause
    // keep open so user can read; close after 6s
    setTimeout(() => {
      // leave the autocompletion and search fields updated — only panel closes
      setWheelOpen(false);
    }, 6000);
  }

  // ---------------------------
  // Helper render for small list of wheel suggestions
  // ---------------------------
  function renderWheelSuggestions() {
    if (!wheelSuggestions || wheelSuggestions.length === 0) {
      return <div style={{ color: "#6b6b6b" }}>No nearby places found.</div>;
    }
    return (
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {wheelSuggestions.map((r, i) => (
          <li key={i} style={{ marginBottom: 10 }}>
            <strong>{r.name || r.title || "Unknown"}</strong>
            <div style={{ fontSize: 13, color: "#666" }}>
              {r.distance_km ? `${r.distance_km} km • ` : ""}
              {r.price ? `₹${r.price}` : ""}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  // ---------------------------
  // JSX
  // ---------------------------
  return (
    <div className="search-page">
      {/* Responsive app title (unchanged) */}
      <h1 className="app-title">FoodFinder</h1>

      {/* Search Bar (existing) */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", justifyContent: "center" }}>
        <div style={{ flex: 1, maxWidth: 720 }}>
          <SearchBar query={query} setQuery={setQuery} onSearch={handleSubmit} />
        </div>

        {/* Surprise button sits to the right of the search bar but won't break layout */}
       
      </div>

      {/* Use My Location Toggle */}
      <label className="location-toggle">
        <input
          type="checkbox"
          checked={useLocation}
          onChange={() => setUseLocation(!useLocation)}
        />
        Use My Location
      </label>
          {/* ⭐ Surprise Me Button (NEW placement — under location toggle) */}
      <div style={{ 
        width: "100%", 
        display: "flex", 
        justifyContent: "center", 
        marginTop: "10px",
        marginBottom: "10px"
      }}>
        <button
          onClick={openWheel}
          style={{
            background: "var(--accent)",
            border: "none",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: "14px",
            cursor: "pointer",
            fontWeight: 700,
            fontSize: "15px",
            boxShadow: "0 6px 18px rgba(255,107,0,0.18)",
            letterSpacing: "0.3px"
          }}
        >
          🎁 Surprise Me
        </button>
        {/* <div style={{ fontSize: 12, color: "#888", textAlign: "right" }}>Click to try a fun pick</div> */}
      </div>

      {/* Manual location input */}
      {!useLocation && (
        <div style={{ width: "100%", position: "relative" }}>
          <input
            className="manual-location-input"
            placeholder="Enter a location..."
            value={locationText}
            onChange={(e) => handleLocationTyping(e.target.value)}
          />

          {suggestions.length > 0 && (
            <div className="location-dropdown">
              {suggestions.map((item) => (
                <div
                  key={item.place_id}
                  onClick={() => {
                    setLocationText(item.display_name);
                    setSuggestions([]);
                  }}
                >
                  {item.display_name}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="filters-panel">
        <div className="filter-item">
          <label>Budget (₹)</label>
          <input value={budget} onChange={(e) => setBudget(e.target.value)} />
        </div>

        <div className="filter-item">
          <label>Max Distance (km)</label>
          <input
            value={maxDistance}
            onChange={(e) => setMaxDistance(e.target.value)}
          />
           <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
          {/* <button
            onClick={openWheel}
            style={{
              background: "transparent",
              border: "2px solid rgba(255,107,0,0.12)",
              color: "var(--accent)",
              padding: "10px 14px",
              borderRadius: 12,
              cursor: "pointer",
              fontWeight: 700,
              boxShadow: "0 6px 18px rgba(255,107,0,0.06)",
            }}
            title="Surprise me"
          >
            🎁 Surprise me
          </button> */}
          {/* small hint */}
          {/* <div style={{ fontSize: 12, color: "#888", textAlign: "right" }}>Click to try a fun pick</div> */}
        </div>
        </div>

        <div className="filter-item" style={{ marginTop: "25px" }}>
          <label>
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={() => setVegOnly(!vegOnly)}
            />
            Veg Only
          </label>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {message && (
        <div className="assistant-message">
          <h3>🍽 Suggestions for you</h3>
          <p>{message}</p>
        </div>
      )}

      {/* Results */}
      <ResultsList
        results={results}
        loading={loading}
        onShowRoute={(restaurant) => setMapTarget(restaurant)}
        userLocation={userCoords}
      />

      {/* Map Modal */}
      {mapTarget && userCoords && (
        <MapModal
          user={userCoords}
          target={mapTarget}
          onClose={() => setMapTarget(null)}
        />
      )}


      {/* --------------------------
          WHEEL PANEL (left slide-in)
          Inline styles & CSS scoped here so you don't have to touch global.css
          -------------------------- */}
      { /* Insert scoped style block for wheel visuals */ }
      <style>{`
        .wheel-overlay {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 100%;
          pointer-events: none;
        }
        .wheel-panel {
          pointer-events: auto;
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 420px;
          max-width: 92%;
          background: linear-gradient(180deg, #fffaf4 0%, #fff0e6 100%);
          box-shadow: 6px 10px 40px rgba(0,0,0,0.18);
          transform: translateX(-110%);
          transition: transform 420ms cubic-bezier(.2,.9,.3,1);
          z-index: 1060;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-right: 6px solid rgba(255,107,0,0.14);
        }
        .wheel-panel.open {
          transform: translateX(0);
        }
        .wheel-header {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:8px;
        }
        .wheel-title {
          font-size:20px;
          font-weight:800;
          color: #d44e18;
        }
        .close-wheel {
          background:transparent;
          border:none;
          font-size:20px;
          cursor:pointer;
          color:#666;
        }

        .wheel-area {
          display:flex;
          gap:12px;
          align-items:center;
          justify-content:flex-start;
        }

        /* wheel circle */
        .wheel {
          width: 260px;
          height: 260px;
          border-radius: 50%;
          overflow: hidden;
          position: relative;
          transition: transform 4.4s cubic-bezier(.12,.75,.28,1);
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
          background: conic-gradient(
            #ffd8c6 0deg, #ffd8c6 45deg,
            #fff2e8 45deg, #fff2e8 90deg,
            #ffd8c6 90deg, #ffd8c6 135deg,
            #fff2e8 135deg, #fff2e8 180deg,
            #ffd8c6 180deg, #ffd8c6 225deg,
            #fff2e8 225deg, #fff2e8 270deg,
            #ffd8c6 270deg, #ffd8c6 315deg,
            #fff2e8 315deg, #fff2e8 360deg
          );
        }
        .wheel .center {
          position:absolute;
          inset:0;
          display:flex;
          align-items:center;
          justify-content:center;
          font-weight:700;
          color:#bf5722;
        }
        .wheel-labels {
          position:absolute;
          inset:0;
          display:flex;
          align-items:center;
          justify-content:center;
          pointer-events:none;
        }
        .wheel-pointer {
          position: absolute;
          right: -22px;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.12);
          display:flex;
          align-items:center;
          justify-content:center;
        }
        .wheel-sector {
          {/* position:absolute; */}
          left:50%;
          top:50%;
          transform-origin: 0 0;
          width: 50%;
          height: 50%;
          display:flex;
          align-items:center;
          justify-content:flex-start;
          padding-left: 8px;
          font-weight:700;
          color:#6b3a26;
          text-shadow: 0 1px 0 rgba(255,255,255,0.7);
        }
        .wheel-actions {
          display:flex;
          flex-direction:column;
          gap:8px;
          min-width: 120px;
        }
        .spin-btn {
          background: linear-gradient(180deg, #ff7b21, #e65d00);
          color: #fff;
          border:none;
          padding:12px 18px;
          border-radius:999px;
          cursor:pointer;
          font-weight:800;
          box-shadow: 0 8px 20px rgba(230,93,0,0.16);
        }
        .spin-btn[disabled] {
          opacity:0.6;
          cursor: default;
          transform:none;
          box-shadow:none;
        }
        .wheel-info {
          background: rgba(255,255,255,0.6);
          padding:12px;
          border-radius:12px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
          color:#5b3b2a;
        }

        @media (max-width:600px) {
          .wheel-panel { width: 92%; padding: 16px; }
          .wheel { width: 200px; height:200px; }
        }
      `}</style>

      {/* overlay container (for accessible clicks) */}
      <div className="wheel-overlay" aria-hidden={!wheelOpen}>
        <div className={`wheel-panel ${wheelOpen ? "open" : ""}`} role="dialog" aria-modal="true">
          <div className="wheel-header">
            <div>
              <div className="wheel-title">Spin & Surprise</div>
              <div style={{ fontSize: 13, color: "#7a5a44" }}>Try your luck — auto-fill fields if you win</div>
            </div>
            <div>
              <button className="close-wheel" onClick={closeWheel} aria-label="Close">✕</button>
            </div>
          </div>

          <div className="wheel-area">
            {/* Wheel visual */}
            <div style={{ position: "relative" }}>
              <div
                ref={wheelRef}
                className="wheel"
                style={{ transform: `rotate(${rotation}deg)` }}
              >
                <div className="wheel-labels">
                  {/* place text labels around the wheel */}
                  {wheelSectors.map((s, i) => {
                    const angle = (360 / wheelSectors.length) * i;
                    // position by CSS transform
                    return (
                      <div
                        key={i}
                        className="wheel-sector"
                        style={{
                          transform: `rotate(${angle}deg) translate(-100%, -50%)`,
                          fontSize: 12,
                        }}
                      >
                        {s.label}
                      </div>
                    );
                  })}
                </div>

                <div className="center">🎲</div>
              </div>

              {/* pointer */}
              <div className="wheel-pointer">▼</div>
            </div>

            {/* Actions & info */}
            <div style={{ flex: 1 }}>
              <div className="wheel-actions">
                <button
                  className="spin-btn"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  title={isSpinning ? "Spinning..." : "Spin the wheel"}
                >
                  {isSpinning ? "Spinning…" : "Spin"}
                </button>

                <div className="wheel-info">
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#b84a1a" }}>
                    {wheelResult ? `${wheelResult.food} • ${wheelResult.budget ? `₹${wheelResult.budget}` : ""} • ${wheelResult.distance ? `${wheelResult.distance}km` : ""}` : "Random pick will fill the form"}
                  </div>

                  <div style={{ marginTop: 8, fontSize: 13 }}>
                    {wheelResult ? (
                      <>
                        <div><strong>Offer:</strong> {wheelResult.offer}</div>
                        {wheelResult.coupon && <div><strong>Coupon:</strong> <code style={{ background: "#fff2e8", padding: "2px 6px", borderRadius:6 }}>{wheelResult.coupon}</code></div>}
                      </>
                    ) : (
                      <div style={{ color: "#6b6b6b" }}>Click spin to get a surprise food + budget + distance.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* suggestions from wheel (3 nearby restaurants) */}
          <div style={{ marginTop: 6 }}>
            <div style={{ fontSize: 14, color: "#8a5b3a", fontWeight: 800 }}>Nearby picks (from surprise)</div>
            <div style={{ marginTop: 8 }}>{renderWheelSuggestions()}</div>
          </div>

          {/* footer note */}
          <div style={{ marginTop: "auto", fontSize: 12, color: "#6b4e3b" }}>
            If an offer appears, use the coupon at any of the picks above (validity subject to restaurant).
          </div>
        </div>
      </div>
    </div>
  );
}