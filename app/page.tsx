"use client";
import { useState } from "react";

type Lang = "nl" | "en";
type Role = "donor" | "bene";

const t: Record<Lang, Record<string, string>> = {
  nl: {
    appName: "oogst", donorTab: "Donor", beneTab: "Begunstigde",
    goodMorning: "Goedemorgen,", donorName: "Bakkerij de Mol",
    beneName: "Voedselbank Amsterdam Noord",
    donations: "donaties", thisMonth: "dit maand",
    saved: "Bespaard", food: "voedsel", verified: "Geverif.", active: "actief",
    noAlert: "Geen actief alert", postPrompt: "Post een alert als je surplus hebt.",
    newAlert: "+ Nieuw alert", recentDonations: "Recente donaties", yesterday: "gisteren",
    newAlertTitle: "Nieuw surplus alert", category: "Categorie", quantity: "Hoeveelheid",
    pickupWindow: "Ophaalvenster vandaag", from: "Vanaf", until: "Tot",
    allergens: "Allergenen", notes: "Toelichting (optioneel)",
    notesPlaceholder: "Mix van croissants, roggebrood en taartpunten",
    postBtn: "Alert plaatsen", activeAlert: "Alert actief",
    pickupStarts: "Ophaalvenster begint over", claimedAgo: "min geleden",
    contact: "Contactpersoon", cancelAlert: "Alert annuleren",
    nearby: "Aanbod in de buurt", available: "beschikbaar",
    all: "Alles", urgent: "Urgent", nearbyFilter: "Dichtbij", pickup: "ophalen:",
    detail: "Detail", description: "Omschrijving", claimBtn: "Ophaling claimen",
    claimLegal: "Door te claimen aanvaard je de NVWA-voedselveiligheidsrichtlijnen",
    claimSuccess: "Ophaling geclaimd!", claimSubtitle: "Jij en de donor zijn allebei op de hoogte gebracht.",
    pickupWindowLabel: "Ophaalvenster", today: "Vandaag", donorContact: "Contactpersoon donor",
    markCollected: "Markeer als opgehaald (beschikbaar na 17:00)", cancelClaim: "Claim annuleren",
    liability: "Door te claimen aanvaard je de verantwoordelijkheid voor voedselveiligheid na ophaling, conform de NVWA-richtlijnen.",
    settingsTitle: "Instellingen", language: "Taal", languageSub: "Kies de taal van de app",
    account: "Account", accountName: "Naam", accountType: "Type account", accountStatus: "Status",
    notifications: "Meldingen", notifNew: "Nieuwe alerts in de buurt",
    notifClaimed: "Alert geclaimd bevestiging", notifPickup: "Ophaalherinnering",
    about: "Over Oogst", version: "Versie", logout: "Uitloggen", selected: "Geselecteerd",
    bread: "Brood & Gebak", soups: "Soepen & Salades", hot: "Warme maaltijden",
    gluten: "Gluten", nuts: "Noten", dairy: "Lactose", eggs: "Eieren", none: "Geen",
    address: "Haarlemmerstraat 42, Amsterdam",
    descText: "Mix van croissants, roggebrood en overige gebakjes van vandaag.",
    contactName: "Jan de Bakker", timeLeft: "Nog 35 minuten beschikbaar",
    homeNav: "Home", historyNav: "Historie", profileNav: "Profiel",
    feedNav: "Aanbod", claimedNav: "Geclaimd", daysAgo: "dagen geleden",
  },
  en: {
    appName: "oogst", donorTab: "Donor", beneTab: "Beneficiary",
    goodMorning: "Good morning,", donorName: "Bakkerij de Mol",
    beneName: "Voedselbank Amsterdam Noord",
    donations: "donations", thisMonth: "this month",
    saved: "Saved", food: "food", verified: "Verified", active: "active",
    noAlert: "No active alert", postPrompt: "Post an alert when you have surplus food.",
    newAlert: "+ New alert", recentDonations: "Recent donations", yesterday: "yesterday",
    newAlertTitle: "New surplus alert", category: "Category", quantity: "Quantity",
    pickupWindow: "Pickup window today", from: "From", until: "Until",
    allergens: "Allergens", notes: "Notes (optional)",
    notesPlaceholder: "Mix of croissants, rye bread and pastries",
    postBtn: "Post alert", activeAlert: "Alert active",
    pickupStarts: "Pickup window starts in", claimedAgo: "min ago",
    contact: "Contact person", cancelAlert: "Cancel alert",
    nearby: "Available near you", available: "available",
    all: "All", urgent: "Urgent", nearbyFilter: "Nearby", pickup: "pickup in:",
    detail: "Detail", description: "Description", claimBtn: "Claim pickup",
    claimLegal: "By claiming you accept the NVWA food safety guidelines",
    claimSuccess: "Pickup claimed!", claimSubtitle: "Both you and the donor have been notified.",
    pickupWindowLabel: "Pickup window", today: "Today", donorContact: "Donor contact person",
    markCollected: "Mark as collected (available after 17:00)", cancelClaim: "Cancel claim",
    liability: "By claiming you accept responsibility for food safety after collection, in accordance with NVWA guidelines.",
    settingsTitle: "Settings", language: "Language", languageSub: "Choose the app language",
    account: "Account", accountName: "Name", accountType: "Account type", accountStatus: "Status",
    notifications: "Notifications", notifNew: "New alerts nearby",
    notifClaimed: "Alert claimed confirmation", notifPickup: "Pickup reminder",
    about: "About Oogst", version: "Version", logout: "Log out", selected: "Selected",
    bread: "Bread & Pastries", soups: "Soups & Salads", hot: "Hot meals",
    gluten: "Gluten", nuts: "Nuts", dairy: "Dairy", eggs: "Eggs", none: "None",
    address: "Haarlemmerstraat 42, Amsterdam",
    descText: "Mix of croissants, rye bread and assorted pastries from today.",
    contactName: "Jan de Bakker", timeLeft: "35 minutes remaining",
    homeNav: "Home", historyNav: "History", profileNav: "Profile",
    feedNav: "Available", claimedNav: "Claimed", daysAgo: "days ago",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("nl");
  const [role, setRole] = useState<Role>("donor");
  const [screen, setScreen] = useState(0);
  const tx = (k: string) => t[lang][k] ?? k;

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-start py-10 px-4">
      <div className="mb-6 text-xs text-gray-400 uppercase tracking-widest">Oogst · prototype</div>
      <div className="flex rounded-full overflow-hidden border border-gray-200 mb-6">
        {(["donor", "bene"] as Role[]).map((r) => (
          <button key={r} onClick={() => { setRole(r); setScreen(0); }}
            className="px-6 py-2 text-sm font-medium transition-all"
            style={{ background: role === r ? "#27500A" : "transparent", color: role === r ? "#C0DD97" : "#888" }}>
            {r === "donor" ? tx("donorTab") : tx("beneTab")}
          </button>
        ))}
      </div>
      <div className="w-[320px] rounded-[38px] border-2 border-gray-200 bg-white overflow-hidden shadow-lg">
        <div className="px-5 py-3 flex justify-between items-center" style={{ background: "#27500A" }}>
          <span className="text-xs font-medium" style={{ color: "#9FE1CB" }}>9:41</span>
          <span className="text-base font-medium tracking-widest" style={{ color: "#E1F5EE" }}>oogst</span>
          <div className="w-4 h-2 border border-[#9FE1CB] rounded-sm flex items-center px-px">
            <div className="w-2 h-1.5 rounded-sm bg-[#9FE1CB]" />
          </div>
        </div>
        <div className="min-h-[500px] bg-gray-50">
          {role === "donor" && screen === 0 && <DonorHome tx={tx} onNew={() => setScreen(1)} />}
          {role === "donor" && screen === 1 && <DonorForm tx={tx} onBack={() => setScreen(0)} onPost={() => setScreen(2)} />}
          {role === "donor" && screen === 2 && <DonorLive tx={tx} onBack={() => setScreen(0)} />}
          {role === "bene" && screen === 0 && <BeneFeed tx={tx} onSelect={() => setScreen(1)} />}
          {role === "bene" && screen === 1 && <BeneDetail tx={tx} onBack={() => setScreen(0)} onClaim={() => setScreen(2)} />}
          {role === "bene" && screen === 2 && <BeneClaimed tx={tx} />}
          {screen === 3 && <Settings tx={tx} lang={lang} setLang={setLang} role={role} onBack={() => setScreen(0)} />}
        </div>
        <div className="flex border-t border-gray-100 bg-white py-2">
          {(role === "donor"
            ? [tx("homeNav"), tx("historyNav"), tx("profileNav")]
            : [tx("feedNav"), tx("claimedNav"), tx("profileNav")]
          ).map((label, i) => (
            <button key={i} onClick={() => setScreen(i === 2 ? 3 : i)} className="flex-1 text-center text-[11px] py-1"
              style={{ color: (i === 2 && screen === 3) || (i < 2 && screen === i) ? "#3B6D11" : "#aaa", fontWeight: (i === 2 && screen === 3) || (i < 2 && screen === i) ? 500 : 400 }}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 mt-6 items-center">
        {[0, 1, 2].map((i) => (
          <button key={i} onClick={() => setScreen(i)} className="rounded-full transition-all"
            style={{ width: screen === i ? 18 : 8, height: 8, background: screen === i ? "#3B6D11" : "#ccc" }} />
        ))}
      </div>
    </main>
  );
}

function Card({ children, urgent }: { children: React.ReactNode; urgent?: boolean }) {
  return (
    <div className="rounded-xl p-3 mb-2.5" style={{ background: "white", border: urgent ? "0.5px solid #639922" : "0.5px solid #e5e5e5" }}>
      {children}
    </div>
  );
}

function Tag({ text, bg, color, border }: { text: string; bg: string; color: string; border?: string }) {
  return (
    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
      style={{ background: bg, color, border: border ? `0.5px solid ${border}` : undefined }}>
      {text}
    </span>
  );
}

function Section({ label }: { label: string }) {
  return <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide mb-1.5">{label}</p>;
}

function DonorHome({ tx, onNew }: { tx: (k: string) => string; onNew: () => void }) {
  return (
    <div className="p-4">
      <p className="text-[10px] text-gray-400 mb-0.5">{tx("goodMorning")}</p>
      <p className="text-[17px] font-medium text-gray-900 mb-4">{tx("donorName")}</p>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[["12", tx("donations"), tx("thisMonth")], ["48 kg", tx("saved"), tx("food")], ["✓", tx("verified"), tx("active")]].map(([v, l, s]) => (
          <div key={l} className="bg-white rounded-lg p-2.5 text-center border border-gray-100">
            <p className="text-base font-medium mb-0.5" style={{ color: "#3B6D11" }}>{v}</p>
            <p className="text-[10px] text-gray-500">{l}</p>
            <p className="text-[9px] text-gray-400">{s}</p>
          </div>
        ))}
      </div>
      <Section label={tx("noAlert")} />
      <div className="bg-white border border-dashed border-gray-300 rounded-xl p-4 text-center mb-4">
        <p className="text-sm text-gray-500 mb-3 leading-relaxed">{tx("postPrompt")}</p>
        <button onClick={onNew} className="text-sm font-medium px-5 py-2 rounded-full" style={{ background: "#3B6D11", color: "#EAF3DE" }}>
          {tx("newAlert")}
        </button>
      </div>
      <Section label={tx("recentDonations")} />
      {[[tx("bread"), `1 ${tx("yesterday")}`], [tx("soups"), `3 ${tx("daysAgo")}`], ["Gebak", `5 ${tx("daysAgo")}`]].map(([type, when]) => (
        <Card key={type}>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[13px] font-medium text-gray-900">{type}</p>
              <p className="text-[11px] text-gray-400">{when}</p>
            </div>
            <Tag text="~6 kg" bg="#EAF3DE" color="#27500A" />
          </div>
        </Card>
      ))}
    </div>
  );
}

function DonorForm({ tx, onBack, onPost }: { tx: (k: string) => string; onBack: () => void; onPost: () => void }) {
  const [qty, setQty] = useState(6);
  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack} className="w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: "#EAF3DE", color: "#3B6D11" }}>←</button>
        <p className="text-[15px] font-medium text-gray-900">{tx("newAlertTitle")}</p>
      </div>
      <Section label={tx("category")} />
      <div className="flex flex-wrap gap-1.5 mb-3.5">
        {[tx("bread"), tx("soups"), tx("hot"), "Overig"].map((l, i) => (
          <div key={l} className="px-3 py-1 rounded-full text-xs cursor-pointer"
            style={{ background: i === 0 ? "#3B6D11" : "white", color: i === 0 ? "#EAF3DE" : "#888", border: i === 0 ? "0.5px solid #3B6D11" : "0.5px solid #e5e5e5", fontWeight: i === 0 ? 500 : 400 }}>
            {l}
          </div>
        ))}
      </div>
      <Section label={tx("quantity")} />
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-3 py-2 mb-3.5">
        <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-7 h-7 rounded-full border border-gray-200 bg-gray-50 text-base text-gray-700 flex items-center justify-center">−</button>
        <div className="flex-1 text-center"><span className="text-xl font-medium text-gray-900">{qty}</span><span className="text-sm text-gray-500"> kg</span></div>
        <button onClick={() => setQty(qty + 1)} className="w-7 h-7 rounded-full border border-gray-200 bg-gray-50 text-base text-gray-700 flex items-center justify-center">+</button>
      </div>
      <Section label={tx("pickupWindow")} />
      <div className="flex gap-2 mb-3.5 items-center">
        {["17:00", "18:00"].map((time, i) => (
          <div key={time} className="flex-1 bg-white border border-gray-200 rounded-lg p-2 text-center">
            <p className="text-[10px] text-gray-400 mb-0.5">{i === 0 ? tx("from") : tx("until")}</p>
            <p className="text-base font-medium text-gray-900">{time}</p>
          </div>
        ))}
      </div>
      <Section label={tx("allergens")} />
      <div className="flex flex-wrap gap-1.5 mb-3.5">
        {[[tx("gluten"), true], [tx("nuts"), false], [tx("dairy"), false], [tx("eggs"), true], [tx("none"), false]].map(([l, a]) => (
          <div key={String(l)} className="px-2.5 py-1 rounded-full text-[11px]"
            style={{ background: a ? "#FAEEDA" : "white", color: a ? "#633806" : "#888", border: `0.5px solid ${a ? "#BA7517" : "#e5e5e5"}` }}>
            {String(l)}
          </div>
        ))}
      </div>
      <Section label={tx("notes")} />
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 mb-4 min-h-[52px]">
        <p className="text-xs text-gray-400">&quot;{tx("notesPlaceholder")}&quot;</p>
      </div>
      <button onClick={onPost} className="w-full py-3 rounded-lg text-sm font-medium" style={{ background: "#3B6D11", color: "#EAF3DE" }}>
        {tx("postBtn")}
      </button>
    </div>
  );
}

