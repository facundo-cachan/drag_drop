import { faker } from "@faker-js/faker";

export default Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: faker.person.firstName(),
  img: faker.image.avatar(),
  // img: `https://mockmind-api.uifaces.co/content/human/${i + 1}.jpg`,
  activity: faker.person.jobTitle(),
  time: faker.date.past().toISOString(),
}));
