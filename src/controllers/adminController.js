import { getAll, addNewUser, deleteUser } from "../services/userService.js";
import { deleteAllLogs, list } from "../services/worklogService.js";

export const admin = async (req, res) => {
    const users = await getAll();

    const usersWithTasks = await loadAllUsers(users);

    res.render('admin', {
        users: usersWithTasks,
        error: null
    });
}

export const add = async (req, res) => {
    const { username, displayName, password } = req.body;
    
    const users = await getAll();
    const usersWithTasks = await loadAllUsers(users);
    if(!username || !displayName || !password)
        return res.render('admin', {
            users: usersWithTasks,
            error: "Wypełnij wszystkie dane!"
        });
    
    const isUserExists = users.some(user => user.username === username);
    if(isUserExists)
        return res.render('admin', {
            users: usersWithTasks,
            error: "Użytkownik o takiej nazwie już istnieje. Spróbuj inną nazwę użytkownika"
        });

    await addNewUser({
        username: username,
        displayName: displayName,
        password: password
    });

    res.redirect('/admin');
}

export const deleteUserPost = async (req, res) => {
    await deleteUser(req.body.username);
    await deleteAllLogs(req.body.username);

    res.redirect('/admin');
}

// Funkcja prywatna
async function loadAllUsers(users) {
    const usersWithTasks = await Promise.all(
        users.map(async (user) => {
            const tasks = await list(user.username);

            return {
                id: user._id,
                username: user.username,
                displayName: user.displayName,
                activeTasks: tasks.filter(task => task.status === "open")
            };
        })
    );

    return usersWithTasks;
}