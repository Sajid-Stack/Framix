import z from "zod";

export const CreateUserSchema = z.object({
    username: z.string(),
    password: z.string()
})

export const CreateAvatarSchema = z.object({
    name: z.string(),
    AvatarImage: z.array[z.string()]
})