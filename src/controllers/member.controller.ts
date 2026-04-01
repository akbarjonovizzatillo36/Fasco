import { Request, Response } from 'express';
import { T } from '../libs/types/common';
import { LoginInput, Member, MemberInput } from '../libs/types/member';
import MemberService from '../models/Member.service';
import Errors from '../libs/Errors';

const memberService = new MemberService();

const memberController: T = {};

/** SPA - API **/

memberController.signup = async (req: Request, res: Response) => {
    try {
        console.log('signup');
        const input: MemberInput = req.body;
        const result: Member = await memberService.signup(input);

        res.json({ member: result });
    } catch (err) {
        console.log('Error, signup:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

memberController.login = async (req: Request, res: Response) => {
    try {
        console.log('login');
        const input: LoginInput = req.body;
        const result = await memberService.login(input);

        res.json({ member: result });
    } catch (err) {
        console.log('Error, login:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

memberController.getAllUsers = async (req: Request, res: Response) => {
    try {
        console.log('getAllUsers');
        const result = await memberService.getAllUsers();
        res.render('users', { users: result });
    } catch (err) {
        console.log('Error, getAllUsers:', err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

export default memberController;
