import p1 from "../assets/images/properties/property-1.png";
import p2 from "../assets/images/properties/property-2.png";
import p3 from "../assets/images/properties/property-3.png";
import p4 from "../assets/images/properties/property-4.png";
import p5 from "../assets/images/properties/property-5.png";
import p6 from "../assets/images/properties/property-6.png";

import a1 from "../assets/images/properties/agent-avatar-1.png";
import a2 from "../assets/images/properties/agent-avatar-2.png";
import a3 from "../assets/images/properties/agent-avatar-3.png";
import a4 from "../assets/images/properties/agent-avatar-4.png";
import a5 from "../assets/images/properties/agent-avatar-5.png";
import a6 from "../assets/images/properties/agent-avatar-6.png";

const desc =
  "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.";

export const properties = [
  {
    id: 1,
    title: "Townhouse for Rent",
    price: "$100 / sq.ft.",
    description: desc,
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: p1,
    agent: { name: "Leslie Alexander", avatar: a1 },
  },
  {
    id: 2,
    title: "Luxury Penthouse",
    price: "$200 / sq.ft.",
    description: desc,
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: p2,
    agent: { name: "Ronald Richards", avatar: a2 },
  },
  {
    id: 3,
    title: "Lavish Duplex Villa",
    price: "$350 / sq.ft.",
    description: desc,
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: p3,
    agent: { name: "Courtney Henry", avatar: a3 },
  },
  {
    id: 4,
    title: "Lavish Duplex Villa",
    price: "$350 / sq.ft.",
    description: desc,
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: p4,
    agent: { name: "Jenny Wilson", avatar: a4 },
  },
  {
    id: 5,
    title: "Villa with Amazing View",
    price: "$400 / sq.ft.",
    description: desc,
    beds: 4,
    baths: 4,
    area: "30,000 ft",
    image: p5,
    agent: { name: "Esther Howard", avatar: a5 },
  },
  {
    id: 6,
    title: "Townhouse for Rent",
    price: "$100 / sq.ft.",
    description: desc,
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: p6,
    agent: { name: "Albert Flores", avatar: a6 },
  },
];
