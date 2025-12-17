import axios from "axios";
import type { Destination, SearchResult, Subject } from "../types/types";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getSubjects = async () => {
  try {
    const response = await apiClient.get<Subject[]>("/subjects");
    console.log("subjects", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching subjects:", error);
    return [];
  }
};

export const getDestinations = async () => {
  try {
    const response = await apiClient.get<Destination>("/destinations");
    return response.data;
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return { regions: [], countries: [] };
  }
};

export const getSearchResults = async (
  subjectId: number,
  destination?: string,
  topN?: number
) => {
  try {
    const response = await apiClient.get<SearchResult[]>("/search", {
      params: {
        subject_id: subjectId,
        destination: destination,
        top_n: topN,
        page: 1,
        page_size: 20,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching search results:", error);
    return [];
  }
};

export default apiClient;
