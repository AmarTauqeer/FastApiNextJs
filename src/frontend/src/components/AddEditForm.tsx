"use client";
import React, { Dispatch, FormEvent, FormEventHandler, MouseEventHandler, SetStateAction, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Loader2Icon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

export type AddOrUpdate = {
  data: {
    id: string | undefined,
    title: string | undefined,
    content: string | undefined,
    created_at?: Date,
    published?: boolean | false
  },
  setIsOpen: Dispatch<SetStateAction<boolean>>
}



const AddEditForm = ({ data, setIsOpen }: AddOrUpdate) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [title, setTitle] = useState<string | undefined>("");
  const [content, setContent] = useState<string | undefined>("");


  const handleSubmit = async () => {

    let POST_API_URL: string | undefined = process.env.NEXT_PUBLIC_POST_DJANGO_API_URL;
    let METHOD;

    let formData = {};

    if (title == undefined || title == "") {
      alert("title is required!")
      return false;
    }

    if (content == undefined || content == "") {
      alert("content is required!")
      return false;
    }

    let _id;
    if (data) {
      const { id } = data;
      _id=id
    }

    setLoading(true);


    if (_id == "0") {
      METHOD = "POST";
      POST_API_URL = `${POST_API_URL}`
      formData = {
        id: "0",
        title: title,
        content: content,
      }
    } else {
      METHOD = "PATCH";
      let datetime = new Date();
      formData = {
        id: _id,
        title: title,
        content: content,
        created_at: datetime
      }
      POST_API_URL = `${POST_API_URL}${_id}`
    }

    const jsonData = JSON.stringify(formData);


    // add or update
    const response = await fetch(`${POST_API_URL}`, {
      method: `${METHOD}`,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: jsonData,
    });

    if (response.ok) {
      router.replace("/posts")
      setIsOpen(false);
      setLoading(false)
      setTimeout(() => {
        setLoading(false);
      }, 10000);

    } else {
      setIsOpen(false)
      return false;
    }

  };

  const handleCancel = (e: MouseEventHandler<HTMLButtonElement>) => {
    setIsOpen(false);
  }


  useEffect(() => {
    let recData = data
    if (recData) {
      if (recData.title !== undefined) {
        setTitle(recData.title);
      }
      if (recData.content !== undefined) {
        setContent(recData.content);
      }
    }
  }, [data])

  return (
    <div>
      <form>
        <Input
          name="title"
          placeholder="Title"
          onChange={(e: FormEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
          value={title}
          className="mb-2"
        />
        <Input
          name="content"
          placeholder="Content"
          onChange={(e: FormEvent<HTMLInputElement>) => setContent(e.currentTarget.value)}
          value={content}
        />
        <div className="grid grid-cols-2 gap-2 mt-6">

          <Button variant="default" type="button" onClick={(e) => { e.stopPropagation(); handleSubmit() }} disabled={loading}>
            {loading && <><Loader2Icon className="animate-spin" /> Please wait</>}
            {!loading && <p>Submit</p>}
          </Button>
          <Button className="grid-cols-1" variant="outline" type="button" onClick={() => setIsOpen(false)}>Cancel</Button>
        </div>

      </form>
    </div>
  );
};

export default AddEditForm;
