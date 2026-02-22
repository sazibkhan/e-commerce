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
    productName: z.string().min(2, {
        message: "Product  must be at least 2 characters.",
    }).max(50),
    categoryId: z.string().min(1, "Category is required"),
    price: z.number().min(0),
    quantity: z.number().min(0),
    status: z.string()

})


type FormSchemaType = z.infer<typeof formSchema>
const defaultValues: FormSchemaType = {
    productName: "",
    categoryId :"",
    price      :0,
    quantity   :0,
   status: "ACTIVE",
    
   
}
const formOptions = {
    resolver: zodResolver(formSchema),
    defaultValues,
}

const categories = [
  { categoryId: "1", category: "Electronics" },
  { categoryId: "2", category: "Grocery" },
  { categoryId: "3", category: "Fashion" },
]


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
                    <CardTitle>Product Information </CardTitle>
                    
                    <CardAction>
                        <Button variant="link">View Product</Button>
                    </CardAction>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                <FormField
                                    control={form.control}
                                    name="categoryId"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Category</FormLabel>
                                        <FormControl>
                                            <select
                                            {...field}
                                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                            >
                                            <option value="">Select category</option>
                                            {categories.map((cat) => (
                                                <option key={cat.categoryId} value={cat.categoryId}>
                                                {cat.category}
                                                </option>
                                            ))}
                                            </select>
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                    />


                                 <FormField
                                control={form.control}
                                name="productName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Product Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter product name" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is your public display name.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                  )}
                                />

                             <FormField
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Price</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter price " {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This is your public display name.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                             <FormField
                                control={form.control}
                                name="quantity"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>quantity Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter quantity " {...field} />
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