import mongoose from "mongoose";
import { ClientModel } from "../models/Client";
import { ApiError } from "../utils/ApiError";
import { UserModel } from "../models/User";

export async function createClient(input: { name: string; slug: string; email: string; }) {
  try {
    const client = await ClientModel.create({
      name: input.name,
      slug: input.slug,
      fieldDefs: [],
    });
    const autoGeneratePassword = generatePassword();
    console.log("autoGeneratePassword", autoGeneratePassword)
    await UserModel.create({
      email: input.email,
      password: autoGeneratePassword,
      role: "client",
      clientId: client._id,
    });
    // Will add functionality to send an email to client with credentials
    return client;
  } catch (error) {
    console.log(error)
    throw new ApiError(400, "Failed to create client", error);
  }
}

export async function getAllClients() {
  try {
    const clients = await ClientModel.find()
    return clients;
  } catch (error) {
    throw new ApiError(500, "Failed to fetch clients", error);
  }
}

export async function getClient(id: string) {
  try {
    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, "Invalid Client ID");
    }
    const client = await ClientModel.findById(id);
    if (!client) {
      throw new ApiError(404, "Client not found");
    }
    return client;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to fetch client", error);
  }
}

export async function updateClientConfig(
  id: string,
  fieldDefs: any[]
) {
  try {
    const updated = await ClientModel.findByIdAndUpdate(  
      id,
      {
        $set: { fieldDefs },
      },
      {
        new: true,
      }
    );
    if (!updated) {
      throw new ApiError(404, "Client not found");
    }
    return updated;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    console.log(error)
    throw new ApiError(500, "Failed to update field configuration", error);
  }
}

function generatePassword(length: number = 10): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}
