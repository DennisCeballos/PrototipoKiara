export type Vaccine = {
  name: string;
  date: string;
  next: string;
  clinic: string;
};
export type Pet = {
  id: string;
  name: string;
  species: string;
  breed: string;
  birth: string;
  sex: string;
  description: string;
  food: string;
  allergies: string;
  conditions: string;
  meds: string;
  emergency: string;
  vet: string;
  active: boolean;
  visits: string[];
  vaccines: Vaccine[];
  imagen: string;
};
export type Owner = {
  id: string;
  name: string;
  email: string;
  phone: string;
  pets: Pet[];
};
const pet = (
  id: string,
  name: string,
  species: string,
  breed: string,
  sex: string,
  imagen: string,
): Pet => ({
  id,
  name,
  species,
  breed,
  sex,
  birth: "2022-05-12",
  description:
    species === "Perro"
      ? "Pelaje claro, collar verde. Muy amigable."
      : "Pelaje gris y blanco. Algo tímido.",
  food: "Alimento balanceado, dos veces al día.",
  allergies: "Ninguna conocida",
  conditions: "Ninguna registrada",
  meds: "Ninguno",
  emergency: "Contacto alternativo de demostración",
  vet: "Veterinaria Patitas (ficticia)",
  active: true,
  visits: ["2026-11-25T10:30:00", "2026-11-20T16:15:00"],
  vaccines: [
    {
      name: "Rabia",
      date: "2026-05-12",
      next: "2027-05-12",
      clinic: "Veterinaria Patitas",
    },
    {
      name: species === "Perro" ? "Moquillo" : "Triple felina",
      date: "2026-05-12",
      next: "2027-05-12",
      clinic: "Veterinaria Patitas",
    },
  ],
  imagen: imagen
});
export const initialOwners: Owner[] = [
  {
    id: "ana",
    name: "Ana Torres",
    email: "ana@example.com",
    phone: "+51900000001",
    pets: [
      pet("luna-a1", "Luna", "Perro", "Golden retriever", "Hembra", "/images/mascotas/Mascotas Luna.jpg"),
    ],
  },
  {
    id: "diego",
    name: "Diego Ramos",
    email: "diego@example.com",
    phone: "+51900000002",
    pets: [
      pet("rocky-d1", "Rocky", "Perro", "Beagle", "Macho", "/images/mascotas/MascotasRocky.jpg"),
    ],
  },
  {
    id: "valeria",
    name: "Valeria Silva",
    email: "valeria@example.com",
    phone: "+51900000003",
    pets: [
      pet("oliver-v1", "Oliver", "Gato", "Siamés", "Macho", "/images/mascotas/Mascotas Oliver.jpg"),
      pet("coco-v2", "Coco", "Perro", "Poodle", "Hembra", "/images/mascotas/Mascotas Coco.jpg"),
    ],
  },
];
export const FORM_URL = process.env.NEXT_PUBLIC_FORM_URL || "";
