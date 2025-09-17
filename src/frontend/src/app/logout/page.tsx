"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { MouseEventHandler, SyntheticEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const POST_API_AUTH_URL: string | undefined = process.env.NEXT_PUBLIC_DJANGO_AUTH_API_URL;

const Logout = () => {
  const [loading, setLoading] = useState(false);
  const auth = useAuth()
  const router = useRouter();

  async function handleClick(event: SyntheticEvent) {

    setLoading(true)
    const response = await fetch(`${POST_API_AUTH_URL}/logout`, {
      credentials: "include",
      headers: {
        "Accept": 'application/json',
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      auth.logout()
      toast.success(<span className="text-green-500">Logout Successful.</span>)
      router.replace("/login");
      setLoading(false);
    }

  }


  return (
    <div className="h-[95vh]">
      <div className="max-w-md mx-auto py-5">

        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Logout</CardTitle>
            <CardDescription>Are you sure you want to logout?</CardDescription>
          </CardHeader>
          <CardContent>
            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading && <><Loader2Icon className="animate-spin" /> Please wait</>}
              {!loading && <p onClick={handleClick}>Logout</p>}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Logout;
