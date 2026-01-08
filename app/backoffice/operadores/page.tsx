'use client';

import { faker } from "@faker-js/faker";

import { PageHeader, Table, Text } from "@/components";

const mock = [
  {
    id: 1,
    name: "Madison",
    lastName: "Boyle",
    enrollNumber: 1040398825219310,
    organization: "Mohr, Hintz and Upton",
    stateGovernmentLevel1: "Idaho",
    stateGovernmentLevel2: "Mississippi",
    stateGovernmentLevel3: "Maine",
  },
  {
    id: 2,
    name: "Vinnie",
    lastName: "Jacobson",
    enrollNumber: 2907439959047028,
    organization: "Franey LLC",
    stateGovernmentLevel1: "Mississippi",
    stateGovernmentLevel2: "Missouri",
    stateGovernmentLevel3: "South Carolina",
  },
  {
    id: 3,
    name: "Ardella",
    lastName: "Gleichner",
    enrollNumber: 8714925085720450,
    organization: "Kessler - Thiel",
    stateGovernmentLevel1: "Maine",
    stateGovernmentLevel2: "Wyoming",
    stateGovernmentLevel3: "Delaware",
  },
  {
    id: 4,
    name: "Lee",
    lastName: "Olson",
    enrollNumber: 6658495727181235,
    organization: "McClure - Erdman",
    stateGovernmentLevel1: "Washington",
    stateGovernmentLevel2: "Texas",
    stateGovernmentLevel3: "Oklahoma",
  },
  {
    id: 5,
    name: "Dennis",
    lastName: "O'Connell",
    enrollNumber: 5466583336940083,
    organization: "Nitzsche, Osinski and Schmeler",
    stateGovernmentLevel1: "Hawaii",
    stateGovernmentLevel2: "Connecticut",
    stateGovernmentLevel3: "New Mexico",
  },
  {
    id: 6,
    name: "Madison",
    lastName: "Boyle",
    enrollNumber: 1040398825219310,
    organization: "Mohr, Hintz and Upton",
    stateGovernmentLevel1: "Idaho",
    stateGovernmentLevel2: "Mississippi",
    stateGovernmentLevel3: "Maine",
  },
  {
    id: 7,
    name: "Vinnie",
    lastName: "Jacobson",
    enrollNumber: 2907439959047028,
    organization: "Franey LLC",
    stateGovernmentLevel1: "Mississippi",
    stateGovernmentLevel2: "Missouri",
    stateGovernmentLevel3: "South Carolina",
  },
  {
    id: 8,
    name: "Ardella",
    lastName: "Gleichner",
    enrollNumber: 8714925085720450,
    organization: "Kessler - Thiel",
    stateGovernmentLevel1: "Maine",
    stateGovernmentLevel2: "Wyoming",
    stateGovernmentLevel3: "Delaware",
  },
  {
    id: 9,
    name: "Lee",
    lastName: "Olson",
    enrollNumber: 6658495727181235,
    organization: "McClure - Erdman",
    stateGovernmentLevel1: "Washington",
    stateGovernmentLevel2: "Texas",
    stateGovernmentLevel3: "Oklahoma",
  },
  {
    id: 10,
    name: "Dennis",
    lastName: "O'Connell",
    enrollNumber: 5466583336940083,
    organization: "Nitzsche, Osinski and Schmeler",
    stateGovernmentLevel1: "Hawaii",
    stateGovernmentLevel2: "Connecticut",
    stateGovernmentLevel3: "New Mexico",
  },
  {
    id: 11,
    name: "Lee",
    lastName: "Olson",
    enrollNumber: 6658495727181235,
    organization: "McClure - Erdman",
    stateGovernmentLevel1: "Washington",
    stateGovernmentLevel2: "Texas",
    stateGovernmentLevel3: "Oklahoma",
  },
  {
    id: 12,
    name: "Dennis",
    lastName: "O'Connell",
    enrollNumber: 5466583336940083,
    organization: "Nitzsche, Osinski and Schmeler",
    stateGovernmentLevel1: "Hawaii",
    stateGovernmentLevel2: "Connecticut",
    stateGovernmentLevel3: "New Mexico",
  },
];
const list = Array.from({ length: 5 }).map((_, i = 0) => ({
  id: i + 1,
  status: faker.helpers.arrayElement([0, 1]),
  name: faker.person.firstName(),
  lastName: faker.person.lastName(),
  enrollNumber: faker.number.int(),
  // issueDate: faker.date.past(),
  organization: faker.company.name(),
  stateGovernmentLevel1: faker.location.state(),
  stateGovernmentLevel2: faker.location.state(),
  stateGovernmentLevel3: faker.location.state(),
}));
const PageOperadores = () => (
  <>
    <PageHeader
      title="Operadores"
      link={{
        href: "#",
        children: <Text className="border rounded-full p-2">Nuevo</Text>,
        className: "btn",
      }}
    />
    <Table cols={Object.keys(mock[0])} data={mock} sortBy={Object.keys(mock[0])} />
  </>
);

export default PageOperadores;
