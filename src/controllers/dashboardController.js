import { list } from "../services/worklogService.js";

async function dashboard(req, res) {
    const tasks = await list(req.session.user.username);

    res.render('dashboard', {
        tasks: tasks.filter(task => task.status === "open")
    });
}

export default dashboard;