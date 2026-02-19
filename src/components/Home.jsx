import React, { useState, useEffect } from "react";
import axios from "axios";
import UserProfile from "./UserProfile";

const Home = () => {
  const [randomMangas, setRandomMangas] = useState([]);
  const [newestMangas, setNewestMangas] = useState([]);
  const [topRatedMangas, setTopRatedMangas] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCover = async (mangas) => {
    const coverPromises = mangas.map((manga) =>
      axios.get(`https://api.mangadex.org/cover/${manga.relationships.find((rel) => rel.type === "cover_art").id}`)
    );
    const coverResponses = await Promise.all(coverPromises);

    return mangas.map((manga, index) => ({
      ...manga,
      coverUrl: `https://uploads.mangadex.org/covers/${manga.id}/${coverResponses[index].data.data.attributes.fileName}.256.jpg`,
    }));
  };

  useEffect(() => {
    const fetchMangas = async () => {
      try {
        const randomResponse = await axios.get("https://api.mangadex.org/manga?limit=10&includes[]=cover_art");
        const randomData = await fetchCover(randomResponse.data.data);
        setRandomMangas(randomData);

        const newestResponse = await axios.get(
          "https://api.mangadex.org/manga?limit=10&order[createdAt]=desc&includes[]=cover_art"
        );
        const newestData = await fetchCover(newestResponse.data.data);
        setNewestMangas(newestData);

        const topRatedResponse = await axios.get(
          "https://api.mangadex.org/manga?limit=50&order[popularity]=desc&includes[]=cover_art"
        );
        const mangasWithScores = topRatedResponse.data.data
          .filter((manga) => manga.attributes.score !== undefined)
          .sort((a, b) => b.attributes.score - a.attributes.score)
          .slice(0, 10);
        const topRatedData = await fetchCover(mangasWithScores);
        setTopRatedMangas(topRatedData);
      } catch (error) {
        console.error("Failed to fetch mangas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMangas();
  }, []);

  const MangaCard = ({ manga }) => (
    <div className="bg-gradient-to-b from-1 to-2 shadow-md rounded-lg overflow-hidden w-auto">
      <img
        src={manga.coverUrl}
        alt={manga.attributes.title.en || "Cover"}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold">{manga.attributes.title.en || "Untitled"}</h2>
        <p className="mt-2 text-neutral-100">
          {manga.attributes.description.en
            ? manga.attributes.description.en.substring(0, 100) + "..."
            : "No description available."}
        </p>
        <p className="mt-1 text-sm text-neutral-100">Score: {manga.attributes.score || "N/A"}</p>
        <a
          href={`https://mangadex.org/title/${manga.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-4 text-blue-500 hover:underline"
        >
          Read More
        </a>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-b from-3 to-2 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Manga Reader</h1>
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 pr-96">
          {loading ? (
            <p className="text-center">Loading...</p>
          ) : (
            <>
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Random Manga</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {randomMangas.map((manga) => (
                    <MangaCard key={manga.id} manga={manga} />
                  ))}
                </div>
              </section>
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Newest Manga</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {newestMangas.map((manga) => (
                    <MangaCard key={manga.id} manga={manga} />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>

        {/* Sidebar */}
        <UserProfile />
      </div>
    </div>
  );
};

export default Home;
