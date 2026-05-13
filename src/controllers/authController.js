import { findUser, verify } from "../services/userService.js";

export const loginPage = (req, res) => {
    res.render('login', {
        error: null
    });
}

export const login = async (req, res) => {
    const { username, password } = req.body;

    const user = await findUser(username);
    if(!user)
        return res.render('login', {
            error: "Nieprawidłowy login"
        });

    const ok = await verify(user, password);

    if(!ok)
        return res.render('login', {
            error: "Nieprawidłowe hasło"
        });

    req.session.user = {
        username: username,
        role: user.role,
        displayName: user.displayName
    };

    res.redirect('/');
}

export const logout = (req, res) => {
    req.session.destroy(err => {
        if (err) return res.redirect('/dashboard');

        res.clearCookie('connect.sid');
        res.redirect('/auth/login');
    });
}