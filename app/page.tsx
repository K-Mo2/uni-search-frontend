"use client";
import SearchAutocomplete from "@/components/ui/search";
import GenericSelect from "@/components/ui/DropdownSelect";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDestinations } from "@/lib/api/client";

const uniRankOptions = [
  { value: "10", label: "Top 10" },
  { value: "20", label: "Top 20" },
  { value: "30", label: "Top 30" },
  { value: "40", label: "Top 40" },
  { value: "50", label: "Top 50" },
];

export default function Home() {
  const [topN, setTopN] = useState<string | null>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [region, setRegion] = useState<string | null>("");
  const [country, setCountry] = useState<string | null>("");

  console.log("topN", topN);
  console.log("searchQuery", searchQuery);
  console.log("region", region);
  console.log("country", country);

  const { data: destinations } = useQuery({
    queryKey: ["getDestinations"],
    queryFn: getDestinations,
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full h-full bg-green-100">
        <SearchAutocomplete
          inputValue={searchQuery}
          setInputValue={setSearchQuery}
        />
        <GenericSelect
          onChange={setRegion}
          value={region}
          options={destinations?.regions || []}
          placeholder="Select a region"
        />
        <GenericSelect
          onChange={setCountry}
          value={country}
          options={destinations?.countries || []}
          placeholder="Select a country"
        />
        <GenericSelect
          onChange={setTopN}
          value={topN}
          options={uniRankOptions}
          placeholder="Select top N universities"
        />
      </main>
    </div>
  );
}
