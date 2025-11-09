import { LeadModel } from "../models/Lead";
import { ClientModel } from "../models/Client";
import { validateDynamicData } from "./FieldValidation";
import { enqueueLeadCreated } from "./QueueService";
import { ApiError } from "../utils/ApiError";
import mongoose from "mongoose";

export async function createLead(clientId: string, body: any) {
  try {
    if (!mongoose.isValidObjectId(clientId)) {
      throw new ApiError(400, "Invalid client ID");
    }
    const client = await ClientModel.findById(clientId);
    if (!client) {
      throw new ApiError(404, "Client not found");
    }
    const { data = {} } = body || {};
    const { errors, clean } = validateDynamicData(client.fieldDefs, data);
    if (errors.length > 0) {
      throw new ApiError(400, "Validation failed", errors);
    }
    const lead = await LeadModel.create({
      clientId,
      data: clean,
    });
    // Queue jobs
    await enqueueLeadCreated({
      clientId,
      leadId: lead._id.toString(),
      data: clean,
    });
    return lead;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to create lead", error);
  }
}

export async function updateLead(clientId: string, leadId: string, body: any) {
  try {
    if (!mongoose.isValidObjectId(clientId)) {
      throw new ApiError(400, "Invalid client ID");
    }
    if (!mongoose.isValidObjectId(leadId)) {
      throw new ApiError(400, "Invalid lead ID");
    }
    const client = await ClientModel.findById(clientId);
    if (!client) {
      throw new ApiError(404, "Client not found");
    }
    const { data = {} } = body || {};
    const { errors, clean } = validateDynamicData(client.fieldDefs, data);
    if (errors.length > 0) {
      throw new ApiError(400, "Validation failed", errors);
    }
    const updated = await LeadModel.findOneAndUpdate(
      { _id: leadId, clientId },
      {
        $set: {
          data: clean,
        },
      },
      { new: true }
    );
    if (!updated) {
      throw new ApiError(404, "Lead not found");
    }
    return updated;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to update lead", error);
  }
}

export async function listLeads(clientId: string, query: any) {
  try {
    if (!mongoose.isValidObjectId(clientId)) {
      throw new ApiError(400, "Invalid client ID");
    }
    const { page = 1, limit = 10, sort = "-createdAt", q, ...filters } = query;
    const client = await ClientModel.findById(clientId);
    const searchableFields = client?.fieldDefs?.filter(f => f.searchable) || [];
    const filter: any = { clientId, isDeleted: false };
    searchableFields.forEach(f => {
      const filterKey = `data.${f.key}`;
      if (filters[f.key]) {
        filter[filterKey] = { $regex: filters[f.key], $options: "i" };
      }
    });
    if (q && searchableFields.length > 0) {
      filter.$or = searchableFields.map(f => ({
        [`data.${f.key}`]: { $regex: q, $options: "i" }
      }));
    }
    const total = await LeadModel.countDocuments(filter);
    const items = await LeadModel.find(filter)
      .sort(String(sort))
      .skip((+page - 1) * +limit)
      .limit(+limit);

    return { items, total, page: +page, limit: +limit };

  } catch (error) {
    throw new ApiError(500, "Failed to fetch leads", error);
  }
}


export async function removeLead(clientId: string, leadId: string) {
  try {
    if (!mongoose.isValidObjectId(clientId)) {
      throw new ApiError(400, "Invalid client ID");
    }
    if (!mongoose.isValidObjectId(leadId)) {
      throw new ApiError(400, "Invalid lead ID");
    }
    const deleted = await LeadModel.findOneAndUpdate(
      { _id: leadId, clientId },
      { isDeleted: true },
      { new: true }
    );
    if (!deleted) {
      throw new ApiError(404, "Lead not found");
    }
    return { success: true };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Failed to delete lead", error);
  }
}
