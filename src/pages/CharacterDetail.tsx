import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCharacterById } from "../api/rickMortyApi";
import { useNavigate, useParams } from "@tanstack/react-router";

const CharacterDetail: React.FC = () => {
  const params = useParams({ from: "/character/$id" });
  const id = params?.id;

  const navigate = useNavigate();

  if (!id) return <div>Character ID not found in route.</div>;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["character", id],
    queryFn: () => fetchCharacterById(id!),
    enabled: !!id,
  });

  if (isLoading) return <div>Loading character...</div>;
  if (isError || !data) return <div>Error loading character.</div>;

  return (
    <div>
      <button onClick={() => navigate({ to: "/" })}>Back to List</button>
      <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
        <img src={data.image} alt={data.name} width={240} style={{ borderRadius: 8 }} />
        <div>
          <h2>{data.name}</h2>
          <p><strong>Status:</strong> {data.status}</p>
          <p><strong>Species:</strong> {data.species}</p>
          <p><strong>Gender:</strong> {data.gender}</p>
          <p><strong>Origin:</strong> {data.origin.name}</p>
          <p><strong>Location:</strong> {data.location.name}</p>
          <p><strong>Episodes:</strong> {data.episode.length}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;
