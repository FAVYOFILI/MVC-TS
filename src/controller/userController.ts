import { Request, Response } from "express";
import argon2 from "argon2"
import { IUser, userModel } from "../model/userModel";

export const signUpUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const {name, email, password} = req.body as Partial<IUser>

        if(!name || !email || !password) {
            res.status(400).json({message: "Please all fields are required"})
            return
        }

        const findUser = await userModel.findOne({email})

        if(!findUser) {
            res.status(404).json({message: "Email Not Found"})
        }

        const hashPassword = await argon2.hash(password)
        const createUser = await userModel.create({
            name, email, password: hashPassword
        })

        res.status(201).json({message: "User created successfully", data: createUser})

    }
    catch (err: any) {
        // res.status(500).json({message: "An error occured", error: err.message})
        res.status(500).json({message: "An error occured", error:(err as Error).message || err})
    }
}

export const loginUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const {email, password} = req.body as Pick<IUser, "email" | "password">

        if (!email || !password) {
            res.status(400).json({message: "Missing email or password"})
        }

        const checkLogin = await userModel.findOne({ email });

        if (!checkLogin) {
            res.status(401).json({message: "Invalid Credentials"})
            return
        }

        const isMatch = await argon2.verify(checkLogin.password, password)

        if (!isMatch) {
            res.status(401).json({ message: "Invalid Credentials" });
            return
        }

        res.status(200).json({message: "Login Successful", data: checkLogin})
  } catch (err: any) {
    res
      .status(500)
      .json({ message: "An error occured", err: err.message });
  
    }
}