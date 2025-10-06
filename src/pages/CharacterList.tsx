import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCharacters } from "../api/rickMortyApi";
import CharacterTable from "../components/CharacterTable";
import { useNavigate } from "@tanstack/react-router";

const STORAGE_KEY = "rm_current_page";

const CharacterList: React.FC = () => {
  const urlPage = Number(new URLSearchParams(window.location.search).get("page")) || undefined;
  const stored = Number(localStorage.getItem(STORAGE_KEY)) || undefined;
  const initialPage = urlPage || stored || 1;

  const [page, setPage] = useState<number>(initialPage);
  const navigate = useNavigate();

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    keepPreviousData: true,
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(page));
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(page));
    window.history.replaceState({}, "", url.toString());
  }, [page]);

  const onRowClick = (id: number) => navigate({ to: `/character/${id}` });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading characters.</div>;
  if (!data) return <div>No data</div>;

  return (
    <div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        <button onClick={() => refetch()}>Refresh</button>
        {isFetching && <span>Updating...</span>}
      </div>

      <CharacterTable data={data.results} onRowClick={onRowClick} />

      <div style={{ marginTop: 16, display: "flex", gap: 8, alignItems: "center" }}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span>
          Page {page} {data.info.pages ? `of ${data.info.pages}` : ""}
        </span>
        <button onClick={() => setPage((p) => p + 1)} disabled={!data.info.next}>
          Next
        </button>
        <div style={{ marginLeft: "auto" }}>
          <small>Total: {data.info.count} characters</small>
        </div>
      </div>
    </div>
  );
};

export default CharacterList;
