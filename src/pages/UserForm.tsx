import { useForm, type FieldError } from "react-hook-form"
const RenderErrorType = ({ type }: {
    type: string |
    undefined
}) => {
    let mensaje = ""
    if (type === "required") {
        mensaje = "El campo es obligatorio"
    }
    return <span>{mensaje}</span>
}
export default function UserForm() {
    const { register, handleSubmit, watch, getValues, setValue, formState: { errors } } = useForm()
    const onsubmit = (data) => {
        console.log(data)
    }

    console.log(watch(getValues()))
    return <form onSubmit={handleSubmit(onsubmit)} style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ margin: "10px", display: "flex", flexDirection:"column" }}>
            <input placeholder="Introduce tu nombre" type="text" {...register("name", {
                required: true,
                onChange: (e) => setValue("myNameIs", e.target.value)
            })} />
            {errors.name && <RenderErrorType type={errors.name.type as string} />}
        </div>
        <input {...register("myNameIs")} />
        <input type="submit" />
    </form>
}