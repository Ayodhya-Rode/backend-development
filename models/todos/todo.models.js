import mongoose from'mongoose'

const todoSchema = new mongoose.Schema(
    {
        content :{
            type : String,
            required : true,
        },
        complete:{
            type : Boolean,
            default : false,
        },
        createdBt : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        },
        subToDos : [
            {
                type : mongoose.Schema.Types.ObjectId,
                ref :"SubTodo"
            }
        ] // Array of SubToDsos
    },{timestamps:true})

export const Todo = mongoose.Model("Todo",todoSchema)