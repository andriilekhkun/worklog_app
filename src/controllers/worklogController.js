import { create, getClosed, list, close } from "../services/worklogService.js"; 

export const page = async (req, res) => {
    const tasks = await list(req.session.user.username);

    res.render('worklog', {
        error: null,
        activeTasks: tasks.filter(task => task.status === "open"),
        completedTasks: tasks.filter(task => task.status === "closed")
    });
}

export const start = async (req, res) => {
    const tasks = await list(req.session.user.username);
    
    const { description } = req.body;
    if(!description)
        return res.render('worklog', {
            error: "Nie masz opisu do logu!",
            activeTasks: tasks.filter(task => task.status === "open"),
            completedTasks: tasks.filter(task => task.status === "closed")
        });

    const { username, displayName } = req.session.user;
    await create({
        username: username,
        displayName: displayName,
        description: description
    });

    res.redirect('/worklogs');
}

export const closeLog = async (req, res) => {
    await close(req.body.id);
    res.redirect('/worklogs');
}

export const history = async (req, res) => {
    const completedTasks = await getClosed(req.session.user.username);

    res.render('history', {
        tasks: completedTasks
    });
}