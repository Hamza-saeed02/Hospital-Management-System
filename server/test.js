import { prisma } from "./src/prisma/client.js";

async function main() {
  await prisma.patient.create({
    data: {
      name: "Ali",
      email: "ali@test.com",
    },
  });

  const patients = await prisma.patient.findMany();
  console.log(patients);
}

main().finally(() => prisma.$disconnect());