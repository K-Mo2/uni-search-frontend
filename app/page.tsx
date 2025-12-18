"use client";
import SearchAutocomplete from "@/components/ui/search";
import GenericSelect from "@/components/ui/DropdownSelect";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDestinations, getSearchResults } from "@/lib/api/client";
import { Subject, University } from "@/lib/types/types";
import UniversityCard from "@/components/ui/UniversityCard";

const uniRankOptions = [
  { value: "10", label: "Top 10" },
  { value: "20", label: "Top 20" },
  { value: "30", label: "Top 30" },
  { value: "40", label: "Top 40" },
  { value: "50", label: "Top 50" },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<Subject>({
    id: 0,
    subject_name: "",
  });
  const [region, setRegion] = useState<string | null>("");
  const [country, setCountry] = useState<string | null>("");
  const [topN, setTopN] = useState<string | null>("");

  console.log("topN", topN);
  console.log("searchQuery", searchQuery);
  console.log("region", region);
  console.log("country", country);

  const { data: destinations } = useQuery({
    queryKey: ["getDestinations"],
    queryFn: getDestinations,
  });

  const {
    data: searchResults,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["getSearchResults", searchQuery.id, region, country, topN],
    queryFn: () =>
      getSearchResults(
        searchQuery.id,
        region || undefined,
        country || undefined,
        topN ? parseInt(topN) : undefined
      ),
    enabled: false,
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className="flex min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full h-full">
        <div className="my-10">
          <SearchAutocomplete
            inputValue={searchQuery}
            setInputValue={setSearchQuery}
          />
        </div>
        <div className="flex flex-row w-full items-center justify-around">
          <div className="w-1/4">
            <GenericSelect
              onChange={setRegion}
              value={region}
              options={destinations?.regions || []}
              placeholder="Select a region"
              label="Select a region"
            />
          </div>
          <div className="w-1/4">
            <GenericSelect
              onChange={setCountry}
              value={country}
              options={destinations?.countries || []}
              placeholder="Select a country"
              label="Select a country"
            />
          </div>
          <div className="w-1/4">
            <GenericSelect
              onChange={setTopN}
              value={topN}
              options={uniRankOptions}
              placeholder="Select top N universities"
              label="Select top N universities"
            />
          </div>
        </div>
        <div className="w-full h-auto flex items-center justify-end my-10 px-20">
          <button
            onClick={() => searchQuery.id !== 0 && refetch()}
            className="text-white bg-blue-500 rounded w-20 h-10"
          >
            Search
          </button>
        </div>
        <div className="w-full h-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-20">
          {searchResults?.universities?.map((uni: University) => (
            <div key={uni.id} className="m-6">
              <UniversityCard
                institutionName={uni.name}
                subjectName={searchQuery.subject_name}
                subjectRank={uni.subject_rank_2025}
                country={uni.country}
                globalRank={uni.global_rank_2026}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
