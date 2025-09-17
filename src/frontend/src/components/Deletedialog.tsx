'use client'
import { Button } from "@/components/ui/button"
import { MdDeleteOutline } from "react-icons/md";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2Icon } from "lucide-react"
import { redirect } from "next/navigation"
import { useState } from "react"

export type typeId = {
  id: string
}

export function DeleteDialog(id: typeId) {
  const [loading, setLoading] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const handleOnchage = () => {
    setIsOpen(!isOpen);
  }

  const handleDelete = async (id: typeId) => {
    setLoading(true);
    console.log(id)

    const POST_API_URL: string | undefined = process.env.NEXT_PUBLIC_POST_DJANGO_API_URL;

    const response = await fetch(`${POST_API_URL}${id.id}`, {
      method: "DELETE",
      headers: {
        'Content-Type': 'json/application'
      },
      credentials: 'include'
    });
    if (response) {
      setLoading(false)
      redirect("/posts")
    } else {
      setLoading(false)
      // console.log(response)
      return false;
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOnchage}>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm"
            onClick={(e) => { e.stopPropagation(); setIsOpen(true) }}>
            <span className="grid grid-cols-2 gap-0.5"><MdDeleteOutline />Del
            </span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete</DialogTitle>
            <DialogDescription>
              Are you sure to delete this record?
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <Button className="grid-cols-2" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>

            <Button variant="destructive" type="button" onClick={(e) => { e.stopPropagation(); handleDelete(id); }} disabled={loading}>
              {loading && <><Loader2Icon className="animate-spin" /> Please wait</>}
              {!loading && <p>Delete</p>}
            </Button>
          </div>
        </DialogContent>
      </form>
    </Dialog>
  )
}
