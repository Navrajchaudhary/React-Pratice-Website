
import React, { createContext } from 'react'

const countries = [
  {
    id: 1,
    countryCode: "JP",
    country: "Japan",
    continent: "Asia",
    description:
      "Japan is famous for its advanced technology, beautiful cherry blossoms, rich culture, ancient temples, and delicious sushi.",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    countryCode: "FR",
    country: "France",
    continent: "Europe",
    description:
      "France is known for the Eiffel Tower, world-class cuisine, fashion, art museums, and beautiful countryside.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 3,
    countryCode: "US",
    country: "United States",
    continent: "North America",
    description:
      "The United States offers diverse landscapes, iconic cities, national parks, and a strong influence on technology and entertainment.",
    image:
      "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: 4,
    countryCode: "AU",
    country: "Australia",
    continent: "Oceania",
    description:
      "Australia is famous for the Sydney Opera House, Great Barrier Reef, unique wildlife, and stunning beaches.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QXVzdHJhbGlhfGVufDB8fDB8fHww"
  }
];

const exploreData = [
  {
    id: 1,
    icon: "FaGlobeAsia",
    title: "Culture",
    description:
      "Discover unique traditions, festivals, languages, and customs from around the world.",
  },
  {
    id: 2,
    icon: "FaLandmark",
    title: "Landmarks",
    description:
      "Explore famous monuments, historical buildings, and iconic destinations.",
  },
  {
    id: 3,
    icon: "FaUtensils",
    title: "Food & Cuisine",
    description:
      "Experience delicious local dishes, street food, and traditional recipes.",
  },
  {
    id: 4,
    icon: "FaMountain",
    title: "Nature",
    description:
      "Discover mountains, beaches, forests, deserts, and breathtaking landscapes.",
  },
  {
    id: 5,
    icon: "FaBookOpen",
    title: "History",
    description:
      "Learn about ancient civilizations, historical events, and cultural heritage.",
  },
];

const countryPagesData = [
  {
    id: 1,
    icon: "FaFlag",
    title: "National Flag",
    description:
      "Explore the national flags of different countries and learn about their colors, symbols, and meanings.",
  },
  {
    id: 2,
    icon: "FaCity",
    title: "Capital & Cities",
    description:
      "Discover capital cities, major urban centers, and important metropolitan areas around the world.",
  },
  {
    id: 3,
    icon: "FaUsers",
    title: "Population Data",
    description:
      "View population statistics, population density, growth rates, and demographic insights for countries.",
  },
  {
    id: 4,
    icon: "FaLanguage",
    title: "Languages",
    description:
      "Learn about official languages, regional dialects, and linguistic diversity across nations.",
  },
  {
    id: 5,
    icon: "FaMapMarkedAlt",
    title: "Regions & Geography",
    description:
      "Explore continents, regions, borders, mountains, rivers, and geographical features of countries.",
  },
  {
    id: 6,
    icon: "FaLightbulb",
    title: "Notable Facts",
    description:
      "Discover interesting facts, national symbols, famous achievements, and unique characteristics of countries.",
  },
];

export const Data = createContext() 

const WorldDataApi = ({children}) => {

  return (
    <div>
      <Data.Provider value={{countries, exploreData, countryPagesData}}>
        {children}
      </Data.Provider>
    </div>
  )
}

export default WorldDataApi
