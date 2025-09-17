'use client'
import { Button } from "@/components/ui/button"
import { BiSolidEdit } from "react-icons/bi";
import { MdAddCircleOutline } from "react-icons/md";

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
import { redirect, useRouter } from "next/navigation"
import { Dispatch, FormEvent, SetStateAction, useEffect, useState } from "react"
import { Loader2Icon } from "lucide-react"
import AddEditForm from "./AddEditForm"

export type receiveDataType = {
    data: {
        id?: string | undefined
        title: string | undefined,
        content: string | undefined,
    }
}

export function AddOrUpdateDialog({ data }: receiveDataType) {
    const router = useRouter()
    let { id, title, content } = data;

    const [isOpen, setIsOpen] = useState(false);
    const [isUpdate, setIsUpdate] = useState(false);
    const [titleInput, setTitleInput] = useState<string | undefined>("");
    const [contentInput, setContentInput] = useState<string | undefined>("");
    const [loading, setLoading] = useState(false);

    const handleOnchage = () => {
        setIsOpen(!isOpen);
    }

      useEffect(() => {
        if (id !== "0") {
            setIsUpdate(true);
        }
    }, [data])

    return (

        <Dialog open={isOpen} onOpenChange={handleOnchage}>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline" onClick={(e) => { e.stopPropagation(); setIsOpen(true); }}>{isUpdate ?
                        <span className="grid grid-cols-2 gap-1 items-center"><BiSolidEdit /> Edit</span> :
                        <span className="grid grid-cols-2 gap-1 items-center"><MdAddCircleOutline /> Add</span>}
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{isUpdate ? "Update" : "Add"}</DialogTitle>
                    </DialogHeader>
                    <AddEditForm data={{ id: id, title: title, content: content }} setIsOpen={setIsOpen} />
                </DialogContent>

            </form>
        </Dialog>
    )
}