function DonorLive({ tx, onBack }: { tx: (k: string) => string; onBack: () => void }) {
  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-3.5">
        <div className="w-2 h-2 rounded-full bg-green-500" />
        <p className="text-xs font-medium" style={{ color: "#3B6D11" }}>{tx("activeAlert")}</p>
      </div>
      <Card>
        <p className="text-[15px] font-medium text-gray-900 mb-2">{tx("bread")}</p>
        <div className="flex gap-1.5 flex-wrap mb-2.5">
          <Tag text="~6 kg" bg="#EAF3DE" color="#27500A" />
          <Tag text="17:00–18:00" bg="#EAF3DE" color="#27500A" />
          <Tag text={`${tx("gluten")} · ${tx("eggs")}`} bg="#FAEEDA" color="#633806" border="#BA7517" />
        </div>
        <div className="bg-gray-50 rounded-md px-3 py-2.5">
          <p className="text-[10px] text-gray-400 mb-0.5">{tx("pickupStarts")}</p>
          <p className="text-2xl font-medium text-gray-900">1u 23m</p>
        </div>
      </Card>
      <div className="rounded-xl p-3.5 mb-2.5" style={{ background: "#EAF3DE", border: "0.5px solid #639922" }}>
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#27500A" }}>
            <span className="text-xs font-medium" style={{ color: "#C0DD97" }}>VB</span>
          </div>
          <div>
            <p className="text-[10px] font-medium mb-0.5" style={{ color: "#3B6D11" }}>Geclaimd · 3 {tx("claimedAgo")}</p>
            <p className="text-sm font-medium" style={{ color: "#173404" }}>Voedselbank Amsterdam Noord</p>
            <p className="text-[11px] mt-0.5" style={{ color: "#3B6D11" }}>ANBI ✓ · 0.4 km</p>
          </div>
        </div>
        <div className="border-t mt-2.5 mb-2" style={{ borderColor: "#639922" }} />
        <p className="text-[10px] text-gray-500 mb-0.5">{tx("contact")}</p>
        <p className="text-[13px] font-medium" style={{ color: "#173404" }}>Maria Hendriksen</p>
        <p className="text-xs mt-0.5" style={{ color: "#3B6D11" }}>+31 6 87 34 12 90</p>
      </div>
      <button onClick={onBack} className="w-full py-2.5 rounded-lg text-sm text-gray-500 border border-gray-200 bg-transparent">
        {tx("cancelAlert")}
      </button>
    </div>
  );
}

