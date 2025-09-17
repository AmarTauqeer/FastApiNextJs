"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { email, z } from "zod"

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { CheckCircle2Icon, Loader2Icon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const URL = "/api/register/";

const FormSchema = z.object({
    username: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
    password: z.string().min(2, {
        message: "Password must be at least 2 characters.",
    }),
    passwordConfirm: z.string().min(3, {
        message: "Password confirm is required.",
    }),
    email: z.string().min(1, { message: "This field is required." })
        .email("This is not a valid email.")
})
    .refine((data) => data.password === data.passwordConfirm, {
        message: `Password and password confirm must be matched!`,
        path: ['passwordConfirm'],
    });

const Register = () => {
    const [loading, setLoading] = useState(false);
    const auth = useAuth()
    const router = useRouter();
    const [message, setMessage] = useState("");

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            username: "amar",
            password: "pms",
            email: "amar.tauqeer@hotmail.com",
            passwordConfirm:"pms"
        },
    })

    async function handleSubmit(data: z.infer<typeof FormSchema>) {
        setLoading(true);

        // setTimeout(() => {
        //   setLoading(false);
        // }, 10000);


        const jsonData = {
            username: data.username,
            password: data.password,
            email: data.email,
        }

        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(jsonData),
        };

        const response = await fetch(URL, requestOptions);


        if (response.ok) {
            await auth.login()
            toast.success(<span className="text-green-500">Registration Successful.</span>)
            router.replace("/login");
        } else if (response.status == 400) {
            toast.error(<span className="text-red-500">There are some issues with this registration!</span>)
            setLoading(false);
            return false;
        }
        else {
            router.replace("/login");
        }
    }
    return (
        <div className="h-[95vh]">
            <div className="max-w-lg mx-auto py-5">
                {/* <h1 className="font-bold text-3xl text-center">Login Information</h1> */}
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle>Registration Form</CardTitle>
                        <CardDescription>Register Information</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSubmit)} className="pt-5 py-1">
                                <FormField
                                    control={form.control}
                                    name="username"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="px-2 mt-2">Username</FormLabel>
                                            <FormControl>
                                                <Input placeholder="username" {...field} className="mt-2 mb-2" />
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
                                            <FormLabel className="px-2 mt-2">password</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="password" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="passwordConfirm"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="px-2 mt-2">Password Confirm</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="password confirm" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="px-2 mt-2">Email</FormLabel>
                                            <FormControl>
                                                <Input type="email" placeholder="email" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button type="submit" className="w-full mt-2" disabled={loading}>
                                    {loading && <><Loader2Icon className="animate-spin" /> Please wait</>}
                                    {!loading && <p>Submit</p>}
                                </Button>
                                <div className="text-center mt-4 w-full">
                                    Already have a account? <Link href="/login" className="mouse-pointer">{" "}Login</Link>
                                </div>

                            </form>
                        </Form>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
};

export default Register;

