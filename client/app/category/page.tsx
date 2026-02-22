"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
    category: z.string().min(2, {
        message: "Category must be at least 2 characters.",
    }).max(50),
    

})


type FormSchemaType = z.infer<typeof formSchema>
const defaultValues: FormSchemaType = {
    category: "",
   
}
const formOptions = {
    resolver: zodResolver(formSchema),
    defaultValues,
}

const page = () => {
    const form = useForm<FormSchemaType>(formOptions)
    const { handleSubmit, formState: { errors } } = form

    const onSubmit = (data: FormSchemaType) => {
        console.log(data)
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Category Information </CardTitle>
                    
                    <CardAction>
                        <Button variant="link">View Category</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Category Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter category name" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is your public display name.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                       
                            <Button type="submit" className="w-full">Save</Button>
                        </form>
                    </Form>
                </CardContent>
                
            </Card>
        </div>


    )
}

export default page