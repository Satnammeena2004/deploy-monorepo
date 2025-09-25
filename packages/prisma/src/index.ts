import { PrismaClient } from "../generated/prisma/index.js";

const prismaClientSingleton = () => {
    return new PrismaClient();
};

// declare global {
//     var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
// }

const prismaClient = prismaClientSingleton();

export { prismaClient };
