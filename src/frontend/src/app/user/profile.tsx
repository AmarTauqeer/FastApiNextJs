'use client'

import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Loader2Icon } from "lucide-react";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { redirect, useRouter } from "next/navigation"
import { useAuth } from "@/components/AuthProvider"

const USER_API_URL: string | undefined = process.env.NEXT_PUBLIC_USER_DJANGO_API_URL;

export type ProfileType = {
    response: {
        id: string,
        username: string,
        is_authenticated: boolean,
        email: string,
        password: string,
        first_name?: string,
        last_name?: string
    }
}

const FormSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email." }).trim(),
    password: z.string().min(2, { message: "Password must be at least 2 characters." })
})

export const Profile = (response: ProfileType) => {
    const auth = useAuth()

    const { setValue } = useForm();
    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })


    const { email, id } = response.response;
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (data: z.infer<typeof FormSchema>) => {

        setLoading(true)
        //update user info

        const jsonData = {
            email: data.email,
            is_authenticated: true,
            password: data.password,
            id: id,
            first_name: "",
            last_name: ""
        }


        const response = await fetch(`${USER_API_URL}/update/${id}`, {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(jsonData),
        });
        // console.log(response);

        if (response.ok) {
            await auth.login()
            toast.success(<span className="text-green-500">Information Update Successful.</span>)
            setLoading(false)
            router.replace("/posts");
        } else {
            setLoading(false)
            router.replace("/login");
        }

    }

    useEffect(() => {
        if (email !== "") {
            form.setValue('email', email);
        }

    }, [email])

    return (
        <div className="max-w-lg mx-auto py-5">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>User Information</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="pt-5 py-1">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="px-2 mt-2">Email</FormLabel>
                                        <FormControl>
                                            <Input type="text" placeholder="email" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="px-2 mt-2">Password</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="password" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex flex-row items-center mt-2">
                                <Button type="submit" disabled={loading} className="basis-1/2 mr-0.5">
                                    {loading && <><Loader2Icon className="animate-spin" /> Please wait</>}
                                    {!loading && <p>Update</p>}
                                </Button>
                                <Button className="basis-1/2 ml-0.5" type="button" onClick={() => redirect("/")}>Cancel</Button>

                            </div>

                        </form>
                    </Form>
                </CardContent>
                {/* <CardFooter>
                <Button type="button" onClick={() => handleUpdate(username, email)}>Update</Button>
            </CardFooter> */}
            </Card>
        </div>
    )
}