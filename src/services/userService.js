import bcrypt from 'bcrypt';
import User from '../models/User.js';

export async function seedUsers() {
    if(await User.countDocuments()) return;

    await User.create({
        username: 'admin',
        displayName: 'Admin',
        role: 'admin',
        passwordHash: await bcrypt.hash('admin', 10)
    });
}

export const addNewUser = async(data) => {
    await User.create({
        username: data.username,
        displayName: data.displayName,
        role: 'user',
        passwordHash: await bcrypt.hash(data.password, 10)
    });
}

export const findUser = u => User.findOne({ username: u });
export const verify = (user, pass) => bcrypt.compare(pass, user.passwordHash);

export const getAll = () => User.find();

export const deleteUser = u => User.deleteOne({ username: u });