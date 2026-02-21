"use client";

import { SignUpSchema } from "@/app/schema/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {Controller, useForm}from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignUpPage(){
    const form = useForm({
        resolver: zodResolver(SignUpSchema),
        defaultValues: {
            email: "",
            name: "",
            password: "",
        },
    });

    function onSubmit(){
        console.log("yooo")
    }
    return(
        <>
         <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create an account today</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>

                        <Controller 
                            name="name"
                            control={form.control}
                            render={({field, fieldState}) =>(
                                <Field>
                                    <FieldLabel>Full Name</FieldLabel>
                                    <Input placeholder= "Enter name" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                            
                            /> 
                            <Controller
                                name="email"
                                control={form.control}
                                render= {({field, fieldState}) => (
                                    <Field>
                                        <FieldLabel>Email</FieldLabel>
                                        <Input placeholder="john@gmail.com" {...field} />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            
                            <Controller
                                name="password"
                                control={form.control}
                                render= {({field, fieldState}) => (
                                    <Field>
                                        <FieldLabel>Password</FieldLabel>
                                        <Input placeholder="****" type="password" {...field} />
                                        {fieldState && (
                                            <FieldError errors= {[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            
                            <Button>Sign Up</Button>
                    </FieldGroup>

                </form>
            </CardContent>
         </Card>
        </>
    )
}