function BeneFeed({ tx, onSelect }: { tx: (k: string) => string; onSelect: () => void }) {
  const items = [
    { name: tx("donorName"), type: tx("bread"), dist: "400m", time: "35 min", urgent: true, kg: "~6 kg" },
    { name: "Grand Café Central", type: tx("soups"), dist: "1.2 km", time: "2u 15m", urgent: false, kg: "~4 kg" },
    { name: "De Volkskeuken", type: tx("hot"), dist: "800m", time: "1u 40m", urgent: false, kg: "~8 kg" },
  ];
  return (
    <div className="p-4">
      <p className="text-[10px] text-gray-400 mb-0.5">Amsterdam, Noord</p>
      <div className="flex justify-between items-end mb-3">
        <p className="text-[17px] font-medium text-gray-900">{tx("nearby")}</p>
        <Tag text={`3 ${tx("available")}`} bg="#FAEEDA" color="#633806" />
      </div>
      <div className="flex gap-1.5 mb-4">
        {[tx("all"), tx("urgent"), tx("nearbyFilter")].map((l, i) => (
          <div key={l} className="px-3 py-1 rounded-full text-xs cursor-pointer"
            style={{ background: i === 0 ? "#3B6D11" : "white", color: i === 0 ? "#EAF3DE" : "#888", border: i === 0 ? "0.5px solid #3B6D11" : "0.5px solid #e5e5e5" }}>
            {l}
          </div>
        ))}
      </div>
      {items.map((it, idx) => (
        <div key={it.name} onClick={idx === 0 ? onSelect : undefined}
          className="bg-white rounded-xl p-3 mb-2.5 cursor-pointer"
          style={{ border: `0.5px solid ${it.urgent ? "#639922" : "#e5e5e5"}` }}>
          <div className="flex justify-between items-start mb-1.5">
            <div>
              <p className="text-[13px] font-medium text-gray-900">{it.name}</p>
              <p className="text-[11px] text-gray-500">{it.type}</p>
            </div>
            {it.urgent && <Tag text="URGENT" bg="#FAEEDA" color="#633806" />}
          </div>
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <span className="text-[11px] text-gray-400">{it.dist}</span>
              <span className="text-[11px] text-gray-400">·</span>
              <span className="text-[11px] text-gray-400">{it.kg}</span>
            </div>
            <span className="text-[11px]" style={{ color: it.urgent ? "#BA7517" : "#aaa", fontWeight: it.urgent ? 500 : 400 }}>
              {tx("pickup")} {it.time}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function BeneDetail({ tx, onBack, onClaim }: { tx: (k: string) => string; onBack: () => void; onClaim: () => void }) {
  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-3.5">
        <button onClick={onBack} className="w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: "#EAF3DE", color: "#3B6D11" }}>←</button>
        <p className="text-[15px] font-medium text-gray-900">{tx("detail")}</p>
      </div>
      <Card>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[15px] font-medium text-gray-900 mb-0.5">{tx("donorName")}</p>
            <p className="text-[11px] text-gray-500">{tx("address")}</p>
          </div>
          <Tag text="URGENT" bg="#FAEEDA" color="#633806" />
        </div>
        <div className="border-t border-gray-100 my-2.5" />
        <div className="flex gap-1.5 flex-wrap">
          <Tag text={tx("bread")} bg="#EAF3DE" color="#27500A" />
          <Tag text="~6 kg" bg="#EAF3DE" color="#27500A" />
          <Tag text="KvK ✓" bg="#EAF3DE" color="#27500A" />
        </div>
      </Card>
      <Card>
        <p className="text-[10px] text-gray-500 font-medium mb-1">{tx("pickupWindowLabel")}</p>
        <p className="text-[17px] font-medium text-gray-900 mb-0.5">{tx("today")}, 17:00–18:00</p>
        <p className="text-xs font-medium" style={{ color: "#BA7517" }}>{tx("timeLeft")}</p>
      </Card>
      <Card>
        <p className="text-[10px] text-gray-500 font-medium mb-1">{tx("description")}</p>
        <p className="text-xs text-gray-800 mb-2.5 leading-relaxed">{tx("descText")}</p>
        <p className="text-[10px] text-gray-500 font-medium mb-1.5">{tx("allergens")}</p>
        <div className="flex gap-1.5">
          <Tag text={tx("gluten")} bg="#FAEEDA" color="#633806" border="#BA7517" />
          <Tag text={tx("eggs")} bg="#FAEEDA" color="#633806" border="#BA7517" />
        </div>
      </Card>
      <div className="h-20 bg-white border border-gray-200 rounded-lg flex items-center justify-center mb-3.5">
        <span className="text-xs text-gray-400">Kaart · 400m van jouw locatie</span>
      </div>
      <button onClick={onClaim} className="w-full py-3 rounded-lg text-sm font-medium mb-2" style={{ background: "#3B6D11", color: "#EAF3DE" }}>
        {tx("claimBtn")}
      </button>
      <p className="text-[10px] text-gray-400 text-center">{tx("claimLegal")}</p>
    </div>
  );
}

function BeneClaimed({ tx }: { tx: (k: string) => string }) {
  return (
    <div className="p-5">
      <div className="text-center mb-5">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "#EAF3DE" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12l5 5L19 7" stroke="#3B6D11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-lg font-medium text-gray-900 mb-1">{tx("claimSuccess")}</p>
        <p className="text-xs text-gray-500 leading-relaxed">{tx("claimSubtitle")}</p>
      </div>
      <Card>
        <div className="flex justify-between items-start mb-2.5">
          <div>
            <p className="text-sm font-medium text-gray-900">{tx("donorName")}</p>
            <p className="text-[11px] text-gray-500 mt-0.5">{tx("bread")} · ~6 kg</p>
          </div>
          <Tag text={tx("today")} bg="#EAF3DE" color="#27500A" />
        </div>
        <div className="bg-gray-50 rounded-md px-3 py-2.5">
          <p className="text-[10px] text-gray-400 mb-0.5">{tx("pickupWindowLabel")}</p>
          <p className="text-[15px] font-medium text-gray-900 mb-0.5">17:00 – 18:00</p>
          <p className="text-[11px] text-gray-500">{tx("address")}</p>
        </div>
      </Card>
      <div className="rounded-xl p-3.5 mb-2.5" style={{ background: "#EAF3DE", border: "0.5px solid #639922" }}>
        <p className="text-[10px] font-medium mb-1.5" style={{ color: "#3B6D11" }}>{tx("donorContact")}</p>
        <p className="text-sm font-medium" style={{ color: "#173404" }}>{tx("contactName")}</p>
        <p className="text-xs mt-0.5" style={{ color: "#3B6D11" }}>+31 6 23 45 67 89</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg px-3 py-2.5 mb-3.5">
        <p className="text-[11px] text-gray-500 leading-relaxed">{tx("liability")}</p>
      </div>
      <button disabled className="w-full py-2.5 rounded-lg text-xs text-gray-400 border border-gray-200 bg-gray-50 mb-2 cursor-not-allowed">
        {tx("markCollected")}
      </button>
      <button className="w-full py-2.5 rounded-lg text-xs text-gray-500 border border-gray-200 bg-transparent">
        {tx("cancelClaim")}
      </button>
    </div>
  );
}

function Settings({ tx, lang, setLang, role, onBack }: { tx: (k: string) => string; lang: Lang; setLang: (l: Lang) => void; role: Role; onBack: () => void }) {
  return (
    <div className="p-4">
      <p className="text-[17px] font-medium text-gray-900 mb-5">{tx("settingsTitle")}</p>
      <div className="rounded-xl p-3.5 mb-4" style={{ background: "#EAF3DE", border: "0.5px solid #639922" }}>
        <p className="text-[11px] font-medium uppercase tracking-wide mb-1" style={{ color: "#3B6D11" }}>{tx("language")}</p>
        <p className="text-xs text-gray-500 mb-3">{tx("languageSub")}</p>
        <div className="flex gap-2">
          {(["nl", "en"] as Lang[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} className="flex-1 p-2.5 rounded-lg text-center transition-all"
              style={{ border: lang === l ? "1.5px solid #3B6D11" : "0.5px solid #e5e5e5", background: lang === l ? "#EAF3DE" : "white" }}>
              <p className="text-lg mb-1">{l === "nl" ? "🇳🇱" : "🇬🇧"}</p>
              <p className="text-xs font-medium" style={{ color: lang === l ? "#27500A" : "#555" }}>{l === "nl" ? "Nederlands" : "English"}</p>
              {lang === l && <p className="text-[10px] mt-0.5" style={{ color: "#3B6D11" }}>{tx("selected")}</p>}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-3">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide px-3.5 pt-2.5 pb-1.5">{tx("account")}</p>
        {[[tx("accountName"), role === "donor" ? tx("donorName") : tx("beneName")], [tx("accountType"), role === "donor" ? "Donor" : "Beneficiary"], [tx("accountStatus"), role === "donor" ? "KvK ✓" : "ANBI ✓"]].map(([label, val]) => (
          <div key={label} className="flex justify-between items-center px-3.5 py-2.5 border-t border-gray-100">
            <span className="text-[13px] text-gray-500">{label}</span>
            <span className="text-[13px] font-medium text-gray-900">{val}</span>
          </div>
        ))}
      </div>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-3">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide px-3.5 pt-2.5 pb-1.5">{tx("notifications")}</p>
        {[[tx("notifNew"), true], [tx("notifClaimed"), true], [tx("notifPickup"), false]].map(([label, on]) => (
          <div key={String(label)} className="flex justify-between items-center px-3.5 py-2.5 border-t border-gray-100">
            <span className="text-[13px] text-gray-800 flex-1 mr-3">{String(label)}</span>
            <div className="w-9 h-5 rounded-full relative flex-shrink-0" style={{ background: on ? "#3B6D11" : "#ccc" }}>
              <div className="w-4 h-4 rounded-full bg-white absolute top-0.5" style={{ [on ? "right" : "left"]: 2 }} />
            </div>
          </div>
        ))}
      </div>
      <button className="w-full py-2.5 rounded-lg text-sm border mt-2" style={{ color: "#A32D2D", borderColor: "#F09595" }}>
        {tx("logout")}
      </button>
    </div>
  );
}
