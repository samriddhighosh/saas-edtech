"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import {z} from "zod"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Select, SelectContent, SelectTrigger, SelectValue, SelectItem } from "./ui/select"
import { subjects } from "@/constants"
import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import { creaetCompanion } from "@/lib/actions/companion.action"
import { redirect } from "next/navigation"



const formSchema = z.object({
    name: z.string().min(1, {message:'Companion is required'}),
    subject: z.string().min(1, {message:'Subject is required'}),
    topic: z.string().min(1, {message:'Topic is required'}),
    voice: z.string().min(1, {message:'Voice is required'}),
    style: z.string().min(1, {message:'Style is required'}),
    duration: z.coerce.number().min(1, {message:'Duration is required'})
})

const CompanionForm = () => {
    const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        name: '',
        subject: '',
        topic: '',
        voice: '',
        style: '',
        duration: 15,
    },
  })
 
  const onSubmit = async(values: z.infer<typeof formSchema>) => {
    const companion = await creaetCompanion(values);

    if (companion) {
      redirect(`/companions/${companion.id}`)

    }
     else{
      console.log('Failed to create companion')
      redirect('/')
     }
  }
  return (
    <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Companion Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter companion name"
                    autoComplete="off"
                    className="input"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="subject"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Subject
                  </FieldLabel>
                  <Select onValueChange={field.onChange} value={field.value} default={field.value}>
                    <SelectTrigger className="input capitalize">
                        <SelectValue placeholder="Select the subject"/>
                    </SelectTrigger>
                    <SelectContent>
                        {subjects.map((subject)=> (
                            <SelectItem value={subject} key={subject} className="capitalize"> {subject}</SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="topic"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    What should the companion help with?
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ex. Derivaties & Integrals"
                    autoComplete="off"
                    className="input"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="voice"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field >
                  <FieldLabel>
                    Voice
                  </FieldLabel>
                  <Select onValueChange={field.onChange} value={field.value} default={field.value}>
                    <SelectTrigger className="input">
                        <SelectValue placeholder="Select the voice"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="male"> Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
            <Controller
              name="style"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>
                    Style
                  </FieldLabel>
                  <Select onValueChange={field.onChange} value={field.value} default={field.value}>
                    <SelectTrigger className="input">
                        <SelectValue placeholder="Select the style"/>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="formal"> Formal</SelectItem>
                        <SelectItem value="casual"> Casual</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
            <Controller
              name="duration"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Estimated session duration in minutes
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="15"
                    type="number"
                    className="input"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
           <Button type="submit" className="w-full cursor-pointer">Build your companion</Button>
          </FieldGroup>
        </form>
  )
}

export default CompanionForm