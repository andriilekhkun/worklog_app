import { get } from 'mongoose';
import WorkEntry from '../models/WorkEntry.js';

export const getOpen = u => WorkEntry.find({ username: u, status: "open" });
export const getClosed = u => WorkEntry.find({ username: u, status: "closed" });

export const getLogById = id => WorkEntry.findOne({ _id: id });

export const create = data => WorkEntry.create({ ...data, startTime: new Date(), status: "open"});

export const close = async(id) => {
    const entry = await getLogById(id);
    if(!entry || entry.status !== "open") return null;

    entry.endTime = new Date();
    entry.status = "closed";
    return await entry.save();
};

export const list = u => WorkEntry.find({ username: u }).sort({ startTime: -1 });

export const deleteAllLogs = u => WorkEntry.deleteMany({ username: u